
"use strict";

const watchOptions = [
    {
        name: "Graphite Black",
        image: "img/ur-sort.svg"
    },
    {
        name: "Titanium Grey",
        image: "img/ur-graa.svg"
    },
    {
        name: "Forest Green",
        image: "img/ur-groen.svg"
    }
];

const imageContainer = document.querySelector("#watch-image-container");
const colorContainer = document.querySelector(".watch-color-options");

imageContainer.innerHTML = `
    <img src="${watchOptions[0].image}" alt="PULSE Core smartwatch">
`;

watchOptions.forEach(function(option) {
    colorContainer.innerHTML += `
        <div class="watch-color-option">
            <button class="watch-color-button" aria-pressed="false"></button>
            <p>${option.name}</p>
        </div>
    `;
});

const allColorButtons = document.querySelectorAll(".watch-color-button");

allColorButtons.forEach(function(button, index) {
    button.addEventListener("click", function() {

        allColorButtons.forEach(function(button) {
            button.classList.remove("is-selected");
            button.setAttribute("aria-pressed", "false");
        });

        button.classList.add("is-selected");
        button.setAttribute("aria-pressed", "true");

        imageContainer.innerHTML = `
            <img src="${watchOptions[index].image}" alt="PULSE Core smartwatch">
        `;
    });
});