function getCookingTips() {
    return [
        "Spread the peanut butter first for easier assembly!",
        "Use fresh bread for the best sandwich texture.",
        "Keep ingredients organized before starting.",
        "Clean up as you go while cooking."
    ];
}

function chooseRandomTip(tips) {
    const randomIndex =
        Math.floor(Math.random() * tips.length);

    return tips[randomIndex];
}

function displayMessage(message) {
    const messageElement =
        document.getElementById("message");

    messageElement.textContent = message;
}

function handleButtonClick() {
    const cookingTips =
        getCookingTips();

    const selectedTip =
        chooseRandomTip(cookingTips);

    displayMessage(selectedTip);
}

function setupEventListeners() {
    const recipeButton =
        document.getElementById("recipeBtn");

    recipeButton.addEventListener(
        "click",
        handleButtonClick
    );
}

function initializeApplication() {
    setupEventListeners();
}

initializeApplication();
