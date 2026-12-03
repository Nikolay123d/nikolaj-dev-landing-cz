"use strict";

const gallery = document.querySelector("[data-promo-gallery]");
if (gallery) {
  const slides = [...gallery.querySelectorAll("[data-promo-slide]")];
  const buttons = [...gallery.querySelectorAll("[data-promo-go]")];

  if (slides.length === buttons.length && slides.length > 1) {
    const controls = gallery.querySelector("[data-promo-controls]");
    controls.hidden = false;
    const select = (index) => {
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === index ? "true" : "false"));
    };
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => select(index));
      button.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const next = (index + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
        select(next);
        buttons[next].focus();
      });
    });
  }
}
