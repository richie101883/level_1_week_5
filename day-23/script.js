// This is an incomplete starter. Run the finished page in a browser.
// TODO: Select the button and message paragraph by their IDs.
const mainTitle = document.getElementById("#main-title");

const message = document.getElementById("#message");

const mainButton = document.getElementById("#main-cta");

const isDetailed = false;

console.log(mainTitle);

const normalText = document.querySelector(".normal-text");

message.textContent="Hello";

mainButton.addEventListener("click", getMessage);

console.log(normalText);

// TODO: Declare Boolean state matching the initial message in HTML.
// TODO: Define a named function that accepts the Boolean and returns a message.
// TODO: Add a click listener that changes the Boolean and updates textContent
// using the function's return value. A second activation must restore the first messag
function getMessage(isDetailed) {
  isDetailed = !isDetailed;
 if (isDetailed){
   console.log("Reading circle meets in the fiction room. Bring a notebook.");
  } else {
    console.log("Reading circle: a beginner-friendly activity.");
  }
console.log("Hellofrom maIN CTA");
}

function handleDetailsClick() {
  showDetails = !showDetails;
  activityMessage.textContent = getHubMessage(showDetails);

  if (showDetails) {
    detailsButton.textContent = "Show summary";
  } else {
    detailsButton.textContent = "Show details";
  }
}

detailsButton.addEventListener("click", handleDetailsClick);

// My Prediction - I think the message will change to "Reading circle meets in the fiction room. Bring a notebook."
// I was correct or I was wrong

// JS is not a Typed language, so it uses truthy and falsy values in conditions.
if (0) {
  console.log("Testing tru or false values");
}
console.log("Hello from the browser");

// The document object or DOM
// The DOM is an in-memory representation of the webpage
console.log(document);

// There's also the console object or Console
console.log(console);

// These objects have functions that are accessible tru dot

// 2 important functions to get elements from HTML

// This is an attribute of the HTML Element
normalText.textContent = "Replaced with JavaScript"

// Get the Main CTA tru JS
const mainCta = document.getElementById("main-cta");

console.log(mainCta);