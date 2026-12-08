"use strict";

const cards = document.querySelectorAll(".feature-card");
const buttons = document.querySelectorAll(".features-navigation button");
const track = document.querySelector(".feature-carousel");

track.addEventListener("scroll", function() {

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    const firstCard = cards[0].getBoundingClientRect();
    const secondCard = cards[1].getBoundingClientRect();
    const thirdCard = cards[2].getBoundingClientRect();
    const fourthCard = cards[3].getBoundingClientRect();

    buttons.forEach(function(button) {
        button.setAttribute("aria-current", "false");
    });

    if (fourthCard.left <= trackCenter) {
        buttons[3].setAttribute("aria-current", "true");

    } else if (thirdCard.left <= trackCenter) {
        buttons[2].setAttribute("aria-current", "true");

    } else if (secondCard.left <= trackCenter) {
        buttons[1].setAttribute("aria-current", "true");

    } else {
        buttons[0].setAttribute("aria-current", "true");
    }

});