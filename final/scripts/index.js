const classSelect = document.querySelector("#character-class");
const featuredContainer = document.querySelector("#featured-container");
let favoriteSpells = JSON.parse(localStorage.getItem("favoriteSpells")) || [];

const classNames = [
    "Barbarian",
    "Bard",
    "Cleric",
    "Druid",
    "Fighter",
    "Monk",
    "Paladin",
    "Ranger",
    "Rogue",
    "Sorcerer",
    "Warlock",
    "Wizard"
];

classNames.forEach(selection => {
    const option = document.createElement("option");
    option.value = selection;
    option.textContent = selection
    classSelect.append(option);
});

function displayFeaturedContent() {
    if (favoriteSpells.length > 0) {
        const shuffledSpells = [...favoriteSpells].sort(() => Math.random() - 0.5);
        const featuredSpells = shuffledSpells.slice(0, 3);
        featuredSpells.forEach(spell => {
            createFeaturedCard(spell);
        })
    } else {
        fallbackContent.forEach(item => {
            createFallbackCard(item);
        })
    }
}

const fallbackContent = [
    {
        name: "Fireball",
        type: "spell",
        description: "A classic area-of-effect evocation spell.",
        link: "spells.html"
    },
    {
        name: "Cleric",
        type: "class",
        description: "A divine spellcaster who draws power from their faith or a divine source.",
        link: "classes.html"
    },
    {
        name: "Magic Missile",
        type: "spell",
        description: "Launches darts of magical force that strike their targets unerringly.",
        link: "spells.html"
    },
    {
        name: "Barbarian",
        type: "class",
        description: "Channels primeval fury to endure punishment and unleash devastation on those who dare stand in their way.",
        link: "classes.html"
    }
]

function createFallbackCard(item) {
    const card = document.createElement("article");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.description;

    const link = document.createElement("a");
    link.textContent = `Explore ${item.type === "class" ? "Classes" : "Spells"}`;
    link.href = item.link;

    card.append(heading, description, link);
    featuredContainer.append(card);
}

function createFeaturedCard(spell) {
    const card = document.createElement("article");
    card.classList.add("featured-card");

    const heading = document.createElement("h3");
    heading.textContent = spell.name;

    const level = document.createElement("p");
    const schoolName = spell.school.name
    if (spell.level === 0) {
        level.textContent = `${schoolName} Cantrip`;
    } else {
        level.textContent = `Level ${spell.level} ${schoolName}`;
    }

    const link = document.createElement("a");
    link.href = "spells.html"
    link.textContent = "Explore Spells"

    card.append(heading, level, link);
    featuredContainer.append(card);
}

displayFeaturedContent();