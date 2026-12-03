"use strict";

const tabs = [...document.querySelectorAll("[data-estate-filter]")];
const areas = document.querySelector("#estate-area");
const cards = [...document.querySelectorAll(".listing")];
const count = document.querySelector("#estate-count");
const empty = document.querySelector("#estate-empty");
const reset = document.querySelectorAll("[data-estate-reset]");
let offer = "all";
function update() {
  let total = 0;
  cards.forEach((card) => {
    const visible = (offer === "all" || offer === card.dataset.offer) &&
      (areas.value === "all" || areas.value === card.dataset.area);
    card.hidden = !visible;
    if (visible) total += 1;
  });
  tabs.forEach((tab) => tab.setAttribute("aria-pressed", String(tab.dataset.estateFilter === offer)));
  count.textContent = total + " " + count.dataset.label;
  empty.hidden = total !== 0;
}
tabs.forEach((tab) => tab.addEventListener("click", () => { offer = tab.dataset.estateFilter; update(); }));
areas.addEventListener("change", update);
reset.forEach((button) => button.addEventListener("click", () => {
  offer = "all"; areas.value = "all"; update();
  if (button.closest("#estate-empty")) tabs[0].focus();
}));
update();

const dialog = document.querySelector("#object-detail");
const dialogImage = dialog.querySelector(".dialog-image");
const dialogTitle = dialog.querySelector("h2");
const dialogLocation = dialog.querySelector(".location");
const dialogDescription = dialog.querySelector(".listing-desc");
const dialogFacts = dialog.querySelector(".facts");
const dialogPrice = dialog.querySelector(".price");
const visit = dialog.querySelector("[data-estate-visit]");
const select = document.querySelector("#estate-topic");
const form = document.querySelector("#estate-form");
const status = document.querySelector("#estate-status");
const mobileMenu = document.querySelector(".head-phone");
let previous = null;
cards.forEach(card => {
  const button = card.querySelector("[data-estate-detail]");
  button.addEventListener("click", () => {
    previous = button;
    const image = card.querySelector("img");
    dialogImage.src = image.currentSrc || image.src;
    dialogImage.alt = image.alt;
    dialogTitle.textContent = card.querySelector("h3").textContent;
    dialogLocation.textContent = card.querySelector(".location").textContent;
    dialogDescription.textContent = card.querySelector(".listing-desc").textContent;
    dialogFacts.replaceChildren(...[...card.querySelectorAll(".facts span")].map(fact => fact.cloneNode(true)));
    dialogPrice.textContent = card.querySelector(".price").textContent;
    visit.dataset.estateVisit = card.id;
    dialog.showModal();
  });
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
dialog.addEventListener("close", () => { if (previous) previous.focus({preventScroll:true}); previous = null; });
visit.addEventListener("click", () => {
  select.value = visit.dataset.estateVisit;
  previous = null;
  dialog.close();
  form.querySelector("input").focus({preventScroll:true});
  form.closest("#lead").scrollIntoView();
});
mobileMenu.addEventListener("click", event => { if (event.target.closest("a")) mobileMenu.open = false; });
form.addEventListener("submit", event => {
  event.preventDefault();
  status.hidden = false;
  form.reset();
});
form.addEventListener("input", () => { status.hidden = true; });

form.querySelector("fieldset").disabled = false;

const video = document.querySelector("#estate-video");
const videoToggle = document.querySelector(".hero-video-toggle");
videoToggle.hidden = false;
videoToggle.addEventListener("click", () => {
  const opening = video.hidden;
  videoToggle.setAttribute("aria-expanded", String(opening));
  videoToggle.textContent = opening ? videoToggle.dataset.closeLabel : videoToggle.dataset.openLabel;
  if (opening) {
    if (!video.hasAttribute("src")) video.src = video.dataset.src;
    video.hidden = false;
    video.play().catch(() => { /* Keep explicit playback controls available. */ });
  } else {
    video.pause();
    video.hidden = true;
  }
});
