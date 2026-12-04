let valgtKategori = "body";
let valgtKort = 0;

let kortContainer = document.getElementById("kort-container");

let bodyKnap = document.getElementById("body");
let trainingKnap = document.getElementById("training");
let smartKnap = document.getElementById("smart");
let designKnap = document.getElementById("design");

function visKort() {
    let kort = categories[valgtKategori].cards;
    let aktivtKort = kort[valgtKort];

   kortContainer.innerHTML = `
    <div class="funktion-kort">
        <img src="${aktivtKort.image}" alt="${aktivtKort.title}">

        <div class="kort-indhold">
            <div class="kort-top">
                <span class="kategori-label">${categories[valgtKategori].title}</span>
                <span class="kort-nummer">${valgtKort + 1}/${kort.length}</span>
            </div>

            <h4>${aktivtKort.title}</h4>
            <h5>${aktivtKort.subtitle}</h5>
            <p>${aktivtKort.description}</p>

            <div class="kort-fordel">
                <h6>♡ Derfor burde du vælge dette ur</h6>
                <p>${aktivtKort.benefit}</p>
            </div>
        </div>
    </div>

    <div class="kort-navigation">
        <button id="forrigeKort">‹</button>
        <div class="kort-prikker">
            ${kort.map((element, index) => `
                <span class="${index === valgtKort ? "aktiv-prik" : ""}"></span>
            `).join("")}
        </div>
        <button id="naesteKort">›</button>
    </div>
`;

    let forrigeKnap = document.getElementById("forrigeKort");
    let naesteKnap = document.getElementById("naesteKort");

    forrigeKnap.addEventListener("click", function() {
        if (valgtKort > 0) {
            valgtKort--;
            visKort();
        }
    });

    naesteKnap.addEventListener("click", function() {
        if (valgtKort < kort.length - 1) {
            valgtKort++;
            visKort();
        }
    });

    markerValgtKnap();
}

function markerValgtKnap() {
    bodyKnap.classList.remove("active");
    trainingKnap.classList.remove("active");
    smartKnap.classList.remove("active");
    designKnap.classList.remove("active");

    if (valgtKategori === "body") {
        bodyKnap.classList.add("active");
    } else if (valgtKategori === "training") {
        trainingKnap.classList.add("active");
    } else if (valgtKategori === "smart") {
        smartKnap.classList.add("active");
    } else if (valgtKategori === "design") {
        designKnap.classList.add("active");
    }
}

bodyKnap.addEventListener("click", function() {
    valgtKategori = "body";
    valgtKort = 0;
    visKort();
});

trainingKnap.addEventListener("click", function() {
    valgtKategori = "training";
    valgtKort = 0;
    visKort();
});

smartKnap.addEventListener("click", function() {
    valgtKategori = "smart";
    valgtKort = 0;
    visKort();
});

designKnap.addEventListener("click", function() {
    valgtKategori = "design";
    valgtKort = 0;
    visKort();
});

visKort();