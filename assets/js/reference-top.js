// Only request video bytes after the visitor opens the optional preview.
document.querySelectorAll(".reference-video").forEach((details) => {
  const video = details.querySelector("video[data-src]");
  if (!video) return;
  details.addEventListener("toggle", () => {
    if (details.open && !video.getAttribute("src")) video.src = video.dataset.src;
    if (!details.open) video.pause();
  });
});
