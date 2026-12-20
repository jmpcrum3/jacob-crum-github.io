// / JCrum - Capstone Project
// Shop Stugotz - Website interactive features

// Part A: Connect JavaScript

console.log("Shop Stugotz script loaded.");
// Part B
const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector("#form-message");
const fullName = document.querySelector("#full-name");

function showContactMessage(event) {
    event.preventDefault();

    formMessage.textContent = `Thank yous, ${fullName.value}! This is a work in progress Paisan, so your inquiry was noted.`;

    contactForm.reset();
}

if (contactForm) {
    contactForm.addEventListener("submit", showContactMessage);
}
// Part C: Show and hide product lineup

const lineupButton = document.querySelector(".lineup-toggle");
const lineupDetails = document.querySelector("#lineup-details");

if (lineupButton && lineupDetails) {
    lineupButton.addEventListener("click", function () {
        lineupDetails.hidden = !lineupDetails.hidden;

        if (lineupDetails.hidden) {
            lineupButton.textContent = "Show product lineup";
            lineupButton.setAttribute("aria-expanded", "false");
        } else {
            lineupButton.textContent = "Hide product lineup";
            lineupButton.setAttribute("aria-expanded", "true");
        }
    });
}