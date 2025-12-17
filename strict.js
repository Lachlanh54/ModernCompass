// --- CONFIGURATION ---
const canvas = document.getElementById('compassCanvas');
const ctx = canvas.getContext('2d');
const width = canvas.width;
const height = canvas.height;
const centerX = width / 2;
const centerY = height / 2;
const scale = 35; // Pixels per unit

// Celebrity Data Points (Ranges: -10 to 10)
const celebs = [
    { x: -8, y: 8, label: "James Charles" },
    { x: -5, y: 6, label: "Matty Healy" },
    { x: -7, y: 3, label: "Julia Fox" },
    { x: -3, y: 9, label: "Ezra Miller" },
    { x: 8, y: 8, label: "Kanye West" },
    { x: 5, y: 6, label: "Elon Musk" },
    { x: 9, y: 3, label: "Jordan Peterson" },
    { x: 4, y: 7, label: "Andrew Tate" },
    { x: -6, y: -7, label: "Kris Jenner" },
    { x: -4, y: -5, label: "Ellen" },
    { x: -6, y: -8, label: "RuPaul" },
    { x: 7, y: -7, label: "Zuckerberg" },
    { x: 5, y: -5, label: "Tom Cruise" },
    { x: 4, y: -3, label: "Joe Rogan" },
    { x: 6, y: -8, label: "Patrick Bateman" },
    { x: 0, y: 0, label: "Normie" }
];

// --- DRAWING FUNCTIONS ---

