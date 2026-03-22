/**
 * Main application - ties together audio engine, UI, lessons, chords, and songs.
 */
(function () {
    const audioEngine = new AudioEngine();
    let webcamStream = null;
    let isRunning = false;
    let tunerMode = false;

    // Practice state
    let practiceActive = false;
    let practiceTimer = null;
    let practiceChords = [];
    let practiceIndex = 0;
    let practiceCorrect = 0;
    let practiceTotal = 0;
    let practiceStreak = 0;
    let practiceDetectedThisRound = false;

    // DOM elements
    const webcam = document.getElementById('webcam');
    const overlay = document.getElementById('overlay');
    const camPlaceholder = document.getElementById('cam-placeholder');
    const btnStart = document.getElementById('btn-start');
    const btnStop = document.getElementById('btn-stop');
    const btnTuner = document.getElementById('btn-tuner');
    const micStatus = document.getElementById('mic-status');
    const camStatus = document.getElementById('cam-status');
    const tunerNote = document.getElementById('tuner-note');
    const currentNoteEl = document.getElementById('current-note');
    const noteCentsEl = document.getElementById('note-cents');
    const currentChordEl = document.getElementById('current-chord');
    const waveformCanvas = document.getElementById('waveform');
    const waveformCtx = waveformCanvas.getContext('2d');

    // ===== Camera & Mic Controls =====

    btnStart.addEventListener('click', async () => {
        // Start webcam
        try {
            webcamStream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480, facingMode: 'user' }
            });
            webcam.srcObject = webcamStream;
            camPlaceholder.classList.add('hidden');
            camStatus.classList.remove('off');
            camStatus.classList.add('on');
            camStatus.textContent = 'Cam: On';
        } catch (err) {
            console.warn('Camera not available:', err);
        }

        // Start audio
        const audioStarted = await audioEngine.start();
        if (audioStarted) {
            micStatus.classList.remove('off');
            micStatus.classList.add('on');
            micStatus.textContent = 'Mic: On';
        }

        isRunning = true;
        btnStart.disabled = true;
        btnStop.disabled = false;
        btnTuner.disabled = false;

        // Set up audio callbacks
        audioEngine.onNoteDetected = onNoteDetected;
        audioEngine.onChordDetected = onChordDetected;
        audioEngine.onAudioData = onAudioData;
    });

    btnStop.addEventListener('click', () => {
        stop();
    });

    btnTuner.addEventListener('click', () => {
        tunerMode = !tunerMode;
        btnTuner.classList.toggle('active', tunerMode);
        audioEngine.isTunerMode = tunerMode;
    });

    function stop() {
        audioEngine.stop();
        if (webcamStream) {
            webcamStream.getTracks().forEach(t => t.stop());
            webcamStream = null;
        }
        webcam.srcObject = null;
        camPlaceholder.classList.remove('hidden');

        micStatus.classList.remove('on');
        micStatus.classList.add('off');
        micStatus.textContent = 'Mic: Off';
        camStatus.classList.remove('on');
        camStatus.classList.add('off');
        camStatus.textContent = 'Cam: Off';

        isRunning = false;
        btnStart.disabled = false;
        btnStop.disabled = true;
        btnTuner.disabled = true;
        tunerMode = false;
        btnTuner.classList.remove('active');

        currentNoteEl.textContent = '--';
        currentChordEl.textContent = '--';
        tunerNote.textContent = '--';
        noteCentsEl.textContent = '';
    }

    // ===== Audio Callbacks =====

    function onNoteDetected(noteInfo) {
        currentNoteEl.textContent = noteInfo.fullName;
        tunerNote.textContent = noteInfo.note;

        // Cents display
        const cents = noteInfo.cents;
        noteCentsEl.textContent = cents > 0 ? `+${cents}c` : `${cents}c`;
        noteCentsEl.className = 'cents';
        if (Math.abs(cents) <= 5) {
            noteCentsEl.classList.add('in-tune');
        } else if (cents > 0) {
            noteCentsEl.classList.add('sharp');
        } else {
            noteCentsEl.classList.add('flat');
        }

        // Update tuner tab
        updateTuner(noteInfo);

        // Practice mode detection
        if (practiceActive && !practiceDetectedThisRound) {
            checkPracticeNote(noteInfo);
        }
    }

    function onChordDetected(chord) {
        currentChordEl.textContent = chord;

        // Practice mode chord detection
        if (practiceActive && !practiceDetectedThisRound) {
            checkPracticeChord(chord);
        }
    }

    function onAudioData(buffer, rms) {
        drawWaveform(buffer, rms);
    }

    // ===== Waveform Visualization =====

    function drawWaveform(buffer, rms) {
        const w = waveformCanvas.width;
        const h = waveformCanvas.height;

        waveformCtx.fillStyle = '#16213e';
        waveformCtx.fillRect(0, 0, w, h);

        // Draw center line
        waveformCtx.strokeStyle = '#333';
        waveformCtx.lineWidth = 1;
        waveformCtx.beginPath();
        waveformCtx.moveTo(0, h / 2);
        waveformCtx.lineTo(w, h / 2);
        waveformCtx.stroke();

        // Draw waveform
        const color = rms > 0.01 ? '#e94560' : '#555';
        waveformCtx.strokeStyle = color;
        waveformCtx.lineWidth = 2;
        waveformCtx.beginPath();

        const sliceWidth = w / buffer.length;
        let x = 0;
        for (let i = 0; i < buffer.length; i++) {
            const v = buffer[i];
            const y = (v * h * 2) + h / 2;
            if (i === 0) {
                waveformCtx.moveTo(x, y);
            } else {
                waveformCtx.lineTo(x, y);
            }
            x += sliceWidth;
        }
        waveformCtx.stroke();
    }

    // ===== Tuner =====

    function updateTuner(noteInfo) {
        const noteEl = document.getElementById('tuner-note-large');
        const freqEl = document.getElementById('tuner-freq');
        const centsEl = document.getElementById('tuner-cents-large');
        const needle = document.getElementById('tuner-needle');

        if (!noteEl) return;

        noteEl.textContent = noteInfo.fullName;
        freqEl.textContent = noteInfo.frequency.toFixed(1) + ' Hz';

        const cents = noteInfo.cents;
        centsEl.textContent = (cents > 0 ? '+' : '') + cents + ' cents';

        // Move needle: 50% = center (in tune), range -50 to +50 cents
        const position = 50 + (cents / 50) * 50;
        needle.style.left = Math.max(5, Math.min(95, position)) + '%';

        // Color based on tuning
        if (Math.abs(cents) <= 5) {
            noteEl.style.color = '#4caf50';
            centsEl.style.color = '#4caf50';
        } else if (Math.abs(cents) <= 15) {
            noteEl.style.color = '#ffd700';
            centsEl.style.color = '#ffd700';
        } else {
            noteEl.style.color = '#e94560';
            centsEl.style.color = '#e94560';
        }

        // Update string indicators
        const stringNotes = { 'E2': 'E', 'A2': 'A', 'D3': 'D', 'G3': 'G', 'B3': 'B', 'E4': 'E' };
        document.querySelectorAll('.string-ind').forEach(el => {
            const targetNote = el.dataset.note;
            const noteName = targetNote.slice(0, -1);
            const noteOctave = parseInt(targetNote.slice(-1));

            el.classList.remove('active', 'in-tune');

            if (noteInfo.note === noteName && noteInfo.octave === noteOctave) {
                el.classList.add('active');
                if (Math.abs(cents) <= 5) {
                    el.classList.add('in-tune');
                }
            }
        });
    }

    // ===== Tab Navigation =====

    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab + '-tab').classList.remove('hidden');
        });
    });

    // ===== Lessons =====

    function renderLessonList() {
        const container = document.getElementById('lesson-list');
        const completed = JSON.parse(localStorage.getItem('completedLessons') || '[]');

        container.innerHTML = window.LESSONS.map(lesson => `
            <div class="lesson-card ${completed.includes(lesson.id) ? 'completed' : ''}" data-id="${lesson.id}">
                <h4>${lesson.id}. ${lesson.title}</h4>
                <p>${lesson.description}</p>
                <div class="lesson-meta">
                    <span>${lesson.difficulty}</span>
                    <span>${lesson.duration}</span>
                    ${lesson.chords.length > 0 ? `<span>Chords: ${lesson.chords.join(', ')}</span>` : ''}
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.lesson-card').forEach(card => {
            card.addEventListener('click', () => openLesson(parseInt(card.dataset.id)));
        });
    }

    function openLesson(id) {
        const lesson = window.LESSONS.find(l => l.id === id);
        if (!lesson) return;

        document.getElementById('lesson-list').classList.add('hidden');
        const content = document.getElementById('lesson-content');
        content.classList.remove('hidden');

        document.getElementById('lesson-body').innerHTML = lesson.content;

        // Render chord diagrams in lesson
        lesson.chords.forEach(chord => {
            const container = document.getElementById(`lesson-chord-${chord}`);
            if (container) {
                const canvas = document.createElement('canvas');
                container.appendChild(canvas);
                drawChordDiagram(canvas, chord, { width: 150, height: 180 });

                const label = document.createElement('div');
                label.className = 'chord-label';
                label.textContent = chord;
                container.appendChild(label);
            }
        });

        // Mark lesson as completed
        const completed = JSON.parse(localStorage.getItem('completedLessons') || '[]');
        if (!completed.includes(id)) {
            completed.push(id);
            localStorage.setItem('completedLessons', JSON.stringify(completed));
        }
    }

    document.getElementById('btn-back-lessons').addEventListener('click', () => {
        document.getElementById('lesson-content').classList.add('hidden');
        document.getElementById('lesson-list').classList.remove('hidden');
        renderLessonList();
    });

    // ===== Chord Library =====

    function renderChordGrid(category) {
        const chords = getChordsByCategory(category);
        const grid = document.getElementById('chord-grid');

        grid.innerHTML = Object.keys(chords).map(name => `
            <div class="chord-grid-item" data-chord="${name}">
                <div class="chord-name">${name}</div>
                <canvas id="grid-chord-${name}"></canvas>
            </div>
        `).join('');

        // Draw diagrams
        Object.keys(chords).forEach(name => {
            const canvas = document.getElementById(`grid-chord-${name}`);
            if (canvas) drawChordDiagram(canvas, name, { width: 120, height: 150 });
        });

        // Click to detail
        grid.querySelectorAll('.chord-grid-item').forEach(item => {
            item.addEventListener('click', () => openChordDetail(item.dataset.chord));
        });
    }

    function openChordDetail(chordName) {
        const chord = window.CHORD_DATABASE[chordName];
        if (!chord) return;

        document.getElementById('chord-grid').classList.add('hidden');
        document.getElementById('chord-categories').classList.add('hidden');
        const detail = document.getElementById('chord-detail');
        detail.classList.remove('hidden');

        const content = document.getElementById('chord-detail-content');
        content.innerHTML = `
            <h2>${chordName}</h2>
            <p class="chord-notes">Notes: ${chord.notes.join(' - ')}</p>
            <canvas id="detail-chord-canvas"></canvas>
            <div class="chord-tips">
                <h4>Tips</h4>
                <ul>${chord.tips.map(t => `<li>${t}</li>`).join('')}</ul>
            </div>
        `;

        const canvas = document.getElementById('detail-chord-canvas');
        drawChordDiagram(canvas, chordName, { width: 200, height: 240 });
    }

    document.getElementById('btn-back-chords').addEventListener('click', () => {
        document.getElementById('chord-detail').classList.add('hidden');
        document.getElementById('chord-grid').classList.remove('hidden');
        document.getElementById('chord-categories').classList.remove('hidden');
    });

    document.querySelectorAll('.chord-cat').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.chord-cat').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderChordGrid(btn.dataset.cat);
        });
    });

    // ===== Practice Mode =====

    function renderPracticeSetup() {
        const container = document.getElementById('practice-chord-select');
        const basicChords = ['Em', 'E', 'Am', 'A', 'Dm', 'D', 'G', 'C', 'E7', 'A7'];

        container.innerHTML = basicChords.map(name => `
            <button class="practice-chord-btn" data-chord="${name}">${name}</button>
        `).join('');

        container.querySelectorAll('.practice-chord-btn').forEach(btn => {
            btn.addEventListener('click', () => btn.classList.toggle('selected'));
        });

        document.getElementById('practice-tempo').addEventListener('input', (e) => {
            document.getElementById('tempo-display').textContent = e.target.value + 's';
        });
    }

    document.getElementById('btn-start-practice').addEventListener('click', () => {
        const selected = document.querySelectorAll('.practice-chord-btn.selected');
        if (selected.length < 2) {
            alert('Select at least 2 chords to practice!');
            return;
        }
        if (!isRunning) {
            alert('Start your camera & mic first!');
            return;
        }

        practiceChords = [...selected].map(b => b.dataset.chord);
        startPractice();
    });

    document.getElementById('btn-stop-practice').addEventListener('click', stopPractice);

    function startPractice() {
        practiceActive = true;
        practiceCorrect = 0;
        practiceTotal = 0;
        practiceStreak = 0;
        practiceIndex = 0;

        document.getElementById('practice-setup').classList.add('hidden');
        document.getElementById('practice-active').classList.remove('hidden');

        nextPracticeChord();
    }

    function nextPracticeChord() {
        if (!practiceActive) return;

        // Pick a random chord (different from current)
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * practiceChords.length);
        } while (practiceChords.length > 1 && newIndex === practiceIndex);
        practiceIndex = newIndex;

        const target = practiceChords[practiceIndex];
        document.getElementById('practice-target').textContent = target;
        practiceDetectedThisRound = false;
        practiceTotal++;

        // Draw the chord diagram
        const container = document.getElementById('practice-diagram-container');
        container.innerHTML = '<canvas id="practice-chord-canvas"></canvas>';
        drawChordDiagram(document.getElementById('practice-chord-canvas'), target, { width: 180, height: 210 });

        // Update score
        document.getElementById('score-correct').textContent = practiceCorrect;
        document.getElementById('score-total').textContent = practiceTotal;
        document.getElementById('score-streak').textContent = 'Streak: ' + practiceStreak;

        // Feedback
        const feedback = document.getElementById('practice-feedback');
        feedback.textContent = 'Play the chord!';
        feedback.className = 'waiting';

        // Timer bar
        const tempo = parseInt(document.getElementById('practice-tempo').value) * 1000;
        const fill = document.getElementById('timer-fill');
        fill.style.transition = 'none';
        fill.style.width = '100%';
        // Force reflow
        fill.offsetHeight;
        fill.style.transition = `width ${tempo}ms linear`;
        fill.style.width = '0%';

        clearTimeout(practiceTimer);
        practiceTimer = setTimeout(() => {
            if (!practiceDetectedThisRound) {
                feedback.textContent = 'Time\'s up! Try the next one.';
                feedback.className = 'wrong';
                practiceStreak = 0;
                document.getElementById('score-streak').textContent = 'Streak: 0';
            }
            setTimeout(nextPracticeChord, 800);
        }, tempo);
    }

    function checkPracticeChord(detectedChord) {
        const target = practiceChords[practiceIndex];
        if (detectedChord === target) {
            practiceDetectedThisRound = true;
            practiceCorrect++;
            practiceStreak++;

            const feedback = document.getElementById('practice-feedback');
            feedback.textContent = 'Correct! Great job!';
            feedback.className = 'correct';

            document.getElementById('score-correct').textContent = practiceCorrect;
            document.getElementById('score-streak').textContent = 'Streak: ' + practiceStreak;

            clearTimeout(practiceTimer);
            setTimeout(nextPracticeChord, 1200);
        }
    }

    function checkPracticeNote(noteInfo) {
        // For single-note chords or power chords, check root note
        const target = practiceChords[practiceIndex];
        const chordData = window.CHORD_DATABASE[target];
        if (!chordData) return;

        if (chordData.notes.includes(noteInfo.note)) {
            // At least one note matches - not a full chord match but feedback
            const feedback = document.getElementById('practice-feedback');
            if (!practiceDetectedThisRound) {
                feedback.textContent = `Hearing ${noteInfo.note}... keep going!`;
                feedback.className = 'waiting';
            }
        }
    }

    function stopPractice() {
        practiceActive = false;
        clearTimeout(practiceTimer);

        document.getElementById('practice-active').classList.add('hidden');
        document.getElementById('practice-setup').classList.remove('hidden');

        // Show summary
        if (practiceTotal > 0) {
            const pct = Math.round((practiceCorrect / practiceTotal) * 100);
            alert(`Practice complete!\n\nScore: ${practiceCorrect}/${practiceTotal} (${pct}%)\nBest streak: ${practiceStreak}`);
        }
    }

    // ===== Songs =====

    function renderSongList() {
        const container = document.getElementById('song-list');

        container.innerHTML = window.SONGS.map((song, i) => `
            <div class="song-card" data-index="${i}">
                <h4>${song.title}</h4>
                <div class="song-artist">${song.artist}</div>
                <div class="song-meta">
                    <span>${song.difficulty}</span>
                    <span>Chords: ${song.chords.join(', ')}</span>
                    ${song.capo ? `<span>Capo ${song.capo}</span>` : ''}
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.song-card').forEach(card => {
            card.addEventListener('click', () => openSong(parseInt(card.dataset.index)));
        });
    }

    function openSong(index) {
        const song = window.SONGS[index];
        if (!song) return;

        document.getElementById('song-list').classList.add('hidden');
        const player = document.getElementById('song-player');
        player.classList.remove('hidden');

        const content = document.getElementById('song-content');
        let html = `<h2>${song.title}</h2>`;
        html += `<div class="song-info">${song.artist} | ${song.difficulty}`;
        if (song.capo) html += ` | Capo fret ${song.capo}`;
        html += `</div>`;

        // Chord diagrams
        html += '<div style="display:flex;flex-wrap:wrap;justify-content:center;margin:10px 0;">';
        song.chords.forEach(c => {
            html += `<div class="chord-diagram"><canvas id="song-chord-${c}-${index}"></canvas><div class="chord-label">${c}</div></div>`;
        });
        html += '</div>';

        // Sections
        song.sections.forEach(section => {
            html += `<div class="song-section-label">${section.label}</div>`;
            section.lines.forEach(line => {
                html += `<div class="chord-line ${line.type === 'chords' ? 'chords' : 'lyrics'}">${line.text}</div>`;
            });
        });

        content.innerHTML = html;

        // Draw chord diagrams
        song.chords.forEach(c => {
            const canvas = document.getElementById(`song-chord-${c}-${index}`);
            if (canvas) drawChordDiagram(canvas, c, { width: 100, height: 130 });
        });
    }

    document.getElementById('btn-back-songs').addEventListener('click', () => {
        document.getElementById('song-player').classList.add('hidden');
        document.getElementById('song-list').classList.remove('hidden');
    });

    // ===== Webcam Overlay =====

    function drawOverlay() {
        if (!isRunning) return;

        const ctx = overlay.getContext('2d');
        const w = overlay.width;
        const h = overlay.height;

        ctx.clearRect(0, 0, w, h);

        // Show detected chord on overlay
        if (audioEngine.detectedChord) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(w - 160, 10, 150, 50);
            ctx.fillStyle = '#ffd700';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(audioEngine.detectedChord, w - 85, 45);
        }

        // Show note
        if (audioEngine.currentNote) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(10, 10, 100, 40);
            ctx.fillStyle = '#4caf50';
            ctx.font = 'bold 22px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(audioEngine.currentNote.fullName, 60, 38);
        }

        requestAnimationFrame(drawOverlay);
    }

    // Start overlay loop
    requestAnimationFrame(drawOverlay);

    // ===== Initialize =====

    renderLessonList();
    renderChordGrid('open');
    renderPracticeSetup();
    renderSongList();
})();
