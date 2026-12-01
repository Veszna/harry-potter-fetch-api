
async function request(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}

console.log("Hello Harry Potter!");

const cards = document.querySelector("#cards");

let characterCount = 0;

const loadCharactersButton = document.querySelector("#loadCharacters");
const loadMoreButton = document.querySelector("#loadMore");
const loading = document.querySelector("#loading");
const charactersTab = document.querySelector("#charactersTab");
const housesTab = document.querySelector("#housesTab");

function selectTab(selectedTab) {
    charactersTab.classList.remove("active");
    housesTab.classList.remove("active");

    selectedTab.classList.add("active");
}

charactersTab.addEventListener("click", () => {
    selectTab(charactersTab);
});

housesTab.addEventListener("click", () => {
    selectTab(housesTab);
});

async function loadCharacters() {
    loading.classList.add("active");

    const [data] = await Promise.all([
        request("https://hp-api.onrender.com/api/characters"),
        new Promise((resolve) => setTimeout(resolve, 500)),
    ]);

    loading.classList.remove("active");

    const charactersWithImages = data.filter((character) => character.image);
    const characters = charactersWithImages.slice(characterCount, characterCount + 12);

    characters.forEach((character) => {
        const card = createCharacterCard(character);
        cards.appendChild(card);
    });

    loadMoreButton.hidden = false;

    characterCount += 12;

    if (characters.length < 12) {
        loadMoreButton.hidden = true;

        const endMessage = document.createElement("p");
        endMessage.textContent = "You have discovered all available characters.";
        cards.appendChild(endMessage);
    }
}

loadCharactersButton.addEventListener("click", () => {
    cards.innerHTML = "";
    characterCount = 0;
    loadMoreButton.disabled = false;

    loadCharacters();
});

loadMoreButton.addEventListener("click", () => {
    loadCharacters();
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

    const name = document.createElement("h4");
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
    details.style.display = "none";

    const actor = document.createElement("p");

    const actorLabel = document.createElement("strong");
    actorLabel.textContent = "Actor: ";

    actor.appendChild(actorLabel);
    actor.append(character.actor);

    const species = document.createElement("p");

    const speciesLabel = document.createElement("strong");
    speciesLabel.textContent = "Species: ";

    species.appendChild(speciesLabel);
    species.append(character.species);

    const patronus = document.createElement("p");

    const patronusLabel = document.createElement("strong");
    patronusLabel.textContent = "Patronus: ";

    patronus.appendChild(patronusLabel);
    patronus.append(character.patronus || "Not known");

    const ancestry = document.createElement("p");

    const ancestryLabel = document.createElement("strong");
    ancestryLabel.textContent = "Ancestry: ";

    ancestry.appendChild(ancestryLabel);
    ancestry.append(character.ancestry || "Not known");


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

    loadMoreButton.hidden = true;

    cards.innerHTML = "";

    loading.classList.add("active");

    try {
        const [data] = await Promise.all([
            request(
                "https://hp-api.onrender.com/api/characters"),
            new Promise((resolve) => setTimeout(resolve, 500)),
        ]);

        const character = data.find(
            (item) => item.name.toLowerCase().includes(searchTerm)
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
    finally {
        loading.classList.remove("active");
    }
});
