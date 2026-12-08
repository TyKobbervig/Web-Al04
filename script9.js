/* Data Handling */

function getCookingTips() {
    return [
        "Spread the peanut butter first for easier assembly!",
        "Use fresh bread for the best sandwich texture.",
        "Keep ingredients organized before starting.",
        "Clean up as you go while cooking."
    ];
}

function getRandomIndex(length) {
    return Math.floor(Math.random() * length);
}

function getRandomTip() {
    const tips = getCookingTips();

    const randomIndex =
        getRandomIndex(tips.length);

    return tips[randomIndex];
}

/* Display Logic */

function displayMessage(message) {
    const messageElement =
        document.getElementById("message");

    messageElement.textContent = message;
}

/* Event Handling */

function handleRecipeButtonClick() {
    const selectedTip =
        getRandomTip();

    displayMessage(selectedTip);
}

/* Setup */

function setupEventListeners() {
    const recipeButton =
        document.getElementById("recipeBtn");

    recipeButton.addEventListener(
        "click",
        handleRecipeButtonClick
    );
}

function initializeApplication() {
    setupEventListeners();
}

initializeApplication();
