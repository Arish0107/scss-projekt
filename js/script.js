// ============================
// SCENE DATA
// Det forgrenede scenarie struktureret som objekt
// ============================

const scenes = {
    start: {
        text: 'Du sidder på en café og skal hurtigt aflevere en opgave. Du ser et gratis netværk: "Café_free_wifi"',
        question: 'Hvad gør du?',
        progress: 'Scene 1 af 3',
        choices: [
            { text: 'Forbinder med det samme', next: 'forbinder' },
            { text: 'Spørger personalet om det rigtige netværk', next: 'spoerger' }
        ]
    },

    forbinder: {
        text: 'Du forbinder til netværket uden at tjekke det. Du åbner din studieplatform.',
        question: 'Hvad gør du?',
        progress: 'Scene 2 af 3',
        choices: [
            { text: 'Logger ind', next: 'fakeHotspot' },
            { text: 'Tjekker om siden er sikker (https)', next: 'middel' }
        ]
    },

    spoerger: {
        text: 'Du spørger personalet og får det rigtige netværk.',
        question: 'Hvad gør du?',
        progress: 'Scene 2 af 3',
        choices: [
            { text: 'Logger ind direkte', next: 'middel' },
            { text: 'Bruger VPN', next: 'godSlutning' }
        ]
    },

    // SLUTNINGER
    godSlutning: {
        text: 'Du bruger VPN',
        question: 'Læring:',
        progress: 'Scene 3 af 3 - Godt valg!',
        ending: 'good',
        icon: '✅',
        learnings: [
            'Kryptering beskytter dine data',
            'Du minimerer risikoen'
        ]
    },

    middel: {
        text: 'Du logger ind - det er bedre, men stadig lidt risikabelt.',
        question: 'Læring:',
        progress: 'Scene 3 af 3 - Kunne være bedre',
        ending: 'medium',
        icon: '⚠️',
        learnings: [
            'Selv legitime hotspot kan være usikre',
            'Brug helst VPN eller tjek om siden er sikker (https)'
        ]
    },

    fakeHotspot: {
        text: 'Netværket var falsk (fake hotspot). En hacker opsnappede dine login-oplysninger.',
        question: 'Læring:',
        progress: 'Scene 3 af 3 - Uheldigt valg',
        ending: 'bad',
        icon: '❌',
        learnings: [
            'Brug ikke åbne netværk uden at verificere dem',
            'Undgå login på usikre forbindelser'
        ]
    }
};


// DOM-elementer
const sceneTextEl = document.getElementById('scene-text');
const sceneQuestionEl = document.getElementById('scene-question');
const sceneProgressEl = document.getElementById('scene-progress');
const choicesEl = document.getElementById('choices');
const restartBtn = document.getElementById('restart-btn');

// Variabel til at holde nuværende scene
let currentScene = 'start';

/**
 * Viser en scene baseret på scene-key
 */
function showScene(sceneKey) {
    const scene = scenes[sceneKey];
    currentScene = sceneKey;

    // Opdater progress-tekst
    sceneProgressEl.textContent = scene.progress || '';

    // Opdater scene-tekst (med ikon hvis det er en slutning)
    if (scene.icon) {
        sceneTextEl.textContent = scene.icon + ' ' + scene.text;
    } else {
        sceneTextEl.textContent = scene.text;
    }

    sceneQuestionEl.textContent = scene.question;

    // Ryd gamle valg
    choicesEl.innerHTML = '';

    // Fjern eventuelle ending-klasser fra body
    document.body.classList.remove('ending--good', 'ending--medium', 'ending--bad');

    // Tjek om det er en slutning eller en valg-scene
    if (scene.ending) {
        renderEnding(scene);
    } else {
        renderChoices(scene.choices);
        restartBtn.classList.add('hidden');
    }
}

/**
 * Render valg-knapper for en almindelig scene
 */
function renderChoices(choices) {
    choices.forEach(choice => {
        const btn = createButton(choice.text, 'btn btn--primary');
        btn.addEventListener('click', () => handleChoice(choice.next));
        choicesEl.appendChild(btn);
    });
}

/**
 * Render lærings-bokse for en slutscene
 */
function renderEnding(scene) {
    scene.learnings.forEach(learningText => {
        const div = createButton(learningText, 'btn btn--secondary ending--' + scene.ending);
        choicesEl.appendChild(div);
    });

    // Vis "Prøv igen" knap
    restartBtn.classList.remove('hidden');
}

/**
 * Hjælpefunktion: opret en knap med tekst og class
 */
function createButton(text, className) {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.className = className;
    return btn;
}

/**
 * Håndter brugerens valg
 */
function handleChoice(nextScene) {
    if (scenes[nextScene]) {
        showScene(nextScene);
    } else {
        console.error('Scene findes ikke:', nextScene);
    }
}

/**
 * Genstart scenariet
 */
function restartScenario() {
    showScene('start');
}

// Event listener til genstart-knap
restartBtn.addEventListener('click', restartScenario);

// Start scenariet når siden er loaded
showScene('start');