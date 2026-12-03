(() => {
  const section = document.querySelector('.nd-motion-hero');
  if (!section) return;
  const video = section.querySelector('.nd-motion-layer video');
  const control = section.querySelector('.nd-motion-toggle');
  if (!video || !control) return;
  const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)');
  const net = navigator.connection;
  let inView = false, manuallyPaused = false, manuallyStarted = false, attempting = false;
  function showState() {
    control.textContent = video.paused ? control.dataset.play : control.dataset.pause;
  }
  function play() {
    if (attempting || !video.paused) return;
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.muted = true;
    attempting = true;
    video.play().catch(() => {
      showState();
    }).finally(() => { attempting = false; });
  }
  function auto() {
    if (!inView || document.hidden || manuallyPaused) {
      video.pause();
      return;
    }
    if (!manuallyStarted && (prefersStill.matches || net?.saveData || ['slow-2g','2g'].includes(net?.effectiveType))) return;
    play();
  }
  function ready() {
    if (!video.paused && video.currentTime >= 0) video.classList.add('nd-motion-ready');
  }
  video.addEventListener('playing', () => {
    if ('requestVideoFrameCallback' in video) video.requestVideoFrameCallback(ready);
    else ready();
    showState();
  });
  video.addEventListener('pause', showState);
  video.addEventListener('error', () => {
    video.classList.remove('nd-motion-ready');
    video.removeAttribute('src');
    showState();
  });
  control.addEventListener('click', () => {
    if (!video.paused) {
      manuallyPaused = true;
      video.pause();
    } else {
      manuallyPaused = false;
      manuallyStarted = true;
      play();
    }
  });
  control.hidden = false;
  prefersStill.addEventListener?.('change', () => {
    if (prefersStill.matches && !manuallyStarted) {
      video.pause();
      video.classList.remove('nd-motion-ready');
    } else auto();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      auto();
    }, {threshold:.08}).observe(section);
  } else {
    inView = true;
    auto();
  }
  document.addEventListener('visibilitychange', auto);
})();
