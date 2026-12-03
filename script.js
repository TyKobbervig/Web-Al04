function getCookingTips() {
    return [
        "Spread the peanut butter first for easier assembly!",
        "Use fresh bread for the best sandwich texture.",
        "Keep ingredients organized before starting.",
        "Clean up as you go while cooking."
    ];
}

function chooseRandomTip(tips) {
    const index = Math.floor(Math.random() * tips.length);

    console.log("Random index selected:", index);

    return tips[index];
}

function displayTip(message) {
    const messageElement =
        document.getElementById("message");

    console.log("Displaying message:", message);

    messageElement.textContent = message;
}

function handleButtonClick() {
    console.log("Button clicked.");

    const tips = getCookingTips();

    console.log("Tips loaded:", tips);

    const selectedTip =
        chooseRandomTip(tips);

    displayTip(selectedTip);
}

function setupEventListeners() {
    const button =
        document.getElementById("recipeBtn");

    console.log("Button found:", button);

    button.addEventListener(
        "click",
        handleButtonClick
    );

    console.log("Event listener attached.");
}

console.log("Script loaded.");

setupEventListeners();
