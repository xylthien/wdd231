import placesData from "../data/places.mjs";

const visitMessage = document.querySelector("#visit-message");
const now = Date.now();
const lastVisit = localStorage.getItem("lastVisit");

if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions about the area.";
} else {
    const daysBetween = Math.floor((now-Number(lastVisit)) / (1000 * 60 * 60 * 24));

    if (daysBetween < 1) {
        visitMessage.textContent = "Welcome back! You visited recently. We hope you're enjoying your exploration!";

    } else if (daysBetween === 1) {
        visitMessage.textContent = "Welcome back! It's been 1 day since your last visit.";
    } else {
        visitMessage.textContent = `Welcome back! it's been ${daysBetween} days since your last visit.`;
    }
}

localStorage.setItem("lastVisit", now);

const places = document.querySelector("#places");

placesData.forEach((place) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const name = document.createElement("h2");
    name.textContent = place.name;

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.alt;
    image.loading = "lazy";

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";

    card.append(name, image, address, description, button);
    places.append(card);
});