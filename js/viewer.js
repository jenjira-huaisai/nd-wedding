// Full-screen photo viewer shared by every gallery on the page.
// Usage: PhotoViewer.open(photos, index, triggerElement)
// photos: [{ src, thumb, alt }] (thumb is optional; src is the large photo)
(() => {
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const viewer = $("viewer");
  if (!viewer) return;

  const stage = $("viewer-stage");
  const img = $("viewer-img");
  const count = $("viewer-count");
  const strip = $("viewer-thumbs");
  const all = $("viewer-all");
  const btn = {
    grid: $("v-grid"), play: $("v-play"), zoomIn: $("v-zoom-in"), zoomOut: $("v-zoom-out"),
    full: $("v-full"), close: $("v-close"), prev: $("v-prev"), next: $("v-next")
  };

  const SLIDE_MS = 3500;
  const MAX_ZOOM = 4;
  let photos = [];
  let index = 0;
  let trigger = null;
  let timer = null;
  let scale = 1, tx = 0, ty = 0;

  // ---------- Building the thumbnails ----------
  function thumbButton(photo, i, onPick) {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `ภาพที่ ${i + 1}`);
    const t = document.createElement("img");
    t.src = photo.thumb || photo.src;
    t.alt = "";
    t.loading = "lazy";
    t.decoding = "async";
    b.append(t);
    b.addEventListener("click", () => onPick(i));
    return b;
  }
  function buildThumbs() {
    strip.replaceChildren(...photos.map((p, i) => thumbButton(p, i, i2 => { stopPlay(); show(i2); })));
    all.replaceChildren(...photos.map((p, i) => thumbButton(p, i, i2 => { setGrid(false); stopPlay(); show(i2); btn.grid.focus({ preventScroll: true }); })));
  }

  // ---------- Showing a photo ----------
  function show(i) {
    index = (i + photos.length) % photos.length;
    const p = photos[index];
    resetZoom();
    stage.classList.add("is-loading");
    img.onload = () => stage.classList.remove("is-loading");
    img.src = p.src;
    img.alt = p.alt || "";
    count.textContent = `${index + 1} / ${photos.length}`;
    [...strip.children].forEach((b, j) => b.toggleAttribute("aria-current", j === index));
    [...all.children].forEach((b, j) => b.toggleAttribute("aria-current", j === index));
    strip.children[index]?.scrollIntoView({ block: "nearest", inline: "center" });
    // Load the neighbours in the background so the next swipe is instant.
    [index + 1, index - 1].forEach(n => { const q = photos[(n + photos.length) % photos.length]; if (q) new Image().src = q.src; });
  }
  const next = () => show(index + 1);
  const prev = () => show(index - 1);

  // ---------- Open and close ----------
  function open(list, i = 0, from = null) {
    if (!list || !list.length) return;
    photos = list;
    trigger = from || document.activeElement;
    buildThumbs();
    setGrid(false);
    viewer.hidden = false;
    root.classList.add("viewer-open");
    show(i);
    btn.close.focus({ preventScroll: true });
  }
  function close() {
    stopPlay();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    viewer.hidden = true;
    root.classList.remove("viewer-open");
    img.removeAttribute("src");
    if (trigger && trigger.focus) trigger.focus({ preventScroll: true });
  }

  // ---------- Grid of all photos ----------
  function setGrid(on) {
    all.hidden = !on;
    btn.grid.setAttribute("aria-pressed", String(on));
    if (on) { stopPlay(); all.children[index]?.scrollIntoView({ block: "center" }); }
  }

  // ---------- Slideshow ----------
  function startPlay() {
    if (timer) return;
    setGrid(false);
    resetZoom();
    timer = setInterval(next, SLIDE_MS);
    btn.play.setAttribute("aria-pressed", "true");
    btn.play.setAttribute("aria-label", "หยุดสไลด์โชว์");
  }
  function stopPlay() {
    clearInterval(timer);
    timer = null;
    btn.play.setAttribute("aria-pressed", "false");
    btn.play.setAttribute("aria-label", "เล่นสไลด์โชว์");
  }

  // ---------- Zoom and pan ----------
  function clampPan() {
    const maxX = Math.max(0, (img.offsetWidth * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (img.offsetHeight * scale - stage.clientHeight) / 2);
    tx = Math.min(maxX, Math.max(-maxX, tx));
    ty = Math.min(maxY, Math.max(-maxY, ty));
  }
  function applyZoom() {
    clampPan();
    img.style.transform = scale === 1 ? "" : `translate(${tx}px, ${ty}px) scale(${scale})`;
    stage.classList.toggle("is-zoomed", scale > 1);
    btn.zoomOut.disabled = scale === 1;
    btn.zoomIn.disabled = scale >= MAX_ZOOM;
  }
  function setZoom(s) {
    scale = Math.min(MAX_ZOOM, Math.max(1, s));
    if (scale === 1) { tx = 0; ty = 0; }
    applyZoom();
  }
  function resetZoom() { scale = 1; tx = 0; ty = 0; applyZoom(); }

  // ---------- Touch, mouse and pen on the photo ----------
  // One finger: swipe to change photo, or drag to move a zoomed photo.
  // Two fingers: pinch to zoom. Double tap or double click: zoom in or out.
  const pointers = new Map();
  let gesture = null;
  let lastTap = 0;
  const dist = () => { const [a, b] = [...pointers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

  stage.addEventListener("pointerdown", e => {
    if (e.target.closest("button")) return;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stopPlay();
    if (pointers.size === 2) gesture = { type: "pinch", d: dist(), s: scale };
    else gesture = { type: scale > 1 ? "pan" : "swipe", x: e.clientX, y: e.clientY, tx, ty };
  });
  stage.addEventListener("pointermove", e => {
    if (!pointers.has(e.pointerId) || !gesture) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gesture.type === "pinch" && pointers.size === 2) setZoom(gesture.s * dist() / gesture.d);
    else if (gesture.type === "pan") { tx = gesture.tx + e.clientX - gesture.x; ty = gesture.ty + e.clientY - gesture.y; applyZoom(); }
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (!gesture) return;
    if (gesture.type === "swipe") {
      const dx = e.clientX - gesture.x, dy = e.clientY - gesture.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
        const now = Date.now();
        if (now - lastTap < 300) { setZoom(scale > 1 ? 1 : 2.5); lastTap = 0; } else lastTap = now;
      }
    }
    gesture = pointers.size ? { type: scale > 1 ? "pan" : "swipe", ...[...pointers.values()][0], tx, ty } : null;
  }
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);
  stage.addEventListener("wheel", e => {
    if (!e.ctrlKey && scale === 1) return; // plain scrolling does nothing; pinch on a trackpad zooms
    e.preventDefault();
    setZoom(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
  }, { passive: false });

  // ---------- Buttons ----------
  btn.prev.addEventListener("click", () => { stopPlay(); prev(); });
  btn.next.addEventListener("click", () => { stopPlay(); next(); });
  btn.close.addEventListener("click", close);
  btn.grid.addEventListener("click", () => setGrid(all.hidden));
  btn.play.addEventListener("click", () => (timer ? stopPlay() : startPlay()));
  btn.zoomIn.addEventListener("click", () => { stopPlay(); setZoom(scale < 2 ? 2 : scale + 1); });
  btn.zoomOut.addEventListener("click", () => setZoom(scale > 2 ? scale - 1 : 1));
  if (document.fullscreenEnabled) {
    btn.full.hidden = false;
    btn.full.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else viewer.requestFullscreen().catch(() => {});
    });
    document.addEventListener("fullscreenchange", () => {
      const on = Boolean(document.fullscreenElement);
      btn.full.setAttribute("aria-pressed", String(on));
      btn.full.setAttribute("aria-label", on ? "ออกจากเต็มจอ" : "เต็มจอ");
    });
  }

  // ---------- Keyboard ----------
  viewer.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); if (!all.hidden) setGrid(false); else close(); return; }
    if (e.key === "ArrowRight") { stopPlay(); next(); }
    else if (e.key === "ArrowLeft") { stopPlay(); prev(); }
    else if (e.key === "+" || e.key === "=") setZoom(scale + 1);
    else if (e.key === "-") setZoom(scale - 1);
    else if (e.key === "Tab") {
      // Keep keyboard focus inside the viewer while it is open.
      const items = [...viewer.querySelectorAll("button:not([hidden]):not(:disabled)")].filter(b => b.offsetParent !== null);
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener("resize", () => { if (!viewer.hidden) applyZoom(); });

  window.PhotoViewer = { open, close };
})();
