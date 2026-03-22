/**
 * Lesson curriculum for beginner guitar players.
 * Each lesson includes content, exercises, and chords to practice.
 */
window.LESSONS = [
    {
        id: 1,
        title: 'Getting Started',
        description: 'Hold your guitar, learn the string names, and tune up.',
        difficulty: 'Beginner',
        duration: '10 min',
        chords: [],
        content: `
<h2>Welcome to Guitar!</h2>
<p>Let's start with the basics. Before playing any chords or songs, you need to know how to hold your guitar and understand its parts.</p>

<h3>How to Hold Your Guitar</h3>
<ul>
    <li><strong>Sit comfortably</strong> with the guitar body resting on your right leg (for right-handed players).</li>
    <li><strong>Keep the neck</strong> angled slightly upward, not pointing at the floor.</li>
    <li><strong>Your right hand</strong> (strumming hand) should hang naturally over the sound hole.</li>
    <li><strong>Your left hand</strong> (fretting hand) wraps around the neck with your thumb behind it.</li>
</ul>

<h3>String Names</h3>
<p>From thickest to thinnest, the strings are:</p>
<ol>
    <li><strong>E</strong> (low E) - thickest string</li>
    <li><strong>A</strong></li>
    <li><strong>D</strong></li>
    <li><strong>G</strong></li>
    <li><strong>B</strong></li>
    <li><strong>e</strong> (high E) - thinnest string</li>
</ol>
<p class="tip">Memory trick: <strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie!</p>

<h3>Tune Your Guitar</h3>
<p>Click the <strong>Tuner</strong> tab to tune each string. Play each string one at a time and adjust the tuning peg until the note is in tune (green indicator).</p>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Click "Start Camera & Mic" and go to the Tuner tab. Play each open string and tune your guitar.</p>
</div>

<h3>Your First Strum</h3>
<p>Hold your pick between your thumb and index finger. Strum downward across all strings gently. Don't worry about fretting any notes yet - just get comfortable with the motion.</p>

<div class="tip">Take breaks! Your fingers will be sore at first. This is normal and will get better with practice.</div>
`
    },
    {
        id: 2,
        title: 'Your First Two Chords: Em & E',
        description: 'Learn the easiest chords on guitar and switch between them.',
        difficulty: 'Beginner',
        duration: '15 min',
        chords: ['Em', 'E'],
        content: `
<h2>Em and E Major</h2>
<p>These are the easiest chords on guitar because they use only 2 fingers and you strum all 6 strings.</p>

<h3>Em (E Minor)</h3>
<p>Place your middle finger on the A string, 2nd fret, and your ring finger on the D string, 2nd fret. Strum all 6 strings.</p>
<div id="lesson-chord-Em" class="chord-diagram"></div>

<h3>E Major</h3>
<p>Same as Em, but add your index finger on the G string, 1st fret.</p>
<div id="lesson-chord-E" class="chord-diagram"></div>

<h3>Switching Between Em and E</h3>
<p>The key to guitar is smooth chord changes. Practice this:</p>
<ol>
    <li>Play Em - strum 4 times</li>
    <li>Switch to E - strum 4 times</li>
    <li>Repeat! Try to make the switch smoother each time.</li>
</ol>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Start your mic and play Em. Watch the chord detector below the webcam. Can it detect your chord? Now switch to E!</p>
</div>

<p class="tip">Don't worry about speed at first. Accuracy matters more than speed. Speed will come naturally with practice.</p>

<div class="warning">If your fingers hurt, take a 5-minute break. Soreness is normal for the first few weeks!</div>
`
    },
    {
        id: 3,
        title: 'Adding Am and Dm',
        description: 'Two more essential minor chords for your toolkit.',
        difficulty: 'Beginner',
        duration: '15 min',
        chords: ['Am', 'Dm'],
        content: `
<h2>Am and Dm Chords</h2>
<p>Now that you know Em and E, let's add two more minor chords. These are used in thousands of songs!</p>

<h3>Am (A Minor)</h3>
<p>This is the same shape as E major, just moved up one string set.</p>
<div id="lesson-chord-Am" class="chord-diagram"></div>
<p>Don't strum the low E string. Start your strum from the A string.</p>

<h3>Dm (D Minor)</h3>
<p>This chord only uses the top 4 strings.</p>
<div id="lesson-chord-Dm" class="chord-diagram"></div>

<h3>Practice Progression: Am - Dm - Em</h3>
<p>This is a classic minor chord progression. Strum each chord 4 times:</p>
<ol>
    <li>Am (4 strums)</li>
    <li>Dm (4 strums)</li>
    <li>Em (4 strums)</li>
    <li>Am (4 strums)</li>
    <li>Repeat!</li>
</ol>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Go to the Practice tab and select Am, Dm, and Em. Set the tempo to 6 seconds and practice switching between them!</p>
</div>
`
    },
    {
        id: 4,
        title: 'The Big Three: G, C, and D',
        description: 'The most common major chords used in popular music.',
        difficulty: 'Beginner',
        duration: '20 min',
        chords: ['G', 'C', 'D'],
        content: `
<h2>G, C, and D Major</h2>
<p>These three chords alone can play hundreds of popular songs. They're the foundation of music in the key of G.</p>

<h3>G Major</h3>
<div id="lesson-chord-G" class="chord-diagram"></div>
<p>This chord requires a big stretch. Your ring finger and middle finger are on the low strings, and your pinky reaches to the high E.</p>

<h3>C Major</h3>
<div id="lesson-chord-C" class="chord-diagram"></div>
<p>Don't play the low E string. Make sure each string rings clearly - press firmly just behind the fret wire.</p>

<h3>D Major</h3>
<div id="lesson-chord-D" class="chord-diagram"></div>
<p>Only play the top 4 strings. This chord has a bright, happy sound.</p>

<h3>The G-C-D Progression</h3>
<p>This is possibly the most common chord progression in Western music:</p>
<ol>
    <li>G (4 strums)</li>
    <li>C (4 strums)</li>
    <li>D (4 strums)</li>
    <li>G (4 strums)</li>
</ol>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Practice this progression slowly. Focus on clean chord changes. If you can play G-C-D smoothly, you can play dozens of songs!</p>
</div>

<p class="tip">The switch from G to C is one of the trickiest for beginners. Practice just that change 20 times in a row.</p>
`
    },
    {
        id: 5,
        title: 'A Major and Putting It Together',
        description: 'Learn A major and combine all your chords.',
        difficulty: 'Beginner',
        duration: '15 min',
        chords: ['A'],
        content: `
<h2>A Major</h2>
<p>A major is another essential open chord. With this, you now know enough chords to play most beginner songs!</p>

<div id="lesson-chord-A" class="chord-diagram"></div>

<p>Three fingers all squeeze onto the 2nd fret. Keep your fingers arched so the open strings ring clearly.</p>

<h3>Common Progressions You Can Now Play</h3>

<h4>Pop/Rock: G - D - Em - C</h4>
<p>This is the "4 chord song" progression. Countless hits use these exact chords!</p>

<h4>Folk: G - Em - C - D</h4>
<p>Classic folk and country progression.</p>

<h4>Blues feel: A - D - A - E</h4>
<p>A simple 12-bar blues style.</p>

<h4>Sad/Emotional: Am - G - C - Em</h4>
<p>Minor key progression used in many ballads.</p>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Pick one of the progressions above and practice it. Start slow (6 seconds per chord), then gradually speed up as you get comfortable. Use the Practice tab to drill it!</p>
</div>
`
    },
    {
        id: 6,
        title: '7th Chords for Flavor',
        description: 'Add color to your playing with dominant 7th chords.',
        difficulty: 'Beginner',
        duration: '15 min',
        chords: ['E7', 'A7', 'D7', 'G7'],
        content: `
<h2>Dominant 7th Chords</h2>
<p>7th chords add a jazzy, bluesy flavor to your playing. They create tension that "wants" to resolve to another chord.</p>

<h3>E7</h3>
<div id="lesson-chord-E7" class="chord-diagram"></div>
<p>Like E major, but lift your ring finger off. Easy!</p>

<h3>A7</h3>
<div id="lesson-chord-A7" class="chord-diagram"></div>
<p>Like A major, but lift your middle finger. Only two fingers needed.</p>

<h3>D7</h3>
<div id="lesson-chord-D7" class="chord-diagram"></div>

<h3>G7</h3>
<div id="lesson-chord-G7" class="chord-diagram"></div>

<h3>The Blues Shuffle</h3>
<p>Try this classic blues progression:</p>
<ol>
    <li>E7 (4 bars)</li>
    <li>A7 (2 bars)</li>
    <li>E7 (2 bars)</li>
    <li>B7 (1 bar) → A7 (1 bar)</li>
    <li>E7 (2 bars)</li>
</ol>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Play E7 and compare it to E major. Hear the difference? The 7th adds a "bluesy" quality. Now try the blues shuffle above!</p>
</div>
`
    },
    {
        id: 7,
        title: 'Strumming Patterns',
        description: 'Move beyond simple downstrums with rhythmic patterns.',
        difficulty: 'Beginner',
        duration: '20 min',
        chords: ['G', 'C', 'D', 'Em'],
        content: `
<h2>Strumming Patterns</h2>
<p>So far you've been doing simple down strums. Let's add some rhythm!</p>

<h3>Pattern 1: Down-Down-Up-Up-Down-Up</h3>
<p>This is the most versatile strumming pattern. Written as: <strong>D D U U D U</strong></p>
<p>Count: 1  2  &amp;  &amp;  3  &amp;</p>

<h3>How to Practice</h3>
<ol>
    <li>Start with just your strumming hand - mute the strings with your left hand</li>
    <li>Say the pattern out loud: "down, down, up, up, down, up"</li>
    <li>Start very slowly - speed doesn't matter yet</li>
    <li>Once the strumming hand is comfortable, add a simple chord like Em</li>
</ol>

<h3>Pattern 2: Island Strum</h3>
<p><strong>D  DU  UDU</strong></p>
<p>This pattern works great for slower, relaxed songs.</p>

<h3>Pattern 3: Driving Rock</h3>
<p><strong>D D D D D D D D</strong> (all downstrokes, even eighth notes)</p>
<p>Simple but powerful when played with energy!</p>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Play a G chord and practice Pattern 1 (D D U U D U). Repeat it until it feels natural, then try switching between G and C while maintaining the pattern.</p>
</div>

<p class="tip">Your strumming hand should always be moving in a down-up motion like a pendulum, even when you're not hitting the strings on certain beats.</p>

<p class="warning">The most common mistake: stopping your strumming hand during chord changes. Keep the hand moving even if you miss some strings during the switch!</p>
`
    },
    {
        id: 8,
        title: 'Power Chords & Rock',
        description: 'Learn moveable power chords for rock and punk.',
        difficulty: 'Beginner',
        duration: '15 min',
        chords: ['E5', 'A5', 'G5', 'D5'],
        content: `
<h2>Power Chords</h2>
<p>Power chords are the backbone of rock, punk, metal, and alternative music. They use only 2-3 strings and are easy to play!</p>

<h3>What Makes Them Special</h3>
<ul>
    <li>They're neither major nor minor - they work everywhere</li>
    <li>They're <strong>moveable</strong> - the same shape works at any fret</li>
    <li>They sound great with distortion</li>
</ul>

<h3>E5 Power Chord</h3>
<div id="lesson-chord-E5" class="chord-diagram"></div>

<h3>A5 Power Chord</h3>
<div id="lesson-chord-A5" class="chord-diagram"></div>

<h3>The Power Chord Shape</h3>
<p>Once you know the E5 shape, you can move it anywhere on the neck:</p>
<ul>
    <li>Fret 1 = F5</li>
    <li>Fret 3 = G5</li>
    <li>Fret 5 = A5 (same as open A5)</li>
    <li>Fret 7 = B5</li>
</ul>

<h3>Classic Rock Riff</h3>
<p>Try this simple punk progression:</p>
<p><strong>E5 - E5 - A5 - A5 - D5 - A5 - E5 - E5</strong></p>
<p>Play each chord with aggressive downstrokes!</p>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Play E5 with some attitude! Mute the strings you're not playing by lightly resting your fretting fingers on them. Try sliding the power chord shape up the neck.</p>
</div>
`
    },
    {
        id: 9,
        title: 'The F Chord Challenge',
        description: 'Tackle the infamous barre chord with step-by-step guidance.',
        difficulty: 'Intermediate',
        duration: '25 min',
        chords: ['F'],
        content: `
<h2>The F Chord</h2>
<p>The F barre chord is every beginner's nemesis. But with the right approach, you WILL get it!</p>

<div id="lesson-chord-F" class="chord-diagram"></div>

<h3>Step-by-Step Approach</h3>

<h4>Step 1: The Barre</h4>
<p>Just practice the barre first. Lay your index finger flat across all strings at the 1st fret. Press with the <strong>side</strong> of your finger (near the bone), not the fleshy pad.</p>

<h4>Step 2: Check Each String</h4>
<p>Pick each string one by one. Every string should ring clearly. Adjust your finger position until they do.</p>

<h4>Step 3: Add the Shape</h4>
<p>Now add the other fingers (it's an E major shape behind the barre). Focus on pressing firmly with all fingers.</p>

<h3>Common Problems</h3>
<ul>
    <li><strong>Buzzing strings:</strong> Press harder with your index finger, or adjust its position</li>
    <li><strong>Hand cramps:</strong> Take breaks! Your hand will build strength over time</li>
    <li><strong>Muted strings:</strong> Make sure your other fingers aren't touching adjacent strings</li>
</ul>

<div class="tip">It can take 2-4 weeks of daily practice to get F sounding clean. This is completely normal! Don't give up.</div>

<h3>Easy F Alternative</h3>
<p>While you're learning the full F barre, you can use this simplified version:</p>
<p>Just play the top 4 strings: x-x-3-2-1-1 (a partial barre). This gets you playing songs while you build strength for the full chord.</p>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Spend 2 minutes just on the barre. Then try the full F chord. Record yourself and listen back - which strings are buzzing?</p>
</div>
`
    },
    {
        id: 10,
        title: 'Play Your First Songs!',
        description: 'Put it all together and play complete songs.',
        difficulty: 'Beginner',
        duration: '30 min',
        chords: ['G', 'C', 'D', 'Em', 'Am'],
        content: `
<h2>Time to Play Songs!</h2>
<p>You now know enough chords to play real songs! Head to the <strong>Songs</strong> tab to find beginner-friendly songs with chord charts.</p>

<h3>Tips for Playing Songs</h3>
<ol>
    <li><strong>Start slow</strong> - Way slower than the original. Speed comes later.</li>
    <li><strong>Focus on chord changes</strong> - Get the transitions smooth before worrying about strumming.</li>
    <li><strong>Use a simple strum</strong> - Just downstrokes at first, then add patterns.</li>
    <li><strong>Don't stop for mistakes</strong> - Keep the rhythm going even if you miss a chord.</li>
    <li><strong>Practice the hard parts</strong> - Loop the tricky chord change 20 times.</li>
</ol>

<h3>Recommended First Songs</h3>
<p>Check the Songs tab! Start with songs marked as "Easy" difficulty. These use chords you already know.</p>

<h3>Daily Practice Routine (15-20 min)</h3>
<ol>
    <li><strong>Warm up:</strong> Strum each open chord once (2 min)</li>
    <li><strong>Chord changes:</strong> Practice your weakest transition 20 times (5 min)</li>
    <li><strong>Strumming:</strong> Play a progression with a strumming pattern (5 min)</li>
    <li><strong>Song:</strong> Work on a song you're learning (5-8 min)</li>
</ol>

<div class="tip">Consistency beats duration. 15 minutes every day is better than 2 hours once a week!</div>

<div class="try-it">
    <h4>Try It!</h4>
    <p>Pick a song from the Songs tab and give it a try! Don't worry about sounding perfect - just have fun and keep strumming!</p>
</div>
`
    }
];
