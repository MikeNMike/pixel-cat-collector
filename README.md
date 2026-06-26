# Build a Pixel Cat Collector with HTML, CSS, and JavaScript

## 1. Introduction

Pixel Cat Collector is a tiny browser game/toy where you find random cats, add
them to a collection, and choose one to hang out in a cozy little room.

We are building the whole thing with plain HTML, CSS, and JavaScript. No libraries or frameworks to keep it simple.

Along the way, you will practice:

- Structuring a page with HTML
- Building a retro game-style layout with CSS
- Storing cat data in JavaScript objects
- Picking random items from an array
- Updating the page with the DOM
- Saving progress with `localStorage`

## 2. What we are building

The finished project will have:

- A cozy cat room with a Find a Cat button
- A spot for the newest cat you discovered
- A growing collection of cat cards
- Common, Uncommon, Rare, and Legendary styles
- A favorite cat that stays in the room
- Browser saving, so a refresh does not cause you to lose your collection

We will use emoji for the cats and CSS for the room. That keeps the art simple
and leaves plenty of room to swap in your own pixel art later.

## 3. What you need

You only need:

- A text editor
- A web browser
- A basic understanding of HTML, CSS, and JavaScript syntax

That is it.

## 4. Let's get started, shall we? :)

Create a folder called `pixel-cat-collector`. Inside it, create these three
files:

```txt
pixel-cat-collector/
  index.html
  style.css
  script.js
```

That is the entire project. Only if you take the project further to make it your own will you need anything else.

## 5. Build the HTML

Start with the page structure. Add this to `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Pixel Cat Collector</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <main class="page">
      <header class="hero">
        <p class="eyebrow">Cozy browser game</p>
        <h1>Pixel Cat Collector</h1>
        <p>
          Search the tiny cat room, discover pixel cats, and build a cozy
          collection one friend at a time.
        </p>
      </header>

      <section class="cat-room" aria-labelledby="room-title">
        <div>
          <p class="window">☾</p>
          <h2 id="room-title">Cozy Cat Room</h2>
          <p>
            The room is quiet for now. Click the button below to check the
            cushions, shelves, and sunny spots for a new cat.
          </p>
          <button id="find-cat-button" type="button">Find a Cat</button>
        </div>

        <div class="room-preview" aria-label="A simple pixel cat room">
          <div class="shelf"></div>
          <div class="cat-face">ฅ^•ﻌ•^ฅ</div>
          <div class="rug"></div>
          <div
            id="favorite-cat-display"
            class="favorite-cat-display"
            aria-live="polite"
          >
            <p class="favorite-label">Favorite Cat</p>
            <p>No favorite cat picked yet.</p>
          </div>
        </div>
      </section>

      <section class="discovered-cat" aria-labelledby="discovered-title">
        <h2 id="discovered-title">Discovered Cat</h2>
        <div id="discovered-cat-display" class="empty-card" aria-live="polite">
          No cats discovered yet.
        </div>
      </section>

      <section class="collection" aria-labelledby="collection-title">
        <h2 id="collection-title">Your Collection</h2>
        <div id="cat-collection" class="collection-grid">
          <p class="empty-message">Your cat collection will appear here.</p>
        </div>
      </section>
    </main>

    <script src="script.js"></script>
  </body>
</html>
```

A few parts of this HTML matter later:

- `style.css` is linked in the `<head>`.
- `script.js` is linked right before `</body>` so the page loads before the JavaScript runs.
- The IDs give JavaScript a way to find the button and each display area.
- `aria-live="polite"` lets screen readers announce the parts of the page that change.

Save the file and open `index.html`. Everything should be there, but it will
look pretty rough until we add the CSS.

## 6. Style the page with CSS

Now for the cozy retro look. The CSS is split into three chunks so it is easier
to follow. Paste them into `style.css` in the same order they appear here.

Some of the decorative parts use gradients, pseudo-elements, and `clamp()`.
Do not worry about memorizing all of that. The important part is seeing how the
CSS classes connect to the HTML.

Start with the base page styles:

