const favoritesContainer = document.querySelector("#favorites-container");
let favoriteSpells = JSON.parse(localStorage.getItem("favoriteSpells")) || [];

console.log(favoriteSpells);

if (favoriteSpells.length === 0) {
    favoritesContainer.textContent = "You haven't saved any spells yet. Visit the Spells page to add some to your favorites!";
    favoritesContainer.classList.add("empty-favorites");
} else {
    favoriteSpells.forEach(spell => {
        const card = document.createElement("article");
        card.classList.add("favorite-card");

        const spellName = document.createElement("h3");
        spellName.textContent = spell.name;

        const level = document.createElement("p");
        const school = spell.school.name;
        if (spell.level === 0) {
            level.textContent = `${school} Cantrip`
        } else {
            level.textContent = `Level ${spell.level} ${school}`;
        }

        const castingTime = document.createElement("p");
        castingTime.textContent = `Casting Time: ${spell.casting_time}`;

        const range = document.createElement("p");
        range.textContent = `Range: ${spell.range}`

        const removeFavorites = document.createElement("button");
        removeFavorites.classList.add("remove-button");
        removeFavorites.textContent = "Remove Favorite";
        removeFavorites.addEventListener("click", () => {
            const toRemove = favoriteSpells.filter(favorite => {
                return favorite.index !== spell.index;
            })

            favoriteSpells = toRemove;
            localStorage.setItem("favoriteSpells", JSON.stringify(favoriteSpells));
            card.remove()
            if (favoriteSpells.length === 0) {
                favoritesContainer.textContent = "You haven't saved any spells yet. Visit the Spells page to add some to your favorites!";
                favoritesContainer.classList.add("empty-favorites");
            }
        })

        card.append(spellName, level, castingTime, range)
        card.append(removeFavorites);
        favoritesContainer.append(card);

        
    })
}