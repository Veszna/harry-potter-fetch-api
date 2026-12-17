
async function request(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}

const cards = document.querySelector("#cards");

let characterCount = 0;

let allCharacters = [];

async function getAllCharacters() {
    if (allCharacters.length === 0) {
        allCharacters = await request("https://hp-api.onrender.com/api/characters");
    }

    return allCharacters;
}

const loadCharactersButton = document.querySelector("#loadCharacters");
const loadMoreButton = document.querySelector("#loadMore");
const loading = document.querySelector("#loading");
const houseLoading = document.querySelector("#houseLoading");
const charactersTab = document.querySelector("#charactersTab");
const housesTab = document.querySelector("#housesTab");
const charactersContent = document.querySelector("#charactersContent");
const housesContent = document.querySelector("#housesContent");
const houseButtons = document.querySelectorAll(".house-button");
const houseCards = document.querySelector("#houseCards");
const exploreButton = document.querySelector("#exploreButton");
const discoverMagic = document.querySelector("#discoverMagic");

houseButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedHouse = button.dataset.house;
        showHouseCharacters(selectedHouse);
    });
});

exploreButton.addEventListener("click", () => {
    discoverMagic.scrollIntoView({
        behavior: "smooth",
    });
});

function selectTab(selectedTab) {
    charactersTab.classList.remove("active");
    housesTab.classList.remove("active");

    selectedTab.classList.add("active");

    charactersContent.hidden = selectedTab === housesTab;
    housesContent.hidden = selectedTab === charactersTab;
}

charactersTab.addEventListener("click", () => {
    selectTab(charactersTab);
});

housesTab.addEventListener("click", () => {
    selectTab(housesTab);
});

async function loadCharacters() {
    loading.classList.add("active");

    await Promise.all([
        getAllCharacters(),
        new Promise((resolve) => setTimeout(resolve, 500)),
    ]);

    loading.classList.remove("active");

    const charactersWithImages = allCharacters.filter((character) => character.image);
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
        endMessage.textContent = "You've discovered all the available characters with images.";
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
    let characterDetailsLoaded = false;
    readMoreButton.textContent = "Read more";

    readMoreButton.addEventListener("click", async () => {

        if (details.style.display === "none") {
            if (characterDetailsLoaded) {
                details.style.display = "block";
                readMoreButton.textContent = "Close";
                return;
            }
            try {
                const characterUrl = `https://hp-api.onrender.com/api/character/${character.id}`;
                const characterData = await request(characterUrl);
                const characterDetails = characterData[0];
                characterDetailsLoaded = true;

                actorValue.textContent = characterDetails.actor || "Not known";
                speciesValue.textContent = characterDetails.species || "Not known";
                patronusValue.textContent = characterDetails.patronus || "Not known";
                ancestryValue.textContent = characterDetails.ancestry || "Not known";

                details.style.display = "block";
                readMoreButton.textContent = "Close";
            } catch (error) {
                console.log(error);
                details.textContent = "Could not load character details. Please try again.";
                details.style.display = "block";
                readMoreButton.textContent = "Close";
            }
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

    const actorValue = document.createElement("span");

    actor.appendChild(actorLabel);
    actor.appendChild(actorValue);

    const species = document.createElement("p");

    const speciesLabel = document.createElement("strong");
    speciesLabel.textContent = "Species: ";

    const speciesValue = document.createElement("span");

    species.appendChild(speciesLabel);
    species.appendChild(speciesValue);

    const patronus = document.createElement("p");

    const patronusLabel = document.createElement("strong");
    patronusLabel.textContent = "Patronus: ";

    const patronusValue = document.createElement("span");

    patronus.appendChild(patronusLabel);
    patronus.appendChild(patronusValue);

    const ancestry = document.createElement("p");

    const ancestryLabel = document.createElement("strong");
    ancestryLabel.textContent = "Ancestry: ";

    const ancestryValue = document.createElement("span");

    ancestry.appendChild(ancestryLabel);
    ancestry.appendChild(ancestryValue);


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

async function showHouseCharacters(house) {
    houseLoading.classList.add("active");

    const characters = await getAllCharacters();

    houseLoading.classList.remove("active");

    houseCards.innerHTML = "";

    const filteredCharacters = characters.filter((character) => {
        return character.house === house && character.image;
    });

    filteredCharacters.forEach((character) => {
        const card = createCharacterCard(character);
        houseCards.appendChild(card);
    });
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
            getAllCharacters(),
            new Promise((resolve) => setTimeout(resolve, 500)),
        ]);

        const characters = data.filter(
            (item) => item.name.toLowerCase().includes(searchTerm)
        );

        if (characters.length > 0) {
            characters.forEach((character) => {
                cards.appendChild(createCharacterCard(character));
            });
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
