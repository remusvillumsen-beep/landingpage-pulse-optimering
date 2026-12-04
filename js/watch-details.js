"use strict";

let valgtKategori = "body";
let kort = categories[valgtKategori].cards;
let kortContainer = document.getElementById("kort-container");

let kortHTML = "";

kort.forEach(function(kort) {
    kortHTML += `
        <div class="funktion-kort">
            <h4>${kort.title}</h4>
            <h5>${kort.subtitle}</h5>
            <p>${kort.description}</p>
            <img src="${kort.image}" alt="${kort.title}">
        </div>
    `;
});
kortContainer.innerHTML = kortHTML;

let bodyKnap = document.getElementById("body");
let trainingKnap = document.getElementById("training");
let smartKnap = document.getElementById("smart");
let designKnap = document.getElementById("design");