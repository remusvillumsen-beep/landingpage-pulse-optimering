"use strict";

let valgtKategori = "body";
let kort = categories[valgtKategori].cards;
let kortContainer = document.getElementById("kort-container");

let kortHTML = "";

kort.forEach(function(kort) {
    kortHTML += `
        <div class="kort">
            <h2>${kort.title}</h2>
            <h3>${kort.subtitle}</h3>
            <p>${kort.description}</p>
            <img src="${kort.image}" alt="${kort.title}">
        </div>
    `;
});

kortContainer.innerHTML = kortHTML;