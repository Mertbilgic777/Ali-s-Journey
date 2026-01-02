const storyData = {
    "start": {
        id: "start",
        title: "Ali's Journey",
        image: "images/cover_art.png",
        text: [
            "A story of migration, hope, and belonging.",
            "Make choices that will shape Ali's future."
        ],
        choices: [
            { text: "Begin Journey", target: "scene1" }
        ]
    },
    "scene1": {
        id: "scene1",
        title: "The Train Arrives",
        image: "images/scene1_train_station.png",
        text: [
            "The train slows down.",
            "Steam rises into the grey air.",
            "Ali stands between his mother and father.",
            "He does not understand the words around him.",
            "German sounds sharp, fast, unfamiliar.",
            "This is not home. This is where everything begins."
        ],
        choices: [
            { text: "Stay close to your parents", target: "scene2_a" },
            { text: "Step aside and observe", target: "scene2_b" }
        ]
    },
    "scene2_a": {
        id: "scene2_a",
        title: "A Familiar Scent",
        image: "images/scene2_a_familiar.png",
        text: [
            "Your mother’s coat smells familiar.",
            "She squeezes your hand.",
            "You feel safer, but smaller.",
            "The world stays far away."
        ],
        choices: [
            { text: "Continue", target: "scene2" }
        ]
    },
    "scene2_b": {
        id: "scene2_b",
        title: "Silent Observer",
        image: "images/scene2_b_observer.png", // New specific image
        text: [
            "You watch faces, shoes, voices.",
            "No one notices you.",
            "You learn without being seen."
        ],
        choices: [
            { text: "Continue", target: "scene2" }
        ]
    },
    "scene2": {
        id: "scene2",
        title: "Searching for the Address",
        image: "images/scene2_city_walk.png",
        text: [
            "Streets stretch endlessly.",
            "Buildings look the same.",
            "Your father holds a paper with an address.",
            "Your mother looks tired.",
            "People pass by quickly. No one stops."
        ],
        choices: [
            { text: "Let father speak", target: "scene3_a" },
            { text: "Help using gestures", target: "scene3_b" }
        ]
    },
    "scene3_a": {
        id: "scene3_a",
        title: "The Adult World",
        image: "images/scene3_a_adult_world.png", // New specific image
        text: [
            "Your father speaks.",
            "You wait.",
            "Adults decide everything."
        ],
        choices: [
            { text: "Go to new home", target: "scene3" }
        ]
    },
    "scene3_b": {
        id: "scene3_b",
        title: "Small Connection",
        image: "images/scene3_b_connection.png",
        text: [
            "You point. You nod.",
            "You try to explain without words.",
            "Someone understands. Just a little."
        ],
        choices: [
            { text: "Go to new home", target: "scene3" }
        ]
    },
    "scene3": {
        id: "scene3",
        title: "Inside the House",
        image: "images/scene3_empty_room.png",
        text: [
            "The apartment is cold. The walls are empty.",
            "Your mother starts patiently unpacking.",
            "Outside, children’s voices echo in the street.",
            "You hold your ball in your hands."
        ],
        choices: [
            { text: "Stay inside", target: "scene4_a" },
            { text: "Go outside", target: "scene4_b" }
        ]
    },
    "scene4_a": {
        id: "scene4_a",
        title: "Safe but Alone",
        image: "images/scene4_a_alone.png",
        text: [
            "Silence fills the room.",
            "You feel safe, but alone."
        ],
        choices: [
            { text: "Later...", target: "scene4" }
        ]
    },
    "scene4_b": {
        id: "scene4_b",
        title: "Stepping Out",
        image: "images/scene4_b_stepping_out.png",
        text: [
            "The street is loud.",
            "Your heart beats fast.",
            "You step outside."
        ],
        choices: [
            { text: "Continue", target: "scene4" }
        ]
    },
    "scene4": {
        id: "scene4",
        title: "The Ball",
        image: "images/scene4_playing.png",
        text: [
            "You bounce the ball. Once. Twice.",
            "German children approach. They smile.",
            "One of them points at the ball."
        ],
        choices: [
            { text: "Accept invitation to play", target: "scene5_a" },
            { text: "Keep playing alone", target: "scene5_b" }
        ]
    },
    "scene5_a": {
        id: "scene5_a",
        title: "The Game",
        image: "images/scene5_a_game.png",
        text: [
            "They kick the ball back to you.",
            "Laughter fills the air.",
            "You do not understand the words,",
            "but you understand the game."
        ],
        choices: [
            { text: "Continue", target: "scene5" }
        ]
    },
    "scene5_b": {
        id: "scene5_b",
        title: "Solitude",
        image: "images/scene5_b_solitude.png",
        text: [
            "The ball rolls back to you.",
            "The children leave.",
            "The street feels bigger now."
        ],
        choices: [
            { text: "Continue", target: "scene5" }
        ]
    },
    "scene5": {
        id: "scene5",
        title: "Learning Words",
        image: "images/scene5_making_friends.png",
        text: [
            "One boy points at the ball.",
            "“Ball,” he says.",
            "Another points at you. “Ali.”"
        ],
        choices: [
            { text: "Repeat the words", target: "scene6_a" },
            { text: "Stay silent", target: "scene6_b" }
        ]
    },
    "scene6_a": {
        id: "scene6_a",
        title: "First Words",
        image: "images/scene6_a_words.png",
        text: [
            "Your pronunciation is wrong. They laugh.",
            "But they repeat the word again.",
            "Slowly, you try again."
        ],
        choices: [
            { text: "School begins", target: "scene6" }
        ]
    },
    "scene6_b": {
        id: "scene6_b",
        title: "Silence",
        image: "images/scene6_b_silence.png",
        text: [
            "You smile politely.",
            "The moment passes.",
            "The words stay with them, not with you."
        ],
        choices: [
            { text: "School begins", target: "scene6" }
        ]
    },
    "scene6": {
        id: "scene6",
        title: "School Life",
        image: "images/scene6_school.png",
        text: [
            "School begins. Desks are lined in rows.",
            "Voices are louder now.",
            "You recognize some faces."
        ],
        choices: [
            { text: "Accept friendship", target: "ending_a" },
            { text: "Stay alone", target: "ending_b" }
        ]
    },
    "ending_a": {
        id: "ending_a",
        title: "Successful Integration",
        image: "images/ending_a_success.png",
        text: [
            "Days become easier. Words connect.",
            "Fear slowly loosens its grip.",
            "Years pass. Ali learns the language.",
            "One day, he stands behind a desk. A flag behind him.",
            "Ali becomes a German consul.",
            "He remembers the boy with the ball.",
            "And the first word he ever learned."
        ],
        choices: [
            { text: "Replay Story", target: "scene1" }
        ]
    },
    "ending_b": {
        id: "ending_b",
        title: "Failed Integration",
        image: "images/ending_b_lonely.png",
        text: [
            "Silence returns. You sit alone.",
            "Learning becomes heavier.",
            "Years pass. Words never fully come.",
            "Work is unstable. Life is narrow.",
            "Ali survives, but never belongs."
        ],
        choices: [
            { text: "Replay Story", target: "scene1" }
        ]
    }
};

