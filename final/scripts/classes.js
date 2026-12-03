const classContainer = document.querySelector("#class-container");

async function getClasses() {
    try {
        const response = await fetch("https://www.dnd5eapi.co/api/2024/classes");

        if (!response.ok) {
            throw new Error("Failed to fetch classes.");
        }
        const data = await response.json();
        const classes = data.results;
        displayClasses(classes);
    } catch (error) {
        console.error("Error fetching classes: ", error);
    }
}

function displayClasses(classes) {
    classes.forEach(classItem => {
        const card = document.createElement("button");
        card.classList.add("class-card");
        card.type = "button";
        card.dataset.class = classItem.index;

        card.addEventListener("click", () => {
            console.log(card.dataset.class);
        });

        const name = document.createElement("h3");
        name.textContent = classItem.name;

        card.append(name);
        classContainer.append(card);
    });
}

async function getClassDetails(classIndex) {
    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2024/classes/${classIndex}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${classIndex} API`);
        }
        const data = await response.json();
        displayClassDetails(data);
    } catch (error) {
        console.error("Error fetching class: ", error);
    }
}

function displayClassDetails(classData) {

}

getClasses();