function drawCompass(userX = null, userY = null) {
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Background Quadrants
    // Top Left (Red)
    ctx.fillStyle = "#ffb3b3";
    ctx.fillRect(0, 0, centerX, centerY);
    // Top Right (Blue)
    ctx.fillStyle = "#99ccff";
    ctx.fillRect(centerX, 0, centerX, centerY);
    // Bottom Left (Green)
    ctx.fillStyle = "#b3ffb3";
    ctx.fillRect(0, centerY, centerX, centerY);
    // Bottom Right (Yellow)
    ctx.fillStyle = "#ffffb3";
    ctx.fillRect(centerX, centerY, centerX, centerY);

    // 2. Draw Quadrant Titles (Background Text)
    ctx.fillStyle = "rgba(0,0,0,0.1)";
    ctx.font = "bold 40px Courier New";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("FERAL POP-STAR", centerX / 2, centerY / 2);
    ctx.fillText("EDGELORD GYM-BRO", centerX * 1.5, centerY / 2);
    ctx.fillText("CORPORATE SLAY", centerX / 2, centerY * 1.5);
    ctx.fillText("HUSTLE-GRINDSET", centerX * 1.5, centerY * 1.5);

    // 3. Draw Axes
    ctx.beginPath();
    ctx.strokeStyle = "black";
    ctx.lineWidth = 3;
    // X Axis
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    // Y Axis
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // 4. Draw Axis Labels
    ctx.fillStyle = "black";
    ctx.font = "bold 20px Courier New";
    ctx.fillText("Stimming (Chaos)", centerX, 30);
    ctx.fillText("Masking (Order)", centerX, height - 20);
    ctx.textAlign = "left";
    ctx.fillText("Closeted", width - 120, centerY - 10);
    ctx.textAlign = "right";
    ctx.fillText("Gay", 100, centerY - 10);

    // 5. Plot Celebs
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    celebs.forEach(celeb => {
        const plotX = centerX + (celeb.x * scale);
        const plotY = centerY - (celeb.y * scale); 
        
        ctx.beginPath();
        ctx.arc(plotX, plotY, 4, 0, 2 * Math.PI);
        ctx.fillStyle = "black";
        ctx.fill();
        
        // Text stroke for readability
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.strokeText(celeb.label, plotX, plotY + 15);
        ctx.fillStyle = "black";
        ctx.fillText(celeb.label, plotX, plotY + 15);
    });

    // 6. Plot User Result (if exists)
    if (userX !== null && userY !== null) {
        const plotX = centerX + (userX * scale);
        const plotY = centerY - (userY * scale);

        // Draw glowing ring
        ctx.beginPath();
        ctx.arc(plotX, plotY, 15, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(255, 0, 0, 0.3)";
        ctx.fill();
        
        // Draw main dot
        ctx.beginPath();
        ctx.arc(plotX, plotY, 8, 0, 2 * Math.PI);
        ctx.fillStyle = "red";
        ctx.fill();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = "bold 18px Courier New";
        ctx.fillStyle = "red";
        ctx.fillText("YOU", plotX, plotY - 20);
    }
}

// Initial Draw
drawCompass();


// --- QUIZ LOGIC ---

const questions = [
    // X-AXIS QUESTIONS (Positive = Closeted/Right, Negative = Gay/Left)
    { 
        text: "How do you feel about the movie 'Fight Club'?", 
        axis: "x", 
        direction: 1 // Agreeing implies 'Trad' leaning -> Closeted side
    },
    { 
        text: "Is 'Camp' a valid aesthetic or just annoying?", 
        axis: "x", 
        direction: -1 // Agreeing implies 'Gay' side
    },
    { 
        text: "Do you own a piece of clothing purely for 'ironic' reasons?", 
        axis: "x", 
        direction: -1 
    },
    { 
        text: "How much do you worry about your testosterone levels?", 
        axis: "x", 
        direction: 1 
    },
    { 
        text: "Do you unironically use the word 'Bro'?", 
        axis: "x", 
        direction: 1 
    },

    // Y-AXIS QUESTIONS (Positive = Stimming/Up, Negative = Masking/Down)
    { 
        text: "Can you sit in silence for 15 minutes without checking your phone?", 
        axis: "y", 
        direction: -1 // Yes implies Order/Masking
    },
    { 
        text: "How many browser tabs do you have open right now?", 
        axis: "y", 
        direction: 1 // Many implies Chaos/Stimming
    },
    { 
        text: "Do you plan your outfits the night before?", 
        axis: "y", 
        direction: -1 
    },
    { 
        text: "Is your internal monologue screaming?", 
        axis: "y", 
        direction: 1 
    },
    { 
        text: "Do you feel the need to optimize every aspect of your life?", 
        axis: "y", 
        direction: -1 
    }
];

let currentQuestionIndex = 0;
let scoreX = 0;
let scoreY = 0;

function scrollToQuiz() {
    document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
}

function answer(weight) {
    const q = questions[currentQuestionIndex];
    
    // Apply score
    if (q.axis === "x") {
        scoreX += (weight * q.direction);
    } else {
        scoreY += (weight * q.direction);
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function showQuestion() {
    const q = questions[currentQuestionIndex];
    document.getElementById('q-text').innerText = q.text;
}

function finishQuiz() {
    // Normalize scores to roughly -10 to 10 range
    // 5 questions per axis. Max raw score is 5. 5 * 2 = 10.
    const finalX = scoreX * 2;
    const finalY = scoreY * 2;

    // Determine Archetype
    let archetype = "";
    if (finalY >= 0) { // Top
        if (finalX < 0) archetype = "FERAL POP-STAR (Gay + Stimming)";
        else archetype = "EDGELORD GYM-BRO (Closeted + Stimming)";
    } else { // Bottom
        if (finalX < 0) archetype = "CORPORATE SLAY (Gay + Masking)";
        else archetype = "HUSTLE-GRINDSET (Closeted + Masking)";
    }

    if (Math.abs(finalX) < 2 && Math.abs(finalY) < 2) {
        archetype = "CENTRIST NORMIE (The Grill Pill)";
    }

    // Display Result
    document.getElementById('quiz-section').classList.add('hidden');
    document.getElementById('user-result-display').classList.remove('hidden');
    document.getElementById('result-archetype').innerText = archetype;
    document.getElementById('result-coords').innerText = `X: ${finalX}, Y: ${finalY}`;

    // Scroll back to visualizer
    document.getElementById('visualizer-section').scrollIntoView({ behavior: 'smooth' });

    // Redraw canvas with user point
    drawCompass(finalX, finalY);
}

// Initialize first question
showQuestion();