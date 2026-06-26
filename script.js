// The cats array is the game's small set of discoverable cat data.
const cats = [
  {
    id: "miso",
    name: "Miso",
    rarity: "Common",
    personality: "Sleepy and sweet",
    icon: "🐈",
    description: "Miso likes warm blankets and slow afternoon naps.",
  },
  {
    id: "pixel",
    name: "Pixel",
    rarity: "Common",
    personality: "Curious button-presser",
    icon: "🐾",
    description: "Pixel investigates every blinking light in the room.",
  },
  {
    id: "pumpkin",
    name: "Pumpkin",
    rarity: "Common",
    personality: "Snack expert",
    icon: "🎃",
    description: "Pumpkin appears whenever someone opens a treat bag.",
  },
  {
    id: "mochi",
    name: "Mochi",
    rarity: "Uncommon",
    personality: "Soft but dramatic",
    icon: "🍡",
    description: "Mochi flops on the rug like the star of a tiny play.",
  },
  {
    id: "sprout",
    name: "Sprout",
    rarity: "Uncommon",
    personality: "Plant guardian",
    icon: "🌱",
    description: "Sprout watches over the houseplants from a sunny shelf.",
  },
  {
    id: "luna",
    name: "Luna",
    rarity: "Rare",
    personality: "Moonlit mystery",
    icon: "🌙",
    description: "Luna only visits when the room is calm and quiet.",
  },
  {
    id: "waffle",
    name: "Waffle",
    rarity: "Rare",
    personality: "Breakfast gremlin",
    icon: "🧇",
    description: "Waffle has strong opinions about crumbs and cushions.",
  },
  {
    id: "starwhisker",
    name: "Starwhisker",
    rarity: "Legendary",
    personality: "Tiny cosmic ruler",
    icon: "✨",
    description: "Starwhisker leaves sparkles wherever their paws land.",
  },
];

const collectionStorageKey = "pixelCatCollector.collection";
const favoriteStorageKey = "pixelCatCollector.favorite";

const findCatButton = document.querySelector("#find-cat-button");
const discoveredCatDisplay = document.querySelector("#discovered-cat-display");
const catCollection = document.querySelector("#cat-collection");
const favoriteCatDisplay = document.querySelector("#favorite-cat-display");

// These variables remember the newest cat, the collection, and the favorite.
let discoveredCat = null;
let collectedCats = [];
let favoriteCatId = null;

function getRandomCat() {
  const randomIndex = Math.floor(Math.random() * cats.length);
  return cats[randomIndex];
}

function getCatById(catId) {
  return cats.find(function (cat) {
    return cat.id === catId;
  });
}

function getRarityClass(cat) {
  return cat.rarity.toLowerCase();
}

function collectionHasCat(catId) {
  return collectedCats.some(function (cat) {
    return cat.id === catId;
  });
}

function saveCollection() {
  const collectedCatIds = collectedCats.map(function (cat) {
    return cat.id;
  });

  // localStorage can only save text.
  // JSON.stringify turns the array into a string first.
  localStorage.setItem(collectionStorageKey, JSON.stringify(collectedCatIds));
}

function loadCollection() {
  const savedCollection = localStorage.getItem(collectionStorageKey);

  if (savedCollection === null) {
    return;
  }

  try {
    // JSON.parse turns the saved string back into an array of cat ids.
    const savedCatIds = JSON.parse(savedCollection);

    if (!Array.isArray(savedCatIds)) {
      return;
    }

    collectedCats = savedCatIds
      .map(function (catId) {
        return getCatById(catId);
      })
      .filter(function (cat) {
        return cat !== undefined;
      });
  } catch (error) {
    console.log("Could not load the saved cat collection.");
  }
}

function saveFavoriteCat() {
  if (favoriteCatId === null) {
    localStorage.removeItem(favoriteStorageKey);
    return;
  }

  // The favorite is saved as one cat id.
  // The full cat data already exists in the cats array.
  localStorage.setItem(favoriteStorageKey, favoriteCatId);
}

