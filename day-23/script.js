// This is an incomplete starter. Run the finished page in a browser.
// TODO: Select the button and message paragraph by their IDs.
// TODO: Declare Boolean state matching the initial message in HTML.
// TODO: Define a named function that accepts the Boolean and returns a message.
// TODO: Add a click listener that changes the Boolean and updates textContent
// using the function's return value. A second activation must restore the first message.

console.log("Hello from the browser");

// The document object or DOM
// The DOM is an in-memory representation of the webpage
console.log(document);

// There's also the console object or Console
console.log(console);

// These objects have functions that are accessible tru dot

// 2 important functions to get elements from HTML
const mainTitle = document.getElementById("main-title");

console.log(mainTitle);

const normalText = document.querySelector(".normal-text");

console.log(normalText);

// This is an attribute of the HTML Element
normalText.textContent = "Replaced with JavaScript"

// Get the Main CTA tru JS
const mainCta = document.getElementById("main-cta");

console.log(mainCta);