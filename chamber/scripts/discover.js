import placesData from "../data/places.mjs";

console.log(placesData); // Temporary I know, will delete later :)

const places = document.querySelector("#places");

placesData.forEach((place) => {
    console.log(place.name);
    const card = document.createElement("div");
    card.classList.add("card");

    const name = document.createElement("h2");
    name.textContent = place.name;

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = `${place.name}`;

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";

    card.append(name, image, address, description, button);
    places.append(card);
});