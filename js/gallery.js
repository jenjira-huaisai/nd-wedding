(() => {
  const photos = window.WEDDING_CONFIG.gallery || [];
  const section = document.getElementById("gallery");
  const track = document.getElementById("gallery-track");
  const count = document.getElementById("gallery-count");
  if (!photos.length) { section.hidden = true; return; }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = n => String(n).padStart(2, "0");
  const total = photos.length;

  photos.forEach((photo, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slide";
    btn.setAttribute("aria-label", `ดูภาพที่ ${i + 1} ขนาดใหญ่`);
    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    btn.append(img);
    btn.addEventListener("click", () => {
      if (i !== active) { go(i); return; } // first tap centers, second opens
      window.PhotoViewer.open(photos, i, btn);
    });
    track.append(btn);
  });
  const slides = [...track.children];

  let active = 0;
  function centerOf(el) { return el.offsetLeft + el.offsetWidth / 2; }
  function nearest() {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    slides.forEach((s, i) => { if (Math.abs(centerOf(s) - mid) < Math.abs(centerOf(slides[best]) - mid)) best = i; });
    return best;
  }
  function setActive(i) {
    active = i;
    slides.forEach((s, j) => s.classList.toggle("is-active", j === i));
    count.textContent = `${pad(i + 1)} / ${pad(total)}`;
  }
  function go(i) {
    i = (i + total) % total;
    const s = slides[i];
    track.scrollTo({ left: centerOf(s) - track.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
    setActive(i);
  }

  let raf = 0;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => setActive(nearest()));
  }, { passive: true });
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  });
  document.getElementById("gallery-prev").addEventListener("click", () => go(active - 1));
  document.getElementById("gallery-next").addEventListener("click", () => go(active + 1));
  setActive(0);
  addEventListener("load", () => go(0), { once: true });

})();
