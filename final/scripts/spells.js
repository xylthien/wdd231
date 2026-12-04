const spellContainer = document.querySelector("#spell-container");
const spellDetailsDialog = document.querySelector("#spell-details-dialog");
const dialogSpellName = document.querySelector("#dialog-spell-name");
const dialogSpellContent = document.querySelector("#dialog-spell-content");
const closeDialog = document.querySelector("#close-dialog");
const dialogSpellLevel = document.querySelector("#dialog-spell-level");
const spellSearchForm = document.querySelector("#spell-search-form");
const spellSearchInput = document.querySelector("#spell-search-input");
const spellLevelFilters = document.querySelectorAll('input[name="spell-level"]');
const spellResultCount = document.querySelector("#spell-result-count");

let favoriteSpells = JSON.parse(localStorage.getItem("favoriteSpells")) || [];

spellLevelFilters.forEach(radio => {
    radio.addEventListener("change", filterSpells);
});

spellSearchInput.addEventListener("input", filterSpells);

spellSearchForm.addEventListener("submit", event => {
    event.preventDefault();
});

let spellList = [];

async function getSpells() {
    try {
        const response = await fetch("https://www.dnd5eapi.co/api/2024/spells");

        if (!response.ok) {
            throw new Error("Failed to fetch spells.");
        }
        const data = await response.json();
        const spells = data.results;

        const spellsToLoad = spells.slice(0, 50);
        
        const spellPromises = spellsToLoad.map(spell =>
            getSpellDetails(spell.url));
        const spellDetailList = await Promise.all(spellPromises);

        console.log(spellDetailList);
        spellList = spellDetailList;
        filterSpells();

    } catch (error) {
        console.error("Error fetching spells: ", error);
    }
}

async function getSpellDetails(spellUrl) {
        const url = `https://www.dnd5eapi.co${spellUrl}`;
        const spellResponse = await fetch(url);

        if (!spellResponse.ok) {
            throw new Error("Failed to fetch spell details.");
        }
        const spellDetails = await spellResponse.json();

        return spellDetails;
}

function filterSpells() {
    const searchTerm = spellSearchInput.value.toLowerCase();
    const selectedLevel = document.querySelector('input[name="spell-level"]:checked').value;
    const filteredSpells = spellList.filter(spell => {
        const matchesSearch = spell.name.toLowerCase().includes(searchTerm);
        const matchesLevel = spell.level === Number(selectedLevel) || selectedLevel === "all";

        return matchesLevel && matchesSearch;
    });
    const resultWord  = filteredSpells.length === 1 ? "spell" : "spells";
    spellResultCount.textContent = `${filteredSpells.length} ${resultWord} found`;
    displaySpells(filteredSpells);
}

function displaySpells(spells) {
    spellContainer.innerHTML = "";
    spells.forEach(spell => {
        const spellCard = document.createElement("article");
        spellCard.classList.add("spell-card");
        spellCard.addEventListener("click", () => {
            dialogSpellName.textContent = spell.name;

            const spellLevel = spell.level;
            const school = spell.school.name;
            if (spell.level === 0) {
                dialogSpellLevel.textContent = `${school} Cantrip`;
            } else {
                dialogSpellLevel.textContent = `Level ${spellLevel} ${school}`;
            }
            const classNames = spell.classes.map(spellClass => spellClass.name);
            dialogSpellLevel.append(` (${classNames.join(", ")})`);

            dialogSpellContent.innerHTML = "";

            const castingTime = document.createElement("p");
            castingTime.textContent = `Casting Time: ${spell.casting_time}`;
            if (spell.ritual) {
                const ritual = document.createElement("span");
                ritual.classList.add("someClass");
                ritual.textContent = " r";
                castingTime.append(ritual);
            }

            const range = document.createElement("p");
            range.textContent = `Range: ${spell.range}`;

            const components = document.createElement("p");
            components.textContent = `Components: ${spell.components.join(", ")}`;
            if (spell.material) {
                components.append(` - ${spell.material}`);
            }

            const duration = document.createElement("p");
            duration.textContent = `Duration: ${spell.duration}`;
            if (spell.concentration) {
                const concentration = document.createElement("span");
                concentration.classList.add("someClass");
                concentration.textContent = " c";
                duration.append(concentration);
            }

            let higherLevel
            if (spell.higher_level) {
                higherLevel = document.createElement("p");
                higherLevel.innerHTML = `<span class="higher-level">Using a Higher-Level Spell Slot.</span> ${spell.higher_level}`;
            }

            const description = document.createElement("p");
            description.textContent = spell.description;


            dialogSpellContent.append(castingTime, range, duration, components);
            dialogSpellContent.append(description);
            if (higherLevel) {
                dialogSpellContent.append(higherLevel);
            }
            spellDetailsDialog.showModal();
        });

        const spellName = document.createElement("h3");
        spellName.textContent = spell.name;

        const favoriteButton = document.createElement("button");
        const isFavorite = favoriteSpells.some(favorite => favorite.index === spell.index);
        favoriteButton.textContent = isFavorite ? "★" : "☆";
        favoriteButton.setAttribute("aria-label", `${isFavorite ? "Remove" : "Add"} ${spell.name} ${isFavorite ? "from" : "to"} favorites`);
        favoriteButton.addEventListener("click", event => {
            event.stopPropagation();
            const isFavorite = favoriteSpells.some(favorite => favorite.index === spell.index);
            if (isFavorite) {
                favoriteSpells = favoriteSpells.filter(favorite => favorite.index !== spell.index);
                favoriteButton.textContent = "☆";
            } else {
                favoriteSpells.push(spell);
                favoriteButton.textContent = "★";
            }

            favoriteButton.setAttribute("aria-label", `${favoriteSpells.some(favorite => favorite.index === spell.index) ? "Remove" : "Add"} ${spell.name} ${favoriteSpells.some(favorite => favorite.index === spell.index) ? "from": "to"} favorites`);

            localStorage.setItem("favoriteSpells", JSON.stringify(favoriteSpells));
        });

        let spellLevel;
        if (spell.level === 0) {
            spellLevel = "Cantrip";
        } else {
            spellLevel = `Level ${spell.level}`;
        }
        const levelParagraph = document.createElement("p");
        levelParagraph.textContent = spellLevel;

        const schoolName = document.createElement("p");
        schoolName.textContent = `School: ${spell.school.name}`;

        const castingTime = document.createElement("p");
        castingTime.textContent = `Casting Time: ${spell.casting_time}`;

        const range = document.createElement("p");
        range.textContent = `Range: ${spell.range}`

        spellCard.append(spellName, favoriteButton, levelParagraph, schoolName, castingTime, range);
        spellContainer.append(spellCard);
    });
}

closeDialog.addEventListener("click", () =>{
    spellDetailsDialog.close();
});

getSpells();