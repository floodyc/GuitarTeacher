/**
 * Chord database with fingering diagrams and metadata.
 * Frets array: [E_low, A, D, G, B, E_high]
 *   -1 = muted/not played, 0 = open, 1+ = fret number
 * Fingers array: same order, 0 = open/muted, 1-4 = finger index
 */
window.CHORD_DATABASE = {
    // === Open Major Chords ===
    'A': {
        category: 'open',
        notes: ['A', 'C#', 'E'],
        frets: [-1, 0, 2, 2, 2, 0],
        fingers: [0, 0, 2, 1, 3, 0],
        tips: [
            'Keep your fingers arched so the high E string rings open.',
            'Try to fit all three fingers close together on the 2nd fret.',
            'The low E string should not be played.'
        ]
    },
    'C': {
        category: 'open',
        notes: ['C', 'E', 'G'],
        frets: [-1, 3, 2, 0, 1, 0],
        fingers: [0, 3, 2, 0, 1, 0],
        tips: [
            'Place your ring finger on the A string 3rd fret first.',
            'Arch your fingers to let the open G and high E strings ring.',
            'This is one of the most important chords - practice it daily!'
        ]
    },
    'D': {
        category: 'open',
        notes: ['D', 'F#', 'A'],
        frets: [-1, -1, 0, 2, 3, 2],
        fingers: [0, 0, 0, 1, 3, 2],
        tips: [
            'Only strum the top 4 strings (D, G, B, high E).',
            'Make a small triangle shape with your fingers.',
            'Keep your index finger arched to avoid muting the high E string.'
        ]
    },
    'E': {
        category: 'open',
        notes: ['E', 'G#', 'B'],
        frets: [0, 2, 2, 1, 0, 0],
        fingers: [0, 2, 3, 1, 0, 0],
        tips: [
            'Strum all 6 strings - they should all ring clearly.',
            'This is the same shape as Am, shifted down one string.',
            'Great chord for beginners as all strings are played.'
        ]
    },
    'G': {
        category: 'open',
        notes: ['G', 'B', 'D'],
        frets: [3, 2, 0, 0, 0, 3],
        fingers: [2, 1, 0, 0, 0, 3],
        tips: [
            'Stretch between the low E and high E strings.',
            'All 6 strings should ring out clearly.',
            'Some players use their pinky for the high E 3rd fret.'
        ]
    },

    // === Open Minor Chords ===
    'Am': {
        category: 'open',
        notes: ['A', 'C', 'E'],
        frets: [-1, 0, 2, 2, 1, 0],
        fingers: [0, 0, 2, 3, 1, 0],
        tips: [
            'Very similar to E major - same shape, different strings.',
            'The low E string should not be played.',
            'This is often the first minor chord beginners learn.'
        ]
    },
    'Dm': {
        category: 'open',
        notes: ['D', 'F', 'A'],
        frets: [-1, -1, 0, 2, 3, 1],
        fingers: [0, 0, 0, 2, 3, 1],
        tips: [
            'Only play the top 4 strings.',
            'Your index finger goes on the high E, 1st fret.',
            'Similar to D major but with a flattened 3rd.'
        ]
    },
    'Em': {
        category: 'open',
        notes: ['E', 'G', 'B'],
        frets: [0, 2, 2, 0, 0, 0],
        fingers: [0, 2, 3, 0, 0, 0],
        tips: [
            'One of the easiest chords - only two fingers needed!',
            'Strum all 6 strings.',
            'Great first chord for absolute beginners.'
        ]
    },

    // === Open 7th Chords ===
    'A7': {
        category: 'open',
        notes: ['A', 'C#', 'E', 'G'],
        frets: [-1, 0, 2, 0, 2, 0],
        fingers: [0, 0, 2, 0, 3, 0],
        tips: [
            'Like A major but with the G string open.',
            'Only two fingers needed.',
            'Common in blues and folk music.'
        ]
    },
    'B7': {
        category: 'open',
        notes: ['B', 'D#', 'F#', 'A'],
        frets: [-1, 2, 1, 2, 0, 2],
        fingers: [0, 2, 1, 3, 0, 4],
        tips: [
            'Uses all four fingers.',
            'Essential for playing in the key of E.',
            'Make sure the open B string rings clearly.'
        ]
    },
    'D7': {
        category: 'open',
        notes: ['D', 'F#', 'A', 'C'],
        frets: [-1, -1, 0, 2, 1, 2],
        fingers: [0, 0, 0, 2, 1, 3],
        tips: [
            'Only play the top 4 strings.',
            'Like D major with a slight finger shift.',
            'Common in blues progressions.'
        ]
    },
    'E7': {
        category: 'open',
        notes: ['E', 'G#', 'B', 'D'],
        frets: [0, 2, 0, 1, 0, 0],
        fingers: [0, 2, 0, 1, 0, 0],
        tips: [
            'Like E major but with the D string open.',
            'Very easy - only two fingers.',
            'Used heavily in blues music.'
        ]
    },
    'G7': {
        category: 'open',
        notes: ['G', 'B', 'D', 'F'],
        frets: [3, 2, 0, 0, 0, 1],
        fingers: [3, 2, 0, 0, 0, 1],
        tips: [
            'Like G major but with a finger on the high E 1st fret.',
            'All 6 strings should ring.',
            'Often leads back to C major in chord progressions.'
        ]
    },

    // === Barre Chords ===
    'F': {
        category: 'barre',
        notes: ['F', 'A', 'C'],
        frets: [1, 3, 3, 2, 1, 1],
        fingers: [1, 3, 4, 2, 1, 1],
        barreString: 0,
        barreFret: 1,
        tips: [
            'The dreaded F chord! Use your index finger to barre all strings at fret 1.',
            'Press with the side of your index finger, not the flat part.',
            'It takes weeks of practice - be patient with yourself.',
            'Start by just getting the barre to ring clearly.'
        ]
    },
    'Bm': {
        category: 'barre',
        notes: ['B', 'D', 'F#'],
        frets: [-1, 2, 4, 4, 3, 2],
        fingers: [0, 1, 3, 4, 2, 1],
        barreString: 1,
        barreFret: 2,
        tips: [
            'Barre from the A string at fret 2.',
            'Based on the Am shape moved up 2 frets.',
            'Don\'t play the low E string.'
        ]
    },

    // === Power Chords ===
    'A5': {
        category: 'power',
        notes: ['A', 'E'],
        frets: [-1, 0, 2, 2, -1, -1],
        fingers: [0, 0, 1, 2, 0, 0],
        tips: [
            'Only play 3 strings (A, D, G).',
            'Mute the other strings with your fretting hand.',
            'The foundation of rock and punk guitar!'
        ]
    },
    'E5': {
        category: 'power',
        notes: ['E', 'B'],
        frets: [0, 2, 2, -1, -1, -1],
        fingers: [0, 1, 2, 0, 0, 0],
        tips: [
            'Only play 3 strings (low E, A, D).',
            'Add distortion for the classic rock sound.',
            'Easy to slide up and down the neck.'
        ]
    },
    'G5': {
        category: 'power',
        notes: ['G', 'D'],
        frets: [3, 5, 5, -1, -1, -1],
        fingers: [1, 3, 4, 0, 0, 0],
        tips: [
            'Same shape as E5, just moved up 3 frets.',
            'Power chords are moveable shapes.',
            'Mute unused strings for a clean sound.'
        ]
    },
    'D5': {
        category: 'power',
        notes: ['D', 'A'],
        frets: [-1, -1, 0, 2, 3, -1],
        fingers: [0, 0, 0, 1, 2, 0],
        tips: [
            'Can also be played on the A string, 5th fret.',
            'Only strum the strings you\'re fretting plus the open D.',
            'Great for punk rock riffs.'
        ]
    },
    'C5': {
        category: 'power',
        notes: ['C', 'G'],
        frets: [-1, 3, 5, 5, -1, -1],
        fingers: [0, 1, 3, 4, 0, 0],
        tips: [
            'Based on the moveable power chord shape.',
            'Root note is on the A string.',
            'Can be moved anywhere on the neck.'
        ]
    }
};

