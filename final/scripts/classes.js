const classContainer = document.querySelector("#class-container");
const basicsContainer = document.querySelector("#class-basics-container");
const classDetails = document.querySelector(".class-details");
const startingEquipmentContainer = document.querySelector("#starting-equipment-container");
const subclassContainer = document.querySelector("#subclass-container");
const progressionContainer = document.querySelector("#progression-container");

let currentClassLevels = [];
let selectedSubclass = null;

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
            getClassDetails(card.dataset.class);
        });

        const name = document.createElement("span");
        name.textContent = classItem.name;

        card.append(name);
        classContainer.append(card);
    });
}

async function getClassDetails(classIndex) {
    try {
        const response = await fetch(`https://www.dnd5eapi.co/api/2024/classes/${classIndex}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${classIndex} class API`);
        }
        const data = await response.json();
        displayClassDetails(data);
        console.log(data)
    } catch (error) {
        console.error("Error fetching class: ", error);
    }
}

async function displayClassDetails(classData) {
    basicsContainer.innerHTML = "";
    startingEquipmentContainer.innerHTML = "";
    progressionContainer.innerHTML = "";
    selectedSubclass = null;
    const basicsList = document.createElement("dl");
    basicsContainer.append(basicsList);
    classDetails.hidden = false;

    basicsList.append(...createHitDie(classData));
    basicsList.append(...createSavingThrows(classData));
    basicsList.append(...createProficiencies(classData));
    basicsList.append(...createProficiencyChoices(classData));

    startingEquipmentContainer.append(createStartingEquipment(classData));

    subclassContainer.append(createSubclassList(classData));

    const progressionData = await getClassProgression(classData.class_levels);

    currentClassLevels = await getAllClassFeatures(progressionData);

    displayProgression(currentClassLevels);
}

function createHitDie(classData) {
    const hitDie = document.createElement("dt");
    const hitDieData = document.createElement("dd");
    hitDie.textContent = "Hit Die";
    hitDieData.textContent = `d${classData.hit_die}`;

    return [hitDie, hitDieData];
}

function createSavingThrows(classData) {
    const savingThrowTitle = document.createElement("dt");
    const savingThrowData = document.createElement("dd");
    const savingThrows = classData.saving_throws.map(item => item.name);
    const savingThrowText = savingThrows.join(", ");
    savingThrowTitle.textContent = "Saving Throws";
    savingThrowData.textContent = savingThrowText;

    return [savingThrowTitle, savingThrowData];
}

function createProficiencies(classData) {
    const proficienciesTitle = document.createElement("dt");
    proficienciesTitle.textContent = "Proficiencies";
    const proficienciesData = document.createElement("dd");

    const filteredProficiencies = 
    classData.proficiencies.filter(
        proficiency => !classData.saving_throws.some(
            savingThrow => proficiency.index.endsWith(savingThrow.index)
        )
    );

    const proficiencies = filteredProficiencies.map(item => item.name);
    proficienciesData.textContent = proficiencies.join(", ");

    return [proficienciesTitle, proficienciesData];
}

function createProficiencyChoices(classData) {
    const proficiencyChoicesTitle = document.createElement("dt");
    proficiencyChoicesTitle.textContent = "Proficiency Choices";

    const proficiencyChoicesData = document.createElement("dd");
    const proficiencyContainer = document.createElement("ul");
    proficiencyChoicesData.append(proficiencyContainer);
    classData.proficiency_choices.forEach(item => {
        const proficiencyOption = document.createElement("li");
        proficiencyOption.textContent = item.desc.replace("â€™", "'");
        proficiencyContainer.append(proficiencyOption);
    });

    return [proficiencyChoicesTitle, proficiencyChoicesData];
}

function createStartingEquipment(classData) {
    const startingEquipmentList = document.createElement("ol");
    const startingEquipmentArray = classData.starting_equipment_options[0].desc;
    const separatedArray = startingEquipmentArray.split(/\([a-z]\)/);
    const cleanedArray = separatedArray
        .map(item => item.trim())
        .filter(item => item !== "");

    cleanedArray.forEach(item => {
        const startingEquipmentItem = document.createElement("li");
        startingEquipmentItem.textContent = item.replace(/ or$/, "");
        startingEquipmentList.append(startingEquipmentItem);
    });

    return startingEquipmentList;
}

function createSubclassList(classData) {
    subclassContainer.innerHTML = "";
    const subclassList = document.createElement("ul");
    classData.subclasses.forEach(subclass => {
        const subclassItem = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = subclass.name;

        subclassItem.append(button);
        subclassList.append(subclassItem);

        button.addEventListener("click", () => {
            subclassContainer.querySelectorAll("button").forEach(button => {
                button.classList.remove("selected");
            });

            button.classList.add("selected");
            getSubclassDetails(subclass.url);
        })
    })

    return subclassList;
}

async function getSubclassDetails(subclassUrl) {
    try {
        const response = await fetch(`https://www.dnd5eapi.co${subclassUrl}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${subclassUrl} subclass API`);
        }
        const data = await response.json();
        selectedSubclass = data;
        displayProgression(currentClassLevels);
        console.log(data.features);
    } catch (error) {
        console.error("Error fetching subclass: ", error);
    }
}

async function getClassProgression(classUrl){
    try {
        const response = await fetch(`https://www.dnd5eapi.co${classUrl}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${classUrl} class progression API`);
        }
        const data = await response.json();
        console.log(data)
        return data;
    } catch (error) {
        console.error("Error fetching class progression: ", error);
    }
}

async function getFeatureDetails(featureUrl) {
    try {
        const response = await fetch(`https://www.dnd5eapi.co${featureUrl}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${featureUrl} feature API`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching feature: ", error);
    }
}

async function getAllClassFeatures(progressionData) {
    const levelsWithFeatures = [];
    for (const level of progressionData) {
        const features = await Promise.all(
            level.features.map(feature => getFeatureDetails(feature.url))
        );
        levelsWithFeatures.push({
            level: level.level,
            features: features
        });
    }
    return levelsWithFeatures;
}

function displayProgression(levelsWithFeatures) {
    progressionContainer.innerHTML = "";

    levelsWithFeatures.forEach(level => {
        const levelSection = document.createElement("section");
        const subclassFeatures = (selectedSubclass?.features || []).filter(
            feature => feature.level === level.level
        );
        console.log(`Level ${level.level}:`, subclassFeatures);

        const levelHeading = document.createElement("h5");
        levelHeading.textContent = `Level ${level.level}`;
        levelSection.append(levelHeading);

        level.features.forEach(feature => {
            const featureParagraph = document.createElement("p");

            const featureName = document.createElement("strong");
            featureName.textContent = feature.name;

            featureParagraph.append(featureName, `: ${feature.description}`);
            levelSection.append(featureParagraph);
        })

        subclassFeatures.forEach(feature => {
            const subclassFeatureContainer = document.createElement("div");
            subclassFeatureContainer.classList.add("subclass-feature");

            const featureParagraph = document.createElement("p");

            const featureName = document.createElement("strong");
            featureName.textContent = feature.name;

            featureParagraph.append(featureName, `: ${feature.description}`);
            subclassFeatureContainer.append(featureParagraph);
            levelSection.append(subclassFeatureContainer);
            
        })
        progressionContainer.append(levelSection);
    })
}

getClasses();