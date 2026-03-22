/**
 * Audio Engine - Handles microphone input, pitch detection, and chord recognition.
 * Uses the Web Audio API with autocorrelation-based pitch detection.
 */
class AudioEngine {
    constructor() {
        this.audioContext = null;
        this.analyser = null;
        this.microphone = null;
        this.stream = null;
        this.isRunning = false;
        this.isTunerMode = false;

        // Detection state
        this.currentFrequency = 0;
        this.currentNote = null;
        this.currentCents = 0;
        this.noteHistory = [];
        this.chordBuffer = [];
        this.detectedChord = null;

        // Callbacks
        this.onNoteDetected = null;
        this.onChordDetected = null;
        this.onAudioData = null;

        // Constants
        this.NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
        this.A4 = 440;
        this.MIN_FREQUENCY = 70;   // Low E on guitar ~82 Hz, some slack
        this.MAX_FREQUENCY = 1200; // High notes on guitar
        this.MIN_RMS = 0.01;       // Minimum volume threshold

        // Chord detection
        this.CHORD_DETECT_WINDOW = 800; // ms to collect notes for chord detection
        this.lastChordTime = 0;
    }

    async start() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false
                }
            });

            this.microphone = this.audioContext.createMediaStreamSource(this.stream);
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 4096;
            this.analyser.smoothingTimeConstant = 0.8;
            this.microphone.connect(this.analyser);

            this.isRunning = true;
            this.detect();
            return true;
        } catch (err) {
            console.error('Failed to start audio:', err);
            return false;
        }
    }

    stop() {
        this.isRunning = false;
        if (this.stream) {
            this.stream.getTracks().forEach(t => t.stop());
        }
        if (this.audioContext) {
            this.audioContext.close();
        }
        this.audioContext = null;
        this.analyser = null;
        this.microphone = null;
        this.stream = null;
    }

    detect() {
        if (!this.isRunning) return;

        const bufferLength = this.analyser.fftSize;
        const buffer = new Float32Array(bufferLength);
        this.analyser.getFloatTimeDomainData(buffer);

        // Calculate RMS for volume
        let rms = 0;
        for (let i = 0; i < bufferLength; i++) {
            rms += buffer[i] * buffer[i];
        }
        rms = Math.sqrt(rms / bufferLength);

        // Send waveform data
        if (this.onAudioData) {
            this.onAudioData(buffer, rms);
        }

        if (rms > this.MIN_RMS) {
            const frequency = this.autoCorrelate(buffer, this.audioContext.sampleRate);

            if (frequency > this.MIN_FREQUENCY && frequency < this.MAX_FREQUENCY) {
                this.currentFrequency = frequency;
                const noteInfo = this.frequencyToNote(frequency);
                this.currentNote = noteInfo;
                this.currentCents = noteInfo.cents;

                if (this.onNoteDetected) {
                    this.onNoteDetected(noteInfo);
                }

                // Chord detection: collect notes over a window
                const now = Date.now();
                this.chordBuffer.push({ note: noteInfo.note, octave: noteInfo.octave, time: now });
                // Remove old entries
                this.chordBuffer = this.chordBuffer.filter(n => now - n.time < this.CHORD_DETECT_WINDOW);

                if (now - this.lastChordTime > 500 && this.chordBuffer.length >= 2) {
                    const chord = this.detectChord();
                    if (chord && this.onChordDetected) {
                        this.detectedChord = chord;
                        this.onChordDetected(chord);
                        this.lastChordTime = now;
                    }
                }
            }
        }

        requestAnimationFrame(() => this.detect());
    }

    /**
     * Autocorrelation pitch detection (YIN-inspired).
     */
    autoCorrelate(buffer, sampleRate) {
        const SIZE = buffer.length;
        const MAX_SAMPLES = Math.floor(SIZE / 2);
        let bestOffset = -1;
        let bestCorrelation = 0;
        let foundGoodCorrelation = false;

        // Normalized square difference function
        const nsdf = new Float32Array(MAX_SAMPLES);

        for (let offset = 0; offset < MAX_SAMPLES; offset++) {
            let correlation = 0;
            let denominator = 0;
            for (let i = 0; i < MAX_SAMPLES; i++) {
                correlation += buffer[i] * buffer[i + offset];
                denominator += buffer[i] * buffer[i] + buffer[i + offset] * buffer[i + offset];
            }
            nsdf[offset] = denominator > 0 ? 2 * correlation / denominator : 0;
        }

        // Find the first peak above threshold
        let lastVal = 1;
        let wasNegative = false;

        for (let offset = Math.floor(sampleRate / this.MAX_FREQUENCY); offset < Math.floor(sampleRate / this.MIN_FREQUENCY) && offset < MAX_SAMPLES; offset++) {
            const val = nsdf[offset];

            if (val < 0) {
                wasNegative = true;
            }

            if (wasNegative && val > 0.5) {
                if (val > bestCorrelation) {
                    bestCorrelation = val;
                    bestOffset = offset;
                    foundGoodCorrelation = true;
                }
            }

            if (foundGoodCorrelation && val < lastVal && lastVal > 0.5) {
                break;
            }

            lastVal = val;
        }

        if (bestOffset === -1 || bestCorrelation < 0.5) return -1;

        // Parabolic interpolation for sub-sample accuracy
        const prev = nsdf[bestOffset - 1] || 0;
        const curr = nsdf[bestOffset];
        const next = nsdf[bestOffset + 1] || 0;
        const shift = (next - prev) / (2 * (2 * curr - next - prev));
        const refinedOffset = bestOffset + (isFinite(shift) ? shift : 0);

        return sampleRate / refinedOffset;
    }

    /**
     * Convert a frequency to the nearest note with cents offset.
     */
    frequencyToNote(frequency) {
        const semitonesFromA4 = 12 * Math.log2(frequency / this.A4);
        const roundedSemitones = Math.round(semitonesFromA4);
        const cents = Math.round((semitonesFromA4 - roundedSemitones) * 100);

        const noteIndex = ((roundedSemitones % 12) + 12 + 9) % 12; // A=9 in our array
        const octave = Math.floor((roundedSemitones + 9) / 12) + 4;

        return {
            note: this.NOTE_NAMES[noteIndex],
            octave: octave,
            frequency: frequency,
            cents: cents,
            fullName: this.NOTE_NAMES[noteIndex] + octave
        };
    }

    /**
     * Simple chord detection based on collected notes.
     */
    detectChord() {
        if (this.chordBuffer.length < 2) return null;

        // Get unique note names (ignore octave)
        const noteSet = new Set(this.chordBuffer.map(n => n.note));
        const notes = [...noteSet].sort();

        if (notes.length < 2) return null;

        // Check against known chord patterns
        return this.matchChord(notes);
    }

    matchChord(detectedNotes) {
        if (!window.CHORD_DATABASE) return null;

        let bestMatch = null;
        let bestScore = 0;

        for (const [chordName, chordInfo] of Object.entries(window.CHORD_DATABASE)) {
            if (!chordInfo.notes) continue;
            const chordNotes = chordInfo.notes;

            // Count how many detected notes match chord notes
            let matches = 0;
            for (const dn of detectedNotes) {
                if (chordNotes.includes(dn)) matches++;
            }

            // Score: ratio of matches to total required notes
            const score = matches / Math.max(chordNotes.length, detectedNotes.length);

            if (score > bestScore && score >= 0.5 && matches >= 2) {
                bestScore = score;
                bestMatch = chordName;
            }
        }

        return bestMatch;
    }

    /**
     * Get frequency data for visualization.
     */
    getFrequencyData() {
        if (!this.analyser) return null;
        const data = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteFrequencyData(data);
        return data;
    }
}
