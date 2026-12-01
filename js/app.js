(() => {
  const films = window.FILMS;
  const $ = (s) => document.querySelector(s);
  const state = { genre: "All", q: "", sort: "curated" };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const secs = (d) => d.split(":").reduce((a, n) => a * 60 + +n, 0);
  const pretty = (d) => {
    const s = secs(d), h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
    return h ? `${h} h ${m} min` : `${m} min`;
  };
  const meta = (f) => [f.year, f.director, f.genre, pretty(f.duration)].filter(Boolean).map(esc).join(" · ");

  /* ---------- Hero ---------- */
  const featured = films[0];
  $("#heroBg").style.backgroundImage = `url("${featured.thumb}1280x720")`;
  $("#heroTitle").innerHTML = `${esc(featured.title)}${featured.titleEn ? `<span>${esc(featured.titleEn)}</span>` : ""}`;
  $("#heroMeta").textContent = [featured.year, featured.director, pretty(featured.duration)].filter(Boolean).join(" · ");
  $("#heroBlurb").textContent = featured.blurb || "";
  $("#heroPlay").addEventListener("click", () => (location.hash = `#/film/${featured.vimeoId}`));

  /* ---------- Filters ---------- */
  const genres = ["All", ...new Set(films.map((f) => f.genre))];
  $("#chips").innerHTML = genres
    .map((g) => `<button type="button" role="tab" class="chip" data-g="${esc(g)}">${esc(g)}<small>${g === "All" ? films.length : films.filter((f) => f.genre === g).length}</small></button>`)
    .join("");
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (b) { state.genre = b.dataset.g; render(); }
  });
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("#clear").addEventListener("click", () => { state.genre = "All"; state.q = ""; $("#q").value = ""; render(); });

  const sorters = {
    curated: () => 0,
    "year-asc": (a, b) => (a.year ?? 9999) - (b.year ?? 9999),
    "year-desc": (a, b) => (b.year ?? 0) - (a.year ?? 0),
    title: (a, b) => a.title.localeCompare(b.title, "es"),
    length: (a, b) => secs(b.duration) - secs(a.duration),
  };

  function render() {
    document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-selected", c.dataset.g === state.genre));
    const list = films
      .filter((f) => state.genre === "All" || f.genre === state.genre)
      .filter((f) => !state.q || [f.title, f.titleEn, f.director, f.year, f.genre, ...(f.tags || [])].join(" ").toLowerCase().includes(state.q))
      .sort(sorters[state.sort]);

    $("#count").textContent = films.length;
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map((f) => `
      <article class="card">
        <a href="#/film/${f.vimeoId}" class="card-link" aria-label="Watch ${esc(f.title)}">
          <div class="thumb">
            <img src="${f.thumb}640x360" srcset="${f.thumb}640x360 640w, ${f.thumb}1280x720 1280w" sizes="(max-width: 640px) 100vw, 400px" alt="" loading="lazy" width="640" height="360">
            <span class="dur">${esc(f.duration)}</span>
            <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
          </div>
          <div class="card-body">
            <p class="card-kicker">${esc(f.genre)}${f.year ? ` · ${f.year}` : ""}</p>
            <h3>${esc(f.title)}</h3>
            ${f.titleEn ? `<p class="card-en">${esc(f.titleEn)}</p>` : ""}
            ${f.director ? `<p class="card-dir">Dir. ${esc(f.director)}</p>` : ""}
          </div>
        </a>
      </article>`).join("");
  }

  /* ---------- Player (hash routed: #/film/<id>) ---------- */
  const dlg = $("#player"), frame = $("#pFrame");
  function openFilm(id) {
    const f = films.find((x) => x.vimeoId === id);
    if (!f) return;
    frame.src = `https://player.vimeo.com/video/${f.vimeoId}?h=${f.hash}&autoplay=1&title=0&byline=0&portrait=0&color=d7263d`;
    $("#pTitle").innerHTML = `${esc(f.title)}${f.titleEn ? ` <span>${esc(f.titleEn)}</span>` : ""}`;
    $("#pMeta").textContent = [f.year, f.director, f.genre, pretty(f.duration)].filter(Boolean).join(" · ");
    $("#pBlurb").textContent = f.blurb || "";
    $("#pVimeo").href = `https://vimeo.com/${f.vimeoId}`;
    document.title = `${f.title}: CubanMDb`;
    if (!dlg.open) dlg.showModal();
  }
  function closeFilm() {
    frame.src = "about:blank";
    document.title = "CubanMDb: The Cuban Movie Database";
    if (dlg.open) dlg.close();
  }
  function route() {
    const m = location.hash.match(/^#\/film\/(\d+)/);
    m ? openFilm(m[1]) : closeFilm();
  }
  const leave = () => { if (/^#\/film\//.test(location.hash)) history.pushState("", "", location.pathname + location.search); closeFilm(); };
  $("#pClose").addEventListener("click", leave);
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); leave(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) leave(); });
  $("#pShare").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(location.href); e.target.textContent = "Copied ✓"; }
    catch { e.target.textContent = "Copy failed"; }
    setTimeout(() => (e.target.textContent = "Copy link"), 1800);
  });
  window.addEventListener("hashchange", route);

  /* ---------- Structured data for search engines ---------- */
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "ItemList", name: "CubanMDb",
    itemListElement: films.map((f, i) => ({
      "@type": "ListItem", position: i + 1,
      item: {
        "@type": "Movie", name: f.title, alternateName: f.titleEn || undefined,
        dateCreated: f.year ? String(f.year) : undefined,
        director: f.director ? { "@type": "Person", name: f.director } : undefined,
        image: `${f.thumb}1280x720`, url: `https://cubanmdb.com/#/film/${f.vimeoId}`,
      },
    })),
  });
  document.head.appendChild(ld);

  render();
  route();
})();
