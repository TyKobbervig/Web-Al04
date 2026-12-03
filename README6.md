# Week 6 – Things Break — And I Can Fix Them

## Overview

This week focused on debugging and problem-solving. The goal was to identify issues within the website, investigate their causes, and apply structured fixes to restore proper functionality. Through testing and troubleshooting, I learned how to use systematic debugging techniques instead of relying on trial and error.

## Features Reviewed

The website included:

- Multiple HTML pages
- CSS styling and layout
- JavaScript interactions
- Event-driven behavior
- Dynamic content updates

During testing, several issues were identified and corrected.

## Debugging Report

### Issue 1: JavaScript File Not Connected Correctly

**Problem:**

The button interaction was not working because the JavaScript file was not linked correctly or was loading improperly.

**How I Identified It:**

I checked the browser console and verified that the script was not executing when the button was clicked.

**Fix Applied:**

I corrected the script reference and ensured the JavaScript file was loaded properly at the end of the page.

---

### Issue 2: Button Click Did Not Update Content

**Problem:**

The cooking tip message was not appearing when the button was clicked.

**How I Identified It:**

I used console output and checked the element IDs to verify that JavaScript was selecting the correct HTML elements.

**Fix Applied:**

I verified the element IDs matched between HTML and JavaScript and updated the event listener so the button click properly triggered the function.

---

### Issue 3: Layout and Spacing Problems

**Problem:**

Some content appeared crowded and difficult to read because spacing was inconsistent.

**How I Identified It:**

I reviewed the layout in the browser and compared spacing between sections and navigation elements.

**Fix Applied:**

I adjusted margin and padding values in the CSS to improve readability and create more consistent spacing throughout the website.

## Debugging Techniques Used

- Browser Developer Tools
- Console output using `console.log()`
- Verification of HTML element IDs
- Testing event listeners
- Reviewing CSS layout behavior
- Incremental testing after each change

## Improvements Made During Refinement

- Fixed multiple identified issues completely.
- Verified JavaScript interactions worked consistently.
- Improved readability of layout and spacing.
- Used console output to trace program execution.
- Confirmed event flow and element selection.
- Re-tested functionality after each fix.

## Files Included

- `index.html`
- `home.html`
- `about.html`
- `styles.css`
- `script.js`

## Reflection

**How did your approach to solving problems change during this assignment?**

This assignment taught me to approach problems systematically rather than immediately guessing at solutions. I learned to inspect the issue, use console output to gather information, test one change at a time, and verify whether the fix actually solved the problem. Following a structured debugging process made it easier to understand what was happening and find the correct solution.