```css
* {
  box-sizing: border-box;
}

:root {
  --ink: #3d2b24;
  --brown: #5d3a2e;
  --brown-soft: #8c5b3f;
  --cream: #fff7e8;
  --paper: #fffaf0;
  --peach: #f8e9d3;
  --gold: #f7ba5b;
  --gold-light: #ffd07c;
  --shadow: #d6ad7f;
  --floor: #d8976c;
  --night: #27364a;
  --focus: #2f6f88;
  --font-display: "Courier New", "Lucida Console", monospace;
  --font-body: Georgia, "Times New Roman", serif;
}

body {
  margin: 0;
  color: var(--ink);
  background:
    radial-gradient(circle at top left, #ffe8ad 0 14%, transparent 28%),
    radial-gradient(circle at bottom right, #d9f0d0 0 10%, transparent 24%),
    linear-gradient(45deg, rgba(93, 58, 46, 0.06) 25%, transparent 25%),
    var(--peach);
  background-size: auto, auto, 22px 22px, auto;
  font-family: var(--font-body);
  line-height: 1.55;
}

.page {
  width: min(1040px, 92%);
  margin: 0 auto;
  padding: 40px 0;
}

.hero {
  margin-bottom: 28px;
  padding: 28px;
  border: 3px solid var(--brown);
  border-radius: 24px;
  background: rgba(255, 250, 240, 0.78);
  box-shadow: 8px 8px 0 var(--shadow);
  text-align: center;
}

.eyebrow {
  margin: 0;
  color: var(--brown-soft);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: bold;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 12px;
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 8vw, 4rem);
  line-height: 1;
  text-shadow: 3px 3px 0 #f1c17a;
}

h2 {
  margin-bottom: 12px;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4vw, 2rem);
}
```

The variables at the top keep the colors and fonts in one place, which makes
them much easier to change later.

Next, add the layout, buttons, and room scene:

```css
.cat-room,
.discovered-cat,
.collection {
  margin-bottom: 28px;
  padding: clamp(20px, 4vw, 32px);
  border: 3px solid var(--brown);
  border-radius: 22px;
  background: rgba(255, 247, 232, 0.94);
  box-shadow: 8px 8px 0 var(--shadow);
}

.cat-room {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 390px);
  gap: clamp(24px, 5vw, 44px);
  align-items: center;
}

.window {
  display: inline-grid;
  width: 52px;
  height: 52px;
  place-items: center;
  margin-bottom: 12px;
  border: 3px solid var(--brown);
  border-radius: 14px;
  background: var(--night);
  color: #ffe6a7;
  font-size: 1.8rem;
  box-shadow: inset 0 -8px 0 rgba(0, 0, 0, 0.18);
}

button {
  padding: 12px 20px;
  border: 3px solid var(--brown);
  border-radius: 14px;
  color: var(--ink);
  background: var(--gold);
  box-shadow: 4px 4px 0 var(--brown);
  font: inherit;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: var(--gold-light);
  transform: translate(-1px, -1px);
  box-shadow: 5px 5px 0 var(--brown);
}

button:focus-visible {
  outline: 4px solid var(--focus);
  outline-offset: 3px;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.65;
  transform: none;
  box-shadow: 3px 3px 0 var(--brown);
}

button:disabled:hover {
  background: var(--gold);
}

.room-preview {
  position: relative;
  min-height: 500px;
  overflow: hidden;
  padding: 24px;
  border: 3px solid var(--brown);
  border-radius: 20px;
  background:
    linear-gradient(transparent 0 62%, var(--floor) 62%),
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.2) 0 14px,
      transparent 14px 28px
    ),
    #e9c7a4;
  box-shadow: inset 0 0 0 6px rgba(255, 250, 240, 0.35);
}

.room-preview::before {
  content: "";
  position: absolute;
  right: 28px;
  top: 28px;
  width: 78px;
  height: 86px;
  border: 3px solid var(--brown);
  border-radius: 16px 16px 6px 6px;
  background:
    radial-gradient(circle at 68% 30%, #ffe6a7 0 10px, transparent 11px),
    linear-gradient(90deg, transparent 46%, var(--brown) 46% 54%, transparent 54%),
    linear-gradient(transparent 48%, var(--brown) 48% 56%, transparent 56%),
    var(--night);
  box-shadow: 4px 4px 0 rgba(93, 58, 46, 0.28);
}

.room-preview::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 88px;
  height: 3px;
  background: rgba(93, 58, 46, 0.25);
}

.shelf {
  position: absolute;
  left: 28px;
  top: 84px;
  width: 48%;
  height: 18px;
  border: 3px solid var(--brown);
  background: #9e6747;
  box-shadow: 0 8px 0 rgba(93, 58, 46, 0.16);
}

.shelf::before {
  content: "";
  position: absolute;
  left: 16px;
  bottom: 18px;
  width: 14px;
  height: 22px;
  border: 3px solid var(--brown);
  background: #9fcb7e;
  box-shadow:
    32px 5px 0 -3px #f7ba5b,
    62px 0 0 -2px #c96f53;
}

.cat-face {
  position: relative;
  z-index: 1;
  margin: 150px auto 0;
  padding: 18px 20px;
  width: fit-content;
  border: 3px solid var(--brown);
  border-radius: 16px;
  background: #fff0b8;
  box-shadow: 5px 5px 0 rgba(93, 58, 46, 0.25);
  font-size: clamp(1.7rem, 5vw, 2.4rem);
}

.rug {
  position: absolute;
  left: 50%;
  bottom: 70px;
  width: 72%;
  height: 46px;
  border: 3px solid var(--brown);
  border-radius: 50%;
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.18) 0 12px,
      transparent 12px 24px
    ),
    #c96f53;
  transform: translateX(-50%);
}
```

