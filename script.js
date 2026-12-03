// Variables

let sandwichCount = 3;
let ingredientsAvailable = true;

// Function to calculate sandwiches

function calculateSlicesNeeded(count) {
    return count * 2;
}

// Function with condition

function checkIngredients(available) {
    if (available) {
        console.log("Ingredients are available.");
    } else {
        console.log("Ingredients are not available.");
    }
}

// Additional function (Thursday refinement)

function displaySandwichPlan(count) {
    const slicesNeeded = calculateSlicesNeeded(count);

    if (count === 1) {
        console.log(
            "You are making 1 sandwich and need " +
            slicesNeeded +
            " slices of bread."
        );
    } else {
        console.log(
            "You are making " +
            count +
            " sandwiches and need " +
            slicesNeeded +
            " slices of bread."
        );
    }
}

// Output

checkIngredients(ingredientsAvailable);
displaySandwichPlan(sandwichCount);
