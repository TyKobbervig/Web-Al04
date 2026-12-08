# Week 7 – From Working to Clean

## Overview

This week focused on improving the organization, readability, and maintainability of JavaScript code. Instead of creating new functionality, the goal was to refactor existing code so it was easier to understand, modify, and reuse. The website continued to use JavaScript to display cooking tips, but the implementation was reorganized into clear, purposeful functions.

## Features Implemented

### Function-Based Organization

The JavaScript code was divided into separate functions, each with a specific responsibility.

Functions included:

- `getCookingTips()` – stores and returns available cooking tips
- `chooseRandomTip()` – selects a random cooking tip
- `displayMessage()` – updates the page with a message
- `handleButtonClick()` – coordinates the interaction when a button is clicked
- `setupEventListeners()` – attaches event listeners to page elements
- `initializeApplication()` – starts the application

### Improved Readability

Variable names were updated to clearly describe their purpose.

Examples:

- `recipeButton`
- `messageElement`
- `selectedTip`
- `cookingTips`
- `randomIndex`

These names make the code easier to read and understand compared to generic variable names.

### Reduced Repetition

The code was organized so responsibilities were separated into reusable functions. This eliminated the need to repeat logic throughout the program and made modifications easier.

### Improved Structure

The application follows a logical flow:

1. Initialize the application
2. Set up event listeners
3. Wait for user interaction
4. Execute the appropriate function
5. Update the page with the result

This structure makes the program easier to follow and troubleshoot.

## Technologies Used

- HTML
- CSS
- JavaScript
- Functions
- Event Listeners
- DOM Manipulation

## Improvements Made During Refinement

### Refactoring

The code was reorganized into smaller functions with single responsibilities.

### Naming Improvements

Variables and functions were renamed to be more descriptive and meaningful.

### Initialization Function

An `initializeApplication()` function was added to clearly identify the starting point of the program.

### Clear Program Flow

Function calls were organized to make the execution order easier to understand.

## Files Included

- `index.html`
- `home.html`
- `about.html`
- `styles.css`
- `script.js`

## Code Organization Examples

### User Interaction

The button click is handled through an event listener rather than placing logic directly on the page.

### Display Logic

All message display functionality is handled by a dedicated function, making updates easier and reducing duplicated code.

### Reusable Functions

Functions can be reused throughout the application without rewriting the same code multiple times.

## Reflection

**How did restructuring your code change your understanding of how your program works?**

Restructuring my code helped me understand how different parts of a program work together to create functionality. Breaking the logic into smaller functions made it easier to follow the flow of execution and see how data moves through the program. Organizing the code also made it easier to read, maintain, and modify in the future.