The shelf, window, rug, and wall are all just CSS. No image files needed.

Finish the stylesheet with the card, rarity, favorite, and mobile styles:

```css
.favorite-cat-display {
  position: relative;
  z-index: 1;
  margin: 28px auto 0;
  padding: 14px 16px;
  width: min(260px, 100%);
  border: 3px solid var(--brown);
  border-radius: 16px;
  background: rgba(255, 250, 240, 0.94);
  box-shadow: 5px 5px 0 rgba(93, 58, 46, 0.24);
  text-align: center;
}

.favorite-cat-display h3 {
  margin: 8px 0;
}

.favorite-label {
  margin-bottom: 8px;
  color: var(--brown-soft);
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: bold;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.empty-card,
.collection-grid {
  min-height: 90px;
  padding: 18px;
  border: 2px dashed #9e6747;
  border-radius: 16px;
  background: rgba(255, 250, 240, 0.82);
}

.empty-message {
  margin: 0;
  color: var(--brown-soft);
  font-style: italic;
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 18px;
}

.cat-card {
  position: relative;
  padding: 18px;
  border: 3px solid var(--brown);
  border-radius: 18px;
  background: var(--paper);
  box-shadow: 5px 5px 0 rgba(93, 58, 46, 0.18);
}

.cat-card h3 {
  margin: 8px 0;
  font-family: var(--font-display);
  font-size: 1.5rem;
}

.cat-card button {
  margin-top: 8px;
}

.cat-icon {
  display: inline-grid;
  width: 56px;
  height: 56px;
  place-items: center;
  border: 3px solid var(--brown);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.5);
  font-size: 2.1rem;
}

.rarity-label {
  display: inline-block;
  margin-bottom: 12px;
  padding: 4px 8px;
  border: 2px solid currentColor;
  border-radius: 999px;
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: bold;
}

.rarity-common {
  border-color: #7b604a;
  background: #fffaf0;
}

.rarity-common .rarity-label {
  color: #4d392f;
  background: #e8d8bf;
}

.rarity-uncommon {
  border-color: #55864a;
  background:
    linear-gradient(135deg, rgba(185, 223, 151, 0.35), transparent 60%),
    #eef8df;
}

.rarity-uncommon .rarity-label {
  color: #2f5a2e;
  background: #b9df97;
}

.rarity-rare {
  border-color: #4475ab;
  background:
    linear-gradient(135deg, rgba(169, 205, 250, 0.45), transparent 60%),
    #e6f0ff;
}

.rarity-rare .rarity-label {
  color: #224f83;
  background: #a9cdfa;
}

.rarity-legendary {
  border-color: #b87500;
  background:
    radial-gradient(
      circle at top right,
      rgba(255, 212, 107, 0.65),
      transparent 34%
    ),
    #fff1c7;
  box-shadow: 5px 5px 0 rgba(184, 117, 0, 0.26);
}

.rarity-legendary .rarity-label {
  color: #7a4d00;
  background: #ffd46b;
}

@media (max-width: 700px) {
  .cat-room {
    grid-template-columns: 1fr;
  }

  .page {
    padding: 24px 0;
  }

  .hero {
    padding: 22px;
  }

  .room-preview {
    min-height: 500px;
  }

  .shelf {
    width: 56%;
  }
}
```

