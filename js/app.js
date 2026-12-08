(function () {
  "use strict";

  var ARTISTS = window.ARTISTS || [];
  var SLOTS = Math.max(window.DEX_SLOTS || 0, ARTISTS.length);
  var $ = function (id) { return document.getElementById(id); };
  var mobile = window.matchMedia("(max-width: 860px)");
  var current = -1;

  var pad = function (n) { return "#" + String(n).padStart(3, "0"); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var totalVideos = ARTISTS.reduce(function (t, a) { return t + (a.videos || []).length; }, 0);

  /* ---------- Griglia ---------- */
  var grid = $("grid");
  function buildGrid() {
    var html = "";
    for (var i = 0; i < SLOTS; i++) {
      var a = ARTISTS[i];
      if (a) {
        html += '<li><button class="tile" role="option" aria-selected="false" data-i="' + i + '" title="' + esc(a.name) + '">' +
          '<span class="tile__num">' + pad(i + 1) + "</span>" +
          '<span class="tile__badge" title="Video">' + (a.videos || []).length + "</span>" +
          '<img src="' + esc(a.spriteStatic || a.sprite) + '" alt="" loading="lazy" decoding="async">' +
          '<span class="tile__name">' + esc(a.name) + "</span></button></li>";
      } else {
        html += '<li><div class="tile tile--locked" aria-hidden="true">' +
          '<span class="tile__num">' + pad(i + 1) + "</span>" +
          '<img src="assets/brand/logo.png" alt="" loading="lazy">' +
          '<span class="tile__name">???</span></div></li>';
      }
    }
    grid.innerHTML = html;
  }

  grid.addEventListener("click", function (e) {
    var t = e.target.closest("button.tile");
    if (t) select(+t.dataset.i, true);
  });

  /* frecce per muoversi nella griglia */
  grid.addEventListener("keydown", function (e) {
    var t = e.target.closest("button.tile");
    if (!t) return;
    var tiles = Array.prototype.slice.call(grid.querySelectorAll("li:not([hidden]) button.tile"));
    var cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    var i = tiles.indexOf(t), n = i;
    if (e.key === "ArrowRight") n = i + 1;
    else if (e.key === "ArrowLeft") n = i - 1;
    else if (e.key === "ArrowDown") n = i + cols;
    else if (e.key === "ArrowUp") n = i - cols;
    else return;
    e.preventDefault();
    if (tiles[n]) tiles[n].focus();
  });

  /* ---------- Ricerca / casuale ---------- */
  $("search").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase();
    grid.classList.toggle("is-filtering", !!q);
    grid.querySelectorAll("button.tile").forEach(function (b) {
      var a = ARTISTS[+b.dataset.i];
      var hay = (a.name + " " + (a.types || []).join(" ") + " " + (a.videos || []).map(function (v) { return v.title; }).join(" ")).toLowerCase();
      b.parentNode.hidden = q && hay.indexOf(q) === -1;
    });
  });
  $("randomBtn").addEventListener("click", function () {
    if (!ARTISTS.length) return;
    var n = ARTISTS.length === 1 ? 0 : (current + 1 + Math.floor(Math.random() * (ARTISTS.length - 1))) % ARTISTS.length;
    select(n, true);
  });

  /* ---------- Radar statistiche ---------- */
  function radar(stats) {
    var keys = Object.keys(stats || {});
    if (keys.length < 3) return "";
    var cx = 100, cy = 92, R = 62, n = keys.length;
    var pt = function (k, r) {
      var a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };
    var ring = function (r) { return keys.map(function (_, k) { return pt(k, r).join(","); }).join(" "); };
    var s = '<svg viewBox="0 0 200 184">';
    [1, 0.66, 0.33].forEach(function (f) {
      s += '<polygon points="' + ring(R * f) + '" fill="rgba(255,255,255,' + (f === 1 ? ".28" : ".12") + ')" stroke="rgba(0,0,0,.35)" stroke-width="1"/>';
    });
    keys.forEach(function (_, k) { var p = pt(k, R); s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="rgba(0,0,0,.25)"/>'; });
    var poly = keys.map(function (key, k) { return pt(k, (R * Math.min(100, stats[key])) / 100).join(","); }).join(" ");
    s += '<polygon points="' + poly + '" fill="rgba(17,17,17,.82)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>';
    keys.forEach(function (key, k) {
      var p = pt(k, R + 18);
      s += '<text x="' + p[0] + '" y="' + (p[1] - 2) + '" text-anchor="middle">' + esc(key) + "</text>" +
           '<text class="val" x="' + p[0] + '" y="' + (p[1] + 9) + '" text-anchor="middle">' + stats[key] + "</text>";
    });
    return s + "</svg>";
  }

  /* ---------- Scheda artista ---------- */
  function renderCard(a, i) {
    $("cardEmpty").hidden = true;
    var inner = $("cardInner");
    inner.hidden = false;
    inner.style.animation = "none"; void inner.offsetWidth; inner.style.animation = "";

    var vids = a.videos || [];
    $("cNum").textContent = pad(i + 1) + " · Artista";
    $("cVideos").textContent = vids.length + (vids.length === 1 ? " video" : " video");
    $("cName").textContent = a.name;
    $("cTypes").innerHTML = (a.types || []).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("");
    var h = $("cHandle");
    h.textContent = a.handle || "";
    h.hidden = !a.handle;
    if (a.links && a.links.youtube) h.href = a.links.youtube;
    var sp = $("cSprite");
    sp.src = a.sprite; sp.alt = "Sprite di " + a.name;
    $("cStats").innerHTML = radar(a.stats);

    $("cVideoList").innerHTML = vids.map(function (v, k) {
      return '<button class="vcard" data-v="' + k + '">' +
        '<div class="vcard__thumb"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy" decoding="async">' +
        '<span class="vcard__play">▶</span></div>' +
        '<div class="vcard__body"><span class="vcard__icon">' + (k + 1) + "</span><div>" +
        '<div class="vcard__title">' + esc(v.title) + "</div>" +
        '<div class="vcard__sub">' + esc(["Videoclip", v.project].filter(Boolean).join(" · ")) + "</div></div></div></button>";
    }).join("") || '<p class="vcard__sub">Nessun video ancora.</p>';

    var facts = [
      ["Numero", pad(i + 1)],
      ["Video nell'archivio", vids.length],
      ["Genere", (a.types || []).join(", ") || "—"]
    ];
    var projects = vids.map(function (v) { return v.project; }).filter(function (p, k, arr) { return p && arr.indexOf(p) === k; });
    if (projects.length) facts.push(["Progetto", projects.join(", ")]);
    if (a.handle) facts.push(["Canale", a.handle]);
    $("cInfo").innerHTML = (a.bio ? "<p>" + esc(a.bio) + "</p>" : "") +
      '<div class="facts">' + facts.map(function (f) { return '<div class="fact"><span>' + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>";

    $("cPhotos").innerHTML = (a.photos || []).map(function (p) {
      return '<img src="' + esc(p) + '" alt="' + esc(a.name) + '" loading="lazy" decoding="async">';
    }).join("") || '<p class="vcard__sub">Nessuna foto.</p>';

    var ch = $("cChannel");
    var yt = (a.links && a.links.youtube) || (vids[0] && "https://www.youtube.com/watch?v=" + vids[0].id);
    ch.hidden = !yt;
    if (yt) ch.href = yt;

    var many = ARTISTS.length > 1;
    $("prevBtn").hidden = $("nextBtn").hidden = !many;
    showTab("videos");
  }

  $("cVideoList").addEventListener("click", function (e) {
    var card = e.target.closest(".vcard");
    if (!card || card.classList.contains("vcard--playing")) return;
    var v = ARTISTS[current].videos[+card.dataset.v];
    // ferma eventuali altri video in riproduzione
    $("cVideoList").querySelectorAll(".vcard--playing").forEach(function () { renderCard(ARTISTS[current], current); });
    card = $("cVideoList").querySelector('[data-v="' + card.dataset.v + '"]');
    card.classList.add("vcard--playing");
    card.querySelector(".vcard__thumb").outerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0&playsinline=1" title="' + esc(v.title) +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });

  /* Tabs */
  function showTab(name) {
    document.querySelectorAll(".tab").forEach(function (t) {
      var on = t.dataset.tab === name;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on);
    });
    document.querySelectorAll(".panel").forEach(function (p) { p.classList.toggle("is-active", p.dataset.panel === name); });
  }
  document.querySelector(".tabs").addEventListener("click", function (e) {
    var t = e.target.closest(".tab");
    if (t) showTab(t.dataset.tab);
  });

  /* ---------- Selezione ---------- */
  function select(i, open) {
    var a = ARTISTS[i];
    if (!a) return;
    current = i;
    grid.querySelectorAll("button.tile").forEach(function (b) { b.setAttribute("aria-selected", +b.dataset.i === i); });
    renderCard(a, i);
    if (location.hash.slice(1) !== a.slug) history.replaceState(null, "", "#" + a.slug);
    if (open && mobile.matches) openSheet();
  }
  function step(d) { select((current + d + ARTISTS.length) % ARTISTS.length, false); }
  $("prevBtn").addEventListener("click", function () { step(-1); });
  $("nextBtn").addEventListener("click", function () { step(1); });

  /* Foglio mobile */
  function openSheet() { document.body.classList.add("sheet-open"); $("card").scrollTop = 0; }
  function closeSheet() {
    document.body.classList.remove("sheet-open");
    // ferma il video
    if ($("cVideoList").querySelector("iframe")) renderCard(ARTISTS[current], current);
  }
  $("cardClose").addEventListener("click", closeSheet);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("sheet-open")) closeSheet();
    if (e.target.tagName === "INPUT") return;
    if (!mobile.matches && (e.key === "[" || e.key === "]")) step(e.key === "]" ? 1 : -1);
  });

  /* ---------- Avvio ---------- */
  buildGrid();
  var nArt = ARTISTS.length;
  $("topCount").textContent = nArt + (nArt === 1 ? " artista" : " artisti") + " · " + totalVideos + " video";
  $("progText").textContent = nArt + " / " + SLOTS;
  requestAnimationFrame(function () { $("progBar").style.width = (SLOTS ? (nArt / SLOTS) * 100 : 0) + "%"; });

  function fromHash() {
    var slug = decodeURIComponent(location.hash.slice(1));
    var i = ARTISTS.findIndex(function (a) { return a.slug === slug; });
    return i;
  }
  var start = fromHash();
  if (start >= 0) select(start, true);
  else if (!mobile.matches && nArt) select(0, false);
  window.addEventListener("hashchange", function () { var i = fromHash(); if (i >= 0 && i !== current) select(i, true); });
})();
