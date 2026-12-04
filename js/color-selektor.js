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


const watchImage = document.createElement("img");
watchImage.src = watchOptions[0].image;
imageContainer.appendChild(watchImage);


watchOptions.forEach(function(option) {

    const colorOption = document.createElement("div");
    const colorButton = document.createElement("button");
    const colorName = document.createElement("p");

    colorOption.classList.add("watch-color-option");
    colorButton.classList.add("watch-color-button");


    colorButton.addEventListener("click", function() {

        const allColorButtons = document.querySelectorAll(".watch-color-button");

        allColorButtons.forEach(function(button) {
            button.classList.remove("is-selected");
            button.setAttribute("aria-pressed", "false");
        });

        colorButton.classList.add("is-selected");
        colorButton.setAttribute("aria-pressed", "true");

        watchImage.src = option.image;
    });

    colorName.textContent = option.name;

    colorButton.setAttribute("aria-pressed", "false");

    colorOption.appendChild(colorButton);
    colorOption.appendChild(colorName);

    colorContainer.appendChild(colorOption);
});