/**
 * Draw a chord diagram on a canvas.
 */
function drawChordDiagram(canvas, chordName, options = {}) {
    const chord = window.CHORD_DATABASE[chordName];
    if (!chord) return;

    const ctx = canvas.getContext('2d');
    const width = options.width || 150;
    const height = options.height || 180;
    canvas.width = width;
    canvas.height = height;

    const colors = {
        bg: options.bg || '#1a1a2e',
        line: '#555',
        dot: '#e94560',
        text: '#e0e0e0',
        open: '#4caf50',
        muted: '#888',
        nut: '#ffd700',
        finger: '#fff'
    };

    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    const leftMargin = 30;
    const topMargin = 35;
    const stringSpacing = (width - leftMargin - 15) / 5;
    const fretSpacing = (height - topMargin - 20) / 4;

    // Chord name
    ctx.fillStyle = colors.text;
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(chordName, width / 2, 18);

    // Find fret range
    const playedFrets = chord.frets.filter(f => f > 0);
    const minFret = playedFrets.length > 0 ? Math.min(...playedFrets) : 1;
    const maxFret = playedFrets.length > 0 ? Math.max(...playedFrets) : 1;
    let startFret = 1;
    if (maxFret > 4) {
        startFret = minFret;
    }

    // Nut or fret number
    if (startFret === 1) {
        ctx.fillStyle = colors.nut;
        ctx.fillRect(leftMargin - 2, topMargin - 3, stringSpacing * 5 + 4, 6);
    } else {
        ctx.fillStyle = colors.text;
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(startFret + 'fr', leftMargin - 6, topMargin + fretSpacing / 2 + 4);
    }

    // Draw grid
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 1;

    // Strings (vertical)
    for (let i = 0; i < 6; i++) {
        const x = leftMargin + i * stringSpacing;
        ctx.beginPath();
        ctx.moveTo(x, topMargin);
        ctx.lineTo(x, topMargin + fretSpacing * 4);
        ctx.stroke();
    }

    // Frets (horizontal)
    for (let i = 0; i <= 4; i++) {
        const y = topMargin + i * fretSpacing;
        ctx.beginPath();
        ctx.moveTo(leftMargin, y);
        ctx.lineTo(leftMargin + stringSpacing * 5, y);
        ctx.stroke();
    }

    // Draw finger positions
    for (let i = 0; i < 6; i++) {
        const x = leftMargin + i * stringSpacing;
        const fret = chord.frets[i];

        if (fret === -1) {
            // Muted
            ctx.fillStyle = colors.muted;
            ctx.font = '14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('x', x, topMargin - 8);
        } else if (fret === 0) {
            // Open
            ctx.strokeStyle = colors.open;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(x, topMargin - 12, 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = 1;
        } else {
            // Fretted
            const fretPos = fret - startFret;
            const y = topMargin + fretPos * fretSpacing + fretSpacing / 2;
            const radius = Math.min(stringSpacing, fretSpacing) * 0.35;

            ctx.fillStyle = colors.dot;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();

            // Finger number
            if (chord.fingers && chord.fingers[i] > 0) {
                ctx.fillStyle = colors.finger;
                ctx.font = 'bold 10px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(chord.fingers[i].toString(), x, y);
                ctx.textBaseline = 'alphabetic';
            }
        }
    }

    // Draw barre if present
    if (chord.barreString !== undefined && chord.barreFret !== undefined) {
        const startStr = chord.barreString;
        const endStr = 5;
        const fretPos = chord.barreFret - startFret;
        const y = topMargin + fretPos * fretSpacing + fretSpacing / 2;
        const x1 = leftMargin + startStr * stringSpacing;
        const x2 = leftMargin + endStr * stringSpacing;
        const radius = Math.min(stringSpacing, fretSpacing) * 0.3;

        ctx.strokeStyle = colors.dot;
        ctx.lineWidth = radius * 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.lineCap = 'butt';
    }
}

/**
 * Get chords by category.
 */
function getChordsByCategory(category) {
    const result = {};
    for (const [name, data] of Object.entries(window.CHORD_DATABASE)) {
        if (data.category === category) {
            result[name] = data;
        }
    }
    return result;
}