function loadFavoriteCat() {
  const savedFavoriteCatId = localStorage.getItem(favoriteStorageKey);

  if (savedFavoriteCatId === null) {
    return;
  }

  if (collectionHasCat(savedFavoriteCatId)) {
    favoriteCatId = savedFavoriteCatId;
  } else {
    localStorage.removeItem(favoriteStorageKey);
  }
}

function showDiscoveredCat(cat) {
  const alreadyCollected = collectionHasCat(cat.id);
  const buttonText = alreadyCollected
    ? "Already Collected"
    : "Add to Collection";

  discoveredCatDisplay.className = "cat-card rarity-" + getRarityClass(cat);
  discoveredCatDisplay.innerHTML = `
    <div class="cat-icon">${cat.icon}</div>
    <h3>${cat.name}</h3>
    <p class="rarity-label">${cat.rarity}</p>
    <p><strong>Personality:</strong> ${cat.personality}</p>
    <p>${cat.description}</p>
    <button id="add-cat-button" type="button" ${alreadyCollected ? "disabled" : ""}>
      ${buttonText}
    </button>
  `;

  const addCatButton = document.querySelector("#add-cat-button");

  if (!alreadyCollected) {
    addCatButton.addEventListener("click", addDiscoveredCatToCollection);
  }
}

function findCat() {
  discoveredCat = getRandomCat();
  showDiscoveredCat(discoveredCat);
}

function addDiscoveredCatToCollection() {
  if (discoveredCat === null) {
    return;
  }

  if (collectionHasCat(discoveredCat.id)) {
    return;
  }

  collectedCats.push(discoveredCat);
  saveCollection();
  renderCollection();

  // Show the same cat again so its button changes to "Already Collected".
  showDiscoveredCat(discoveredCat);
}

function setFavoriteCat(catId) {
  if (!collectionHasCat(catId)) {
    return;
  }

  favoriteCatId = catId;
  saveFavoriteCat();
  renderFavoriteCat();
  renderCollection();
}

function renderFavoriteCat() {
  if (favoriteCatId === null) {
    favoriteCatDisplay.className = "favorite-cat-display";
    favoriteCatDisplay.innerHTML = `
      <p class="favorite-label">Favorite Cat</p>
      <p>No favorite cat picked yet.</p>
    `;
    return;
  }

  const favoriteCat = getCatById(favoriteCatId);

  if (favoriteCat === undefined) {
    favoriteCatId = null;
    saveFavoriteCat();
    renderFavoriteCat();
    return;
  }

  favoriteCatDisplay.className =
    "favorite-cat-display rarity-" + getRarityClass(favoriteCat);
  favoriteCatDisplay.innerHTML = `
    <p class="favorite-label">Favorite Cat</p>
    <div class="cat-icon">${favoriteCat.icon}</div>
    <h3>${favoriteCat.name}</h3>
    <p class="rarity-label">${favoriteCat.rarity}</p>
    <p>${favoriteCat.personality}</p>
  `;
}

function renderCollection() {
  if (collectedCats.length === 0) {
    catCollection.innerHTML =
      '<p class="empty-message">Your cat collection will appear here.</p>';
    return;
  }

  catCollection.innerHTML = "";

  collectedCats.forEach(function (cat) {
    const isFavorite = cat.id === favoriteCatId;
    const favoriteButtonText = isFavorite ? "Favorite Cat" : "Set Favorite";
    const catCard = document.createElement("article");
    catCard.className = "cat-card rarity-" + getRarityClass(cat);

    catCard.innerHTML = `
      <div class="cat-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p class="rarity-label">${cat.rarity}</p>
      <p><strong>Personality:</strong> ${cat.personality}</p>
      <p>${cat.description}</p>
      <button class="favorite-button" type="button" ${isFavorite ? "disabled" : ""}>
        ${favoriteButtonText}
      </button>
    `;

    const favoriteButton = catCard.querySelector(".favorite-button");

    if (!isFavorite) {
      favoriteButton.addEventListener("click", function () {
        setFavoriteCat(cat.id);
      });
    }

    catCollection.appendChild(catCard);
  });
}

loadCollection();
loadFavoriteCat();
renderCollection();
renderFavoriteCat();

findCatButton.addEventListener("click", findCat);
