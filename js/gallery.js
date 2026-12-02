// Photo-book grids. Every element with data-gallery="<name>" shows the photos listed under that
// name in js/config.js. Each row fills the full width and every photo keeps its own shape.
// On phones a grid shows its first rows and a "ดูทั้งหมด" button for the rest.
(() => {
  const config = window.WEDDING_CONFIG;
  const PHONE = 520;          // container width below which phone sizes are used
  const ROWS_ON_PHONE = 3;    // rows shown before "ดูทั้งหมด"

  function rowHeight(width) { return width < PHONE ? 150 : width < 900 ? 190 : 240; }

  // Split photos into rows that fill the width. The number of rows comes from how wide all
  // photos would be at the target height; the photos are then shared out evenly, so every row
  // is full and no photo is left alone at the end.
  function buildRows(photos, width) {
    const total = photos.reduce((s, p) => s + p.ratio, 0);
    let count = Math.max(1, Math.round(total * rowHeight(width) / width));
    count = Math.min(count, Math.ceil(photos.length / 2)); // at least two photos a row
    const share = total / count;
    const rows = [[]];
    let sum = 0;
    photos.forEach((p, i) => {
      const row = rows[rows.length - 1];
      // Start a new row when this photo sits more than half past the current row's share.
      if (row.length && rows.length < count && sum + p.ratio / 2 > share * rows.length) rows.push([]);
      rows[rows.length - 1].push(i);
      sum += p.ratio;
    });
    // A row with a single photo joins its neighbour.
    for (let r = rows.length - 1; r >= 0 && rows.length > 1; r--) {
      if (rows[r].length === 1) { const [i] = rows.splice(r, 1)[0]; r > 0 ? rows[r - 1].push(i) : rows[0].unshift(i); }
    }
    return rows;
  }

  function initGrid(grid) {
    const photos = (config[grid.dataset.gallery] || []).map(p => ({ ...p, ratio: p.width / p.height }));
    const section = grid.closest("section");
    if (!photos.length) { if (section) section.hidden = true; return; }

    const more = grid.nextElementSibling && grid.nextElementSibling.classList.contains("jg-more") ? grid.nextElementSibling : null;
    const moreBtn = more && more.querySelector("button");
    const label = grid.getAttribute("aria-label") || "ภาพ";
    let expanded = false;
    let lastWidth = 0;

    function tile(i) {
      const p = photos[i];
      const b = document.createElement("button");
      b.type = "button";
      b.className = "jg-tile";
      b.setAttribute("aria-label", `${label} ภาพที่ ${i + 1} จาก ${photos.length} ดูขนาดใหญ่`);
      const img = document.createElement("img");
      img.src = p.thumb || p.src;
      img.alt = p.alt || "";
      img.width = p.width;
      img.height = p.height;
      img.loading = "lazy";
      img.decoding = "async";
      if (img.complete) b.classList.add("is-loaded");
      else img.addEventListener("load", () => b.classList.add("is-loaded"), { once: true });
      b.append(img);
      b.addEventListener("click", () => window.PhotoViewer.open(photos, i, b));
      return b;
    }

    function layout() {
      const width = grid.clientWidth;
      if (!width || width === lastWidth) return;
      lastWidth = width;
      const phone = width < PHONE;
      const gap = phone ? 6 : 10;
      const rows = buildRows(photos, width);
      // Only fold the grid when more than one extra row would be hidden.
      const limit = phone && !expanded && rows.length > ROWS_ON_PHONE + 1 ? ROWS_ON_PHONE : Infinity;

      const frag = document.createDocumentFragment();
      rows.forEach((row, r) => {
        const sum = row.reduce((s, i) => s + photos[i].ratio, 0);
        const h = (width - gap * (row.length - 1)) / sum;
        const line = document.createElement("div");
        line.className = "jg-row";
        line.style.gap = gap + "px";
        line.hidden = r >= limit;
        row.forEach(i => {
          const t = tile(i);
          t.style.width = (photos[i].ratio * h) + "px";
          t.style.height = h + "px";
          line.append(t);
        });
        frag.append(line);
      });
      grid.style.gap = gap + "px";
      grid.replaceChildren(frag);
      if (more) more.hidden = rows.length <= limit;
    }

    if (moreBtn) {
      const total = moreBtn.querySelector("[data-total]");
      if (total) total.textContent = photos.length;
      moreBtn.addEventListener("click", () => {
        expanded = true;
        grid.querySelectorAll(".jg-row[hidden]").forEach(row => { row.hidden = false; });
        more.hidden = true;
        // Move keyboard focus to the first newly shown photo.
        const firstNew = grid.querySelectorAll(".jg-row")[ROWS_ON_PHONE];
        if (firstNew) firstNew.querySelector(".jg-tile").focus({ preventScroll: true });
      });
    }

    layout();
    if ("ResizeObserver" in window) new ResizeObserver(layout).observe(grid);
    else addEventListener("resize", layout);
  }

  document.querySelectorAll("[data-gallery]").forEach(initGrid);
})();
