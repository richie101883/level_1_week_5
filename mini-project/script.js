const toggleButton = document.querySelector("#toggle-details");
const messageParagraph = document.querySelector("#event-message");

let detailsSelected = false;

function getMessage(showDetails) {
  if (showDetails) {
    return "Bring a warm jacket, a flashlight with a red cover, and a folding chair. Arrive by 6:45 p.m. and park in the north lot.";
  } else {
    return "Join us for a relaxed beginner's evening of stargazing. Select the button to see how to prepare.";
  }
}

toggleButton.addEventListener("click", function () {
  detailsSelected = !detailsSelected;
  messageParagraph.textContent = getMessage(detailsSelected);
});
