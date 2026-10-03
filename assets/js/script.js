
async function request(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}

console.log("Hello Harry Potter!");

const cards = document.querySelector("#cards");
const loadCharactersButton = document.querySelector("#loadCharacters");

loadCharactersButton.addEventListener("click", async () => {
    const data = await request(
        "https://hp-api.onrender.com/api/characters"
    );

    const characters = data.slice(0, 12);

    cards.innerHTML = "";

    characters.forEach((character) => {
        const card = createCharacterCard(character);
        cards.appendChild(card);
    });
});

function createCharacterCard(character) {
    // Skapar ett riktigt div-element
    const card = document.createElement("div");
    // Elementet får klassen character-card
    card.classList.add("character-card");

    const image = document.createElement("img");
    // Om character.image finns, sätt bildens src till den.
    if (character.image) {
        image.src = character.image;
        image.alt = character.name;
        card.appendChild(image)
    } else {
        const noImage = document.createElement("p");

        noImage.textContent = "No image available";

        card.appendChild(noImage);
    }

    const name = document.createElement("h2");
    // Lägger text i elementet
    name.textContent = character.name;

    const house = document.createElement("p");

    house.textContent = character.house;

    const readMoreButton = document.createElement("button");
    readMoreButton.textContent = "Read more";

    readMoreButton.addEventListener("click", () => {
        if (details.style.display === "none") {
            details.style.display = "block";
            readMoreButton.textContent = "Close";
        } else {
            details.style.display = "none";
            readMoreButton.textContent = "Read more";
        }

    });

    const details = document.createElement("div");
    details.classList.add("details");

    const actor = document.createElement("p");

    actor.textContent = character.actor;

    const species = document.createElement("p");

    species.textContent = character.species;

    const patronus = document.createElement("p");

    patronus.textContent = character.patronus;

    const ancestry = document.createElement("p");

    ancestry.textContent = character.ancestry;


    // Placerar elementet på sidan            ;
    card.appendChild(name);
    card.appendChild(house);
    card.appendChild(readMoreButton);
    card.appendChild(details);
    details.appendChild(actor);
    details.appendChild(species);
    details.appendChild(patronus);
    details.appendChild(ancestry);

    return card;
}

const searchForm = document.querySelector("#searchForm");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const searchInput = document.querySelector("#searchInput");
    const searchTerm = searchInput.value.trim().toLowerCase();

    cards.innerHTML = "";

    try {
        const data = await request(
            "https://hp-api.onrender.com/api/characters"
        );

        const character = data.find(
            (item) => item.name.trim().toLowerCase() === searchTerm
        );

        if (character) {
            cards.appendChild(createCharacterCard(character));
        } else {
            const errorMessage = document.createElement("p");
            errorMessage.textContent = "Character not found. Please try another name.";
            cards.appendChild(errorMessage);
        }
    } catch (error) {
        const errorMessage = document.createElement("p");
        errorMessage.textContent = "Unable to load characters. Please try again.";
        cards.appendChild(errorMessage);
        console.error("Failed to load characters:", error);
    }
});