const app = document.querySelector('#app');
const contentLayer = document.querySelector('#content-layer');
const backgroundLayer = document.querySelector('#background-layer');

function renderScene(sceneId) {
    const scene = storyData[sceneId];
    if (!scene) return;

    // Remove old card if exists
    const currentCard = document.querySelector('.story-card');
    if (currentCard) {
        currentCard.style.opacity = '0';
        currentCard.style.transform = 'translateY(20px)';
        setTimeout(() => {
            updateDOM(scene);
        }, 300);
    } else {
        updateDOM(scene);
    }
}

function updateDOM(scene) {
    // 1. Update Background (Use value from data or fallback)
    // We can use the image as the blurred background too for effect
    if (scene.image) {
        backgroundLayer.style.backgroundImage = `url('${scene.image}')`;
    }

    // 2. Build Content
    let pTags = scene.text.map(line => `<p>${line}</p>`).join('');

    let buttons = scene.choices.map(choice =>
        `<button class="btn-choice" onclick="handleChoice('${choice.target}')">${choice.text}</button>`
    ).join('');

    // Layout: Left = Text/Choices, Right = Image
    const html = `
        <div class="story-card">
            <div class="story-content-col">
                <h2>${scene.title}</h2>
                <div class="story-text">
                    ${pTags}
                </div>
                <div class="choices-container">
                    ${buttons}
                </div>
            </div>
            <div class="story-image-col">
                <img src="${scene.image || 'https://via.placeholder.com/500x375?text=Image+Missing'}" alt="${scene.title}" class="scene-image" onerror="this.src='https://via.placeholder.com/500x375?text=Put+Image+Here'">
            </div>
        </div>
    `;

    contentLayer.innerHTML = html;
}

function handleChoice(targetId) {
    renderScene(targetId);
}

// Start
document.addEventListener('DOMContentLoaded', () => {
    renderScene('start');
});