Later, JavaScript will add classes like `rarity-common` and
`rarity-legendary` to each card, which is how the different rarity colors are
applied.

Refresh `index.html`. You should now have the full room layout, styled buttons,
and empty areas waiting for cats.

## 7. Create cat data with JavaScript

Time to add the cats. Each one is a JavaScript object with an `id`, `name`,
`rarity`, `personality`, `icon`, and `description`.

Start `script.js` with this:

```js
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
```

Every `id` needs to be unique. We will use those IDs to prevent duplicates and
save the collection later.

Next, add the storage keys, grab the HTML elements, and create the variables
that hold the current game state:

```js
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
```

Add these helper functions next:

```js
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
```

These helpers pick random cats, look them up by ID, build the matching rarity
class, and check for duplicates.

One important note before we keep going: when I tell you to update or replace a
function, edit the function you already have. Do not leave two copies of the
same function in `script.js`.

## 8. Pick a random cat

Now we can make the Find a Cat button actually do something. Add these
functions below the helpers:

```js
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
}

function findCat() {
  discoveredCat = getRandomCat();
  showDiscoveredCat(discoveredCat);
}
```

`findCat()` picks the cat, while `showDiscoveredCat()` builds the card and gives
it the right rarity class.

Add this line at the very bottom of `script.js`:

```js
findCatButton.addEventListener("click", findCat);
```

Keep that listener at the bottom of the file. We will add startup code directly
above it later.

Open the page and click **Find a Cat**. A random card should appear. The Add to
Collection button is supposed to be dead for the moment; we are fixing that
next.

## 9. Add cats to the collection

Next, we need somewhere to put the cats we find. Add this function below
`findCat()`:

```js
function addDiscoveredCatToCollection() {
  if (discoveredCat === null) {
    return;
  }

  if (collectionHasCat(discoveredCat.id)) {
    return;
  }

  collectedCats.push(discoveredCat);
  renderCollection();

  // Show the same cat again so its button changes to "Already Collected".
  showDiscoveredCat(discoveredCat);
}
```

The first two checks stop the function when there is no cat to add or when that
cat is already in the collection. If both checks pass, the cat is added and the
page is updated.

Add the collection renderer near the bottom of `script.js`, just above the
`findCatButton.addEventListener()` line:

```js
function renderCollection() {
  if (collectedCats.length === 0) {
    catCollection.innerHTML =
      '<p class="empty-message">Your cat collection will appear here.</p>';
    return;
  }

  catCollection.innerHTML = "";

  collectedCats.forEach(function (cat) {
    const catCard = document.createElement("article");
    catCard.className = "cat-card rarity-" + getRarityClass(cat);

    catCard.innerHTML = `
      <div class="cat-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p class="rarity-label">${cat.rarity}</p>
      <p><strong>Personality:</strong> ${cat.personality}</p>
      <p>${cat.description}</p>
    `;

    catCollection.appendChild(catCard);
  });
}
```

`renderCollection()` clears the collection area and rebuilds it from the
`collectedCats` array.

Now go back to `showDiscoveredCat()` and add this code right after the
`discoveredCatDisplay.innerHTML = ...` block:

```js
const addCatButton = document.querySelector("#add-cat-button");

if (!alreadyCollected) {
  addCatButton.addEventListener("click", addDiscoveredCatToCollection);
}
```

Because that button is created by JavaScript, we grab it after the card is on
the page and then attach its click listener.

Try it now: find a cat, add it, and keep searching until you find the same cat
again. The button should change to **Already Collected** instead of adding a
duplicate.

## 10. Save the collection with localStorage

Right now, refreshing the page wipes the collection. We can fix that with
`localStorage`, which lets the browser save small pieces of text.

