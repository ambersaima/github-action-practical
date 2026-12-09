
// GitHub Actions Practical - JavaScript

// Get Started Button
const startButton = document.querySelector("button");

startButton.addEventListener("click", function () {
    alert("Welcome to GitHub Actions Practical!");
});

// Navigation functionality
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Navigating to: " + link.textContent);
    });
});

// Workflow cards interaction
const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        const heading = card.querySelector("h3").textContent;
        alert("You selected: " + heading);
    });
});

// Welcome message
console.log("GitHub Actions Practical Project Loaded Successfully!!");
