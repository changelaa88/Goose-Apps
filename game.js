// ===== Story Data =====
const storyData = {
    // === STARTING POINT ===
    start: {
        image: "🏔️🌨️",
        text: `You are a traveler caught in a fierce winter blizzard high in the Frostpeak Mountains. The wind howls around you, and visibility is nearly zero. Through the swirling snow, you spot two possible shelters: a faint glow of lights from what appears to be an old cabin to the west, and the dark entrance of a cave to the east.

Your supplies are running low, and you must choose quickly before the cold overtakes you.`,
        choices: [
            { text: "🏚️ Head toward the cabin with the mysterious lights", next: "cabin_approach" },
            { text: "🦇 Seek shelter in the dark cave", next: "cave_entrance" }
        ]
    },

    // ========================================
    // PATH 1: THE CABIN (Western Path)
    // ========================================
    cabin_approach: {
        image: "🏚️💡",
        text: `You trudge through the deep snow toward the cabin. As you get closer, you see it's an old wooden structure with warm light flickering through frost-covered windows. Smoke rises from a crooked chimney.

You reach the door and knock. After a moment, it creaks open to reveal an elderly woman with silver hair and kind eyes. "Come in, come in, child! You'll freeze out there!" she says warmly.

Inside, the cabin is cozy but filled with strange objects—crystal balls, dried herbs, and ancient books.`,
        choices: [
            { text: "🍵 Accept her offer of hot tea and rest by the fire", next: "cabin_tea" },
            { text: "📚 Ask about the mysterious objects in her cabin", next: "cabin_mystery" }
        ]
    },

    cabin_tea: {
        image: "☕🔥",
        text: `You gratefully accept the steaming cup of herbal tea. It tastes of honey and something floral you can't quite identify. Warmth spreads through your body as you sit by the crackling fire.

"You're lucky you found me," the old woman says, settling into a rocking chair. "This blizzard isn't natural—it's the work of the Frost Wraith who haunts these mountains. Many travelers have been lost to its cold embrace."

She looks at you intently. "I can give you a charm of protection, or I can teach you the ancient words to banish the Wraith forever. But the second path is dangerous..."`,
        choices: [
            { text: "🛡️ Accept the protective charm and wait out the storm safely", next: "ending_safe" },
            { text: "✨ Learn the ancient words to banish the Frost Wraith", next: "cabin_ritual" }
        ]
    },

    cabin_mystery: {
        image: "🔮📖",
        text: `"Ah, you have a curious spirit," the woman chuckles. "I am Elara, the last of the Winter Witches. For centuries, my kind has protected these mountains from dark forces."

She gestures to a glowing crystal on her shelf. "This is a Heartfrost Crystal—it contains the essence of winter itself. The Frost Wraith that plagues these mountains seeks to steal it and plunge the world into eternal winter."

Her expression grows serious. "I am old, and my time is ending. I need someone to either destroy the crystal to end the threat forever, or become its new guardian."`,
        choices: [
            { text: "💎 Agree to become the new Guardian of the Heartfrost Crystal", next: "ending_guardian" },
            { text: "🔨 Destroy the crystal to end the threat once and for all", next: "cabin_destroy" }
        ]
    },

    cabin_ritual: {
        image: "⚡🌙",
        text: `Elara teaches you the ancient incantation. The words feel strange on your tongue, like speaking frozen starlight. She hands you a staff carved from ice that never melts.

"Go to the peak of Mount Frostbite before dawn. There, speak the words, and the Wraith will be drawn to you. You must not falter, or you will become one with the eternal cold."

You venture out into the storm, the magical staff lighting your way. At the peak, a terrifying figure of living ice materializes before you—the Frost Wraith, with eyes like frozen stars.`,
        choices: [
            { text: "📣 Speak the banishing words with courage", next: "ending_hero" },
            { text: "🏃 Your courage fails—try to flee back to the cabin", next: "ending_frozen" }
        ]
    },

    cabin_destroy: {
        image: "💥❄️",
        text: `You pick up a heavy iron poker from the fireplace. Elara nods solemnly. "It must be done. Strike true."

You bring the poker down on the crystal. It shatters with a sound like a thousand icicles breaking. A wave of cold energy rushes outward, then dissipates. Outside, you hear the blizzard suddenly stop.

Elara smiles weakly as she begins to fade. "The crystal was bound to my life force. But you have freed these mountains from the eternal threat. Thank you, brave traveler..."`,
        choices: [
            { text: "Continue...", next: "ending_sacrifice" }
        ]
    },

    // ========================================
    // PATH 2: THE CAVE (Eastern Path)
    // ========================================
    cave_entrance: {
        image: "🦇🕳️",
        text: `You make your way to the cave entrance. The darkness inside is absolute, but at least you're sheltered from the biting wind. As your eyes adjust, you notice the walls have a faint blue luminescence—some kind of glowing ice crystals.

Deeper in the cave, you hear two distinct sounds: the gentle trickle of water from one passage, and what sounds like... singing? A haunting melody echoes from another direction.`,
        choices: [
            { text: "💧 Follow the sound of water—you're desperately thirsty", next: "cave_water" },
            { text: "🎵 Investigate the mysterious singing", next: "cave_singing" }
        ]
    },

    cave_water: {
        image: "💧✨",
        text: `You follow the sound of trickling water through a narrow passage. The glowing crystals become more numerous, illuminating an underground spring. The water is crystal clear and looks incredibly pure.

As you kneel to drink, you notice something glinting at the bottom of the pool—a golden key attached to a chain. You also spot strange runes carved into the rocks around the spring.`,
        choices: [
            { text: "🔑 Reach into the icy water to retrieve the golden key", next: "cave_key" },
            { text: "🔍 Study the runes first—they might be a warning", next: "cave_runes" }
        ]
    },

    cave_singing: {
        image: "🎵👻",
        text: `The singing grows louder as you venture deeper. You emerge into a vast cavern filled with ice formations that look like frozen figures—people caught mid-stride, their faces peaceful.

In the center, a beautiful figure made entirely of ice sings a mesmerizing melody. It's a Snow Spirit, and it turns to look at you with eyes like sapphires.

"Another lost soul," it says, its voice like wind chimes. "I offer you a choice: join my eternal chorus and know peace forever, or answer my riddle for safe passage through the mountain."`,
        choices: [
            { text: "🧩 Accept the riddle challenge", next: "cave_riddle" },
            { text: "😴 The peace sounds tempting after your long journey...", next: "ending_eternal_sleep" }
        ]
    },

    cave_key: {
        image: "🔑🚪",
        text: `You plunge your hand into the freezing water and grasp the key. Instantly, the cave rumbles, and a hidden door appears in the rock wall, previously invisible.

The key fits perfectly. The door swings open to reveal a treasure chamber filled with ancient artifacts, gold coins, and precious gems—the lost treasury of the Mountain Kings!

But you also see another exit at the far end, leading to daylight and safety.`,
        choices: [
            { text: "💰 Fill your pockets with treasure before leaving", next: "ending_greedy" },
            { text: "🚪 Take only the key as a memento and head for the exit", next: "ending_humble" }
        ]
    },

    cave_runes: {
        image: "📜⚠️",
        text: `You study the runes carefully. Though ancient, you recognize some symbols from old stories. They tell of a guardian spirit that protects this spring—and a warning that those who take without giving will face consequences.

You notice a small offering bowl nearby, covered in frost. Perhaps you should leave something before taking from the spring.`,
        choices: [
            { text: "🎁 Leave your last piece of bread as an offering, then drink", next: "ending_blessed" },
            { text: "🔑 Ignore the warning and grab the key anyway", next: "ending_cursed" }
        ]
    },

    cave_riddle: {
        image: "❓🤔",
        text: `The Snow Spirit smiles. "Very well. Answer this:

'I am born in winter's heart, yet I bring warmth to all.
I dance without legs, I consume without hunger.
The more you feed me, the more I grow,
But give me water, and I shall fall.'

What am I?"`,
        choices: [
            { text: "🔥 Answer: Fire", next: "ending_riddle_win" },
            { text: "❄️ Answer: Ice", next: "ending_riddle_lose" },
            { text: "☀️ Answer: The Sun", next: "ending_riddle_lose" }
        ]
    },

    // ========================================
    // ENDINGS
    // ========================================
    ending_safe: {
        image: "🏠🌅",
        text: `<div class="ending ending-neutral">
            <h2 class="ending-title">🛡️ The Safe Haven</h2>
            <p>You accept the charm—a small crystal pendant that glows with inner warmth. You spend three peaceful days in Elara's cabin, sharing stories and learning her wisdom.</p>
            <p>When the blizzard finally passes, you continue your journey, forever changed by the encounter. The charm protects you from the cold for the rest of your days, and you often think of the kind witch in the mountains.</p>
            <p><em>A peaceful ending, though the Frost Wraith still haunts the mountains...</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_guardian: {
        image: "💎👑",
        text: `<div class="ending ending-good">
            <h2 class="ending-title">💎 The New Guardian</h2>
            <p>You accept the responsibility. Elara performs an ancient ritual, transferring the bond of the Heartfrost Crystal to you. Power flows through your veins—the power of winter itself.</p>
            <p>Years pass. You become a legend—the Guardian of the Frostpeak Mountains. Travelers speak of a mysterious figure who guides lost souls to safety and keeps the Frost Wraith at bay.</p>
            <p><em>You found a new purpose and became a protector of the innocent.</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_hero: {
        image: "⚔️🌟",
        text: `<div class="ending ending-good">
            <h2 class="ending-title">⚔️ The Hero of Frostpeak</h2>
            <p>You stand firm and speak the ancient words. Your voice rings out across the mountain peak, and the Frost Wraith shrieks in fury. Light erupts from the staff, and the creature dissolves into harmless snowflakes.</p>
            <p>The eternal blizzard ends. Spring comes to the mountains for the first time in centuries. Villages below celebrate, and songs are sung of the brave traveler who freed them from the Wraith's curse.</p>
            <p><em>You became a legend, and the mountains know peace at last.</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_frozen: {
        image: "🥶💀",
        text: `<div class="ending ending-bad">
            <h2 class="ending-title">🥶 Frozen in Fear</h2>
            <p>Your courage fails at the crucial moment. You turn to flee, but the Frost Wraith is faster. Its icy touch reaches your heart, and cold spreads through your body.</p>
            <p>They say on quiet winter nights, travelers sometimes see a frozen figure on the peak of Mount Frostbite—a warning to those who would challenge forces beyond their courage.</p>
            <p><em>Fear proved to be your undoing...</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_sacrifice: {
        image: "🕯️💫",
        text: `<div class="ending ending-good">
            <h2 class="ending-title">🕯️ The Noble Sacrifice</h2>
            <p>Elara fades away with a peaceful smile, her duty finally complete. The cabin begins to crumble around you, but you escape safely into a calm, starlit night.</p>
            <p>The blizzard is gone forever. You carry Elara's memory with you, telling her story to all who will listen. Her sacrifice—and yours in making the hard choice—saved countless future travelers.</p>
            <p><em>Sometimes the hardest choices lead to the greatest good.</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_eternal_sleep: {
        image: "😴❄️",
        text: `<div class="ending ending-neutral">
            <h2 class="ending-title">😴 Eternal Peace</h2>
            <p>The Snow Spirit's song washes over you, and all your worries melt away. You feel yourself becoming lighter, colder, more peaceful than you've ever been.</p>
            <p>You join the frozen chorus, your form becoming one with the ice. In this eternal dream, you know no hunger, no fear, no pain—only the endless, beautiful song.</p>
            <p><em>Perhaps this is not an ending, but a different kind of beginning...</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_greedy: {
        image: "💰😱",
        text: `<div class="ending ending-bad">
            <h2 class="ending-title">💰 The Price of Greed</h2>
            <p>You stuff your pockets with gold and gems, laughing at your fortune. But as you approach the exit, the cave begins to shake. The treasure was cursed—meant to trap the greedy.</p>
            <p>The exit seals shut. You're trapped in the treasury forever, surrounded by wealth you can never spend. The Mountain Kings' curse claims another victim.</p>
            <p><em>Greed proved to be your downfall...</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_humble: {
        image: "🌄🔑",
        text: `<div class="ending ending-good">
            <h2 class="ending-title">🔑 The Humble Heart</h2>
            <p>You pocket only the golden key and walk toward the exit. As you pass through, you hear a voice echo: "Wisdom and humility—rare treasures indeed. Go with our blessing."</p>
            <p>You emerge on the other side of the mountain, the blizzard behind you. The key later opens a door to a new life—opportunities you never imagined. Your humble choice was rewarded a thousandfold.</p>
            <p><em>True wealth lies not in gold, but in wisdom.</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_blessed: {
        image: "✨🙏",
        text: `<div class="ending ending-good">
            <h2 class="ending-title">✨ The Guardian's Blessing</h2>
            <p>You leave your last bread in the offering bowl. The water glows, and a gentle spirit rises from the spring. "Your kindness honors the old ways," it says.</p>
            <p>The spirit grants you safe passage through the mountain and a blessing of good fortune. For the rest of your days, you never know true cold or hunger, and luck seems to follow your every step.</p>
            <p><em>Kindness and respect for ancient ways brought you great reward.</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_cursed: {
        image: "👻😰",
        text: `<div class="ending ending-bad">
            <h2 class="ending-title">👻 The Guardian's Wrath</h2>
            <p>You ignore the warning and plunge your hand into the water. The moment you touch the key, the spring freezes solid around your arm. A furious spirit materializes.</p>
            <p>"You were warned!" it howls. The curse takes hold—you escape the cave, but winter follows you forever. No fire can warm you, no shelter can protect you from the eternal chill in your bones.</p>
            <p><em>Ignoring ancient warnings came at a terrible price...</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_riddle_win: {
        image: "🎉🔥",
        text: `<div class="ending ending-good">
            <h2 class="ending-title">🎉 The Riddle Master</h2>
            <p>"Fire!" you declare confidently. The Snow Spirit laughs—a sound like silver bells. "Correct! You have a clever mind, traveler."</p>
            <p>True to its word, the spirit guides you through a secret passage that leads directly to a warm village on the other side of the mountain. The villagers welcome you as a hero who outsmarted the legendary Snow Spirit.</p>
            <p><em>Wit and wisdom proved mightier than the cold!</em></p>
        </div>`,
        choices: [],
        ending: true
    },

    ending_riddle_lose: {
        image: "❌😢",
        text: `<div class="ending ending-bad">
            <h2 class="ending-title">❌ Wrong Answer</h2>
            <p>The Snow Spirit shakes its head sadly. "Incorrect. The answer was fire—born in winter's heart to bring warmth, dancing without legs, consuming without hunger."</p>
            <p>The spirit's song begins again, and you feel yourself growing drowsy. You join the frozen chorus, another ice statue in the eternal gallery. Perhaps someday, another traveler will answer correctly...</p>
            <p><em>The riddle proved too difficult...</em></p>
        </div>`,
        choices: [],
        ending: true
    }
};

// ===== Game State =====
let currentScene = 'start';
let pathHistory = [];

// ===== DOM Elements =====
const storyImage = document.getElementById('story-image');
const storyText = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices');
const pathIndicator = document.getElementById('path-indicator');

// ===== Game Functions =====
function displayScene(sceneId) {
    const scene = storyData[sceneId];
    if (!scene) {
        console.error(`Scene not found: ${sceneId}`);
        return;
    }

    currentScene = sceneId;
    pathHistory.push(sceneId);

    // Update image
    storyImage.innerHTML = scene.image;
    storyImage.style.animation = 'none';
    storyImage.offsetHeight; // Trigger reflow
    storyImage.style.animation = 'fadeIn 0.5s ease forwards';

    // Update text
    storyText.innerHTML = scene.text;
    storyText.style.animation = 'none';
    storyText.offsetHeight; // Trigger reflow
    storyText.style.animation = 'fadeIn 0.5s ease forwards';

    // Update choices
    choicesContainer.innerHTML = '';
    scene.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.className = 'choice-btn';
        button.innerHTML = choice.text;
        button.onclick = () => displayScene(choice.next);
        button.style.animation = 'none';
        button.offsetHeight; // Trigger reflow
        button.style.animation = `fadeIn 0.5s ease forwards`;
        button.style.animationDelay = `${0.1 * (index + 1)}s`;
        button.style.opacity = '0';
        choicesContainer.appendChild(button);
    });

    // Update path indicator
    updatePathIndicator();

    // Scroll to top of story
    document.querySelector('.story-panel').scrollIntoView({ behavior: 'smooth' });
}

function updatePathIndicator() {
    const pathNames = {
        'start': '🏔️ Beginning',
        'cabin_approach': '🏚️ Cabin Path',
        'cabin_tea': '☕ Tea Time',
        'cabin_mystery': '🔮 Mystery',
        'cabin_ritual': '✨ Ritual',
        'cabin_destroy': '💥 Destruction',
        'cave_entrance': '🦇 Cave Path',
        'cave_water': '💧 Spring',
        'cave_singing': '🎵 Spirit',
        'cave_key': '🔑 Treasury',
        'cave_runes': '📜 Runes',
        'cave_riddle': '❓ Riddle'
    };

    const currentPath = pathNames[currentScene] || '🏁 Ending';
    pathIndicator.textContent = `${currentPath} (${pathHistory.length} steps)`;
}

function restartGame() {
    pathHistory = [];
    displayScene('start');
}

// ===== Initialize Game =====
document.addEventListener('DOMContentLoaded', () => {
    displayScene('start');
});