Add these functions below `collectionHasCat()`:

```js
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
```

We only need to save the cat IDs, not every full object:

```js
["miso", "luna", "starwhisker"]
```

When the page loads, `loadCollection()` uses those IDs to find the full cat
objects again. The `try...catch` keeps bad saved data from breaking the entire
game.

Replace `addDiscoveredCatToCollection()` with this version so every new cat is
saved:

```js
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
```

Add these startup lines at the bottom of `script.js`, directly above the
existing click listener:

```js
loadCollection();
renderCollection();
```

The bottom of the file should now look like this:

```js
loadCollection();
renderCollection();

findCatButton.addEventListener("click", findCat);
```

Collect a cat and refresh the page. It should still be there.

## 11. Choose a favorite cat

The last feature is choosing a favorite cat for the room. We will save that as
a single cat ID.

Add these functions below `loadCollection()`:

```js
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
```

The favorite only loads if that cat is still part of the collection.

Add the function that changes the favorite below
`addDiscoveredCatToCollection()`:

```js
function setFavoriteCat(catId) {
  if (!collectionHasCat(catId)) {
    return;
  }

  favoriteCatId = catId;
  saveFavoriteCat();
  renderFavoriteCat();
  renderCollection();
}
```

This saves the chosen ID, updates the room, and re-renders the collection so
the button changes from **Set Favorite** to **Favorite Cat**.

Add `renderFavoriteCat()` below `setFavoriteCat()`:

```js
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
```

This is similar to `showDiscoveredCat()`, except it updates the favorite spot
inside the room.

Now replace your current `renderCollection()` function with this version:

```js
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
```

Each collected cat now gets a favorite button. Clicking it passes that cat's ID
to `setFavoriteCat()`.

Finally, replace the startup code at the bottom of `script.js` with this:

```js
loadCollection();
loadFavoriteCat();
renderCollection();
renderFavoriteCat();

findCatButton.addEventListener("click", findCat);
```

The order matters. The collection has to load before the favorite can be
checked, and both need to load before the page is rendered.

Your finished JavaScript should contain these pieces in roughly this order:

- Data and selected HTML elements
- Helper functions like `getRandomCat()` and `collectionHasCat()`
- `saveCollection()` and `loadCollection()`
- `saveFavoriteCat()` and `loadFavoriteCat()`
- `showDiscoveredCat()` and `findCat()`
- `addDiscoveredCatToCollection()`
- `setFavoriteCat()` and `renderFavoriteCat()`
- `renderCollection()`
- Startup code at the bottom

Before testing, double-check these four things:

- There is only one copy of each function.
- `saveCollection()` is called inside `addDiscoveredCatToCollection()`.
- `renderCollection()` includes the Set Favorite button.
- The startup code loads saved data before adding the Find a Cat click listener.

Now find a cat, add it, set it as the favorite, and refresh the page. Both the
collection and favorite should come back.

## 12. Final polish

The project is finished. Before moving on, give it one last test:

- Find and collect a few cats.
- Make sure every rarity has its own style.
- Set a favorite and refresh the page.
- Shrink the browser window and check that the layout still fits.
- Use the Tab key to move through the buttons and make sure the focus outline is visible.

Everything should work by opening `index.html`. You don't have any images or dependencies. Later you can add your own pixel art and you may need to have a folder with your images.

## 13. Challenge ideas

Once the main project works, try one of these:

- Add more cats to the `cats` array.
- Create a new rarity like Mythic or Ghost.
- Add a remove-from-collection button.
- Show how many cats have been collected.
- Add a small hint when the player finds a duplicate.
- Change the room colors when a Legendary cat is favorite.
- Replace emoji icons with your own pixel art later.

Just have fun with it!

## 14. Wrap-up

You now have a complete little browser game made with plain HTML, CSS, and
JavaScript.

The cats live in JavaScript data, the render functions turn that data into cards,
and `localStorage` keeps the collection around after a refresh. That same basic
setup shows up in plenty of bigger web projects too: store some data, respond to
what the user does, update the page, and save what matters.

Give it one final run: collect at least two cats, set a favorite, refresh, and
make sure everything is still there. Then start adding your own cats or art.

Thanks for following along! --Mike
