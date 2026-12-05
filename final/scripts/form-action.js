const params = new URLSearchParams(window.location.search);
const submissionContainer = document.querySelector("#submission-container");

const adventurerName = params.get("adventurer-name");
const characterClass = params.get("character-class");
const adventureTitle = params.get("adventure-title");
const notes = params.get("notes");

if (!adventurerName || !characterClass) {
    const submissionParagraph = document.createElement("p");
    submissionParagraph.textContent = "No adventure submission was found";

    const returnHome = document.createElement("a");
    returnHome.href = "index.html";const params = new URLSearchParams(window.location.search);
const submissionContainer = document.querySelector("#submission-container");

const adventurerName = params.get("adventurer-name");
const characterClass = params.get("character-class");
const adventureTitle = params.get("adventure-title");
const notes = params.get("notes");

if (!adventurerName || !characterClass) {
    const submissionParagraph = document.createElement("p");
    submissionParagraph.textContent = "No adventure submission was found";

    const returnHome = document.createElement("a");
    returnHome.href = "index.html"
    returnHome.textContent = "Return to the homepage";

    submissionContainer.append(submissionParagraph, returnHome);
} else {
    const title = adventureTitle || "No title provided";
    const notesText = notes || "No notes provided";


    const adventurerNameContainer = document.createElement("p");
    adventurerNameContainer.textContent = `Adventurer Name: ${adventurerName}`;
    submissionContainer.append(adventurerNameContainer);

    const characterClassContainer = document.createElement("p");
    characterClassContainer.textContent = `Character Class: ${characterClass}`;
    submissionContainer.append(characterClassContainer);

    const adventureTitleContainer = document.createElement("p");
    adventureTitleContainer.textContent = `Adventure Title: ${title}`;
    submissionContainer.append(adventureTitleContainer);

    const notesContainer = document.createElement("p");
    notesContainer.textContent = `Notes: ${notesText}`;
    submissionContainer.append(notesContainer);
}

    returnHome.textContent = "Return to the homepage";

    submissionContainer.append(submissionParagraph, returnHome);
} else {
    const title = adventureTitle || "No title provided";
    const notesText = notes || "No notes provided";


    const adventurerNameContainer = document.createElement("p");
    adventurerNameContainer.textContent = `Adventurer Name: ${adventurerName}`;
    submissionContainer.append(adventurerNameContainer);

    const characterClassContainer = document.createElement("p");
    characterClassContainer.textContent = `Character Class: ${characterClass}`;
    submissionContainer.append(characterClassContainer);

    const adventureTitleContainer = document.createElement("p");
    adventureTitleContainer.textContent = `Adventure Title: ${title}`;
    submissionContainer.append(adventureTitleContainer);

    const notesContainer = document.createElement("p");
    notesContainer.textContent = `Notes: ${notesText}`;
    submissionContainer.append(notesContainer);
}
