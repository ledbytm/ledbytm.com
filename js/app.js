(function () {
  "use strict";

  /* Artisti ordinati per numero; chi non ha "number" prende la prima casella libera */
  var ARTISTS = (window.ARTISTS || []).slice();
  var used = {};
  var hasNum = function (a) { return typeof a.number === "number" && a.number >= 0; };
  ARTISTS.forEach(function (a) { if (hasNum(a)) used[a.number] = true; });
  var free = 0;
  ARTISTS.forEach(function (a) { if (!hasNum(a)) { while (used[free]) free++; a.number = free; used[free] = true; } });
  ARTISTS.sort(function (a, b) { return a.number - b.number; });
  /* video in ordine di uscita */
  ARTISTS.forEach(function (a) {
    a.videos = (a.videos || []).slice().sort(function (x, y) { return String(x.date || "").localeCompare(String(y.date || "")); });
  });

  /* caselle della griglia: i numeri degli artisti e quelli ancora da sbloccare (js/artists.js), in ordine */
  var taken = {};
  ARTISTS.forEach(function (a) { taken[a.number] = true; });
  var NUMS = ARTISTS.map(function (a) { return a.number; })
    .concat((window.LOCKED || []).filter(function (n) { return !taken[n]; }))
    .sort(function (a, b) { return a - b; });
  var $ = function (id) { return document.getElementById(id); };
  var mobile = window.matchMedia("(max-width: 860px)");
  var current = -1;

  var pad = function (n) { return String(n).padStart(3, "0"); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var fmtDate = function (d) {
    if (!d) return "";
    var p = d.split("-");
    var dt = new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1);
    return dt.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  };

  /* visualizzazioni (js/views.js) */
  var VIEWS = window.VIEWS || {};
  var viewsOf = function (v) { return VIEWS[v.id] || 0; };
  var sumViews = function (vids) { return vids.reduce(function (t, v) { return t + viewsOf(v); }, 0); };
  var compact = new Intl.NumberFormat("it-IT", { notation: "compact", maximumFractionDigits: 1 });
  var fmtViews = function (n) { return compact.format(n); };

  /* ---------- Griglia ---------- */
  var grid = $("grid");
  function buildGrid() {
    var byNum = {};
    ARTISTS.forEach(function (a, i) { byNum[a.number] = i; });
    var html = "";
    NUMS.forEach(function (n) {
      var i = byNum[n], a = ARTISTS[i];
      if (a) {
        html += '<li><button class="tile" role="option" aria-selected="false" data-i="' + i + '" title="' + esc(a.name) + '">' +
          '<span class="tile__head"><span class="tile__num">' + pad(n) + '</span><span class="tile__name">' + esc(a.name) + "</span></span>" +
          '<span class="tile__badge" title="Video">' + a.videos.length + "</span>" +
          ((a.spriteStatic || a.sprite)
            ? '<img src="' + esc(a.spriteStatic || a.sprite) + '" alt="" loading="lazy" decoding="async">'
            : (window.silhouetteSVG ? window.silhouetteSVG(n) : "")) +
          "</button></li>";
      } else {
        /* casella bloccata: sagoma (dallo sprite già "oscurato", se c'è) che ogni tanto glitcha */
        var teaser = (window.TEASERS || {})[n];
        html += '<li><div class="tile tile--locked" aria-hidden="true" style="--d:' + ((n * 1.7) % 6).toFixed(1) + 's">' +
          '<span class="tile__head"><span class="tile__num">' + pad(n) + '</span><span class="tile__name">???</span></span>' +
          (teaser
            ? '<img class="tile__teaser" src="' + esc(teaser) + '" alt="" loading="lazy" decoding="async">'
            : (window.silhouetteSVG ? window.silhouetteSVG(n) : "")) +
          '<span class="tile__soon">Soon</span>' +
          "</div></li>";
      }
    });
    grid.innerHTML = html;
  }

  grid.addEventListener("click", function (e) {
    var t = e.target.closest("button.tile");
    if (t) select(+t.dataset.i, true, true);
  });

  /* frecce per muoversi tra gli artisti */
  grid.addEventListener("keydown", function (e) {
    var t = e.target.closest("button.tile");
    if (!t) return;
    var tiles = Array.prototype.slice.call(grid.querySelectorAll("li:not([hidden]) button.tile"));
    var i = tiles.indexOf(t), n = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = i + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = i - 1;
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
      var hay = (a.name + " " + a.videos.map(function (v) { return v.title; }).join(" ")).toLowerCase();
      b.parentNode.hidden = q && hay.indexOf(q) === -1;
    });
  });
  $("randomBtn").addEventListener("click", function () {
    if (!ARTISTS.length) return;
    var n = ARTISTS.length === 1 ? 0 : (current + 1 + Math.floor(Math.random() * (ARTISTS.length - 1))) % ARTISTS.length;
    select(n, true, true);
  });

  /* ---------- Scheda artista ---------- */
  function videoCard(v, k) {
    /* riga 1: data · visualizzazioni; riga 2: chi ha prodotto il beat */
    var sub = [v.date ? "<span>" + esc(fmtDate(v.date)) + "</span>" : "",
      viewsOf(v) ? "<b>" + esc(fmtViews(viewsOf(v))) + " visualizzazioni</b>" : ""].filter(Boolean).join('<i aria-hidden="true">•</i>');
    /* il director va in evidenza; la produzione non si mostra (è sempre nostra) */
    var isDir = function (c) { return /^(director|regia)$/i.test(c[0]); };
    var isProd = function (c) { return /^(produzione|production)$/i.test(c[0]); };
    var dirs = (v.credits || []).filter(isDir).map(function (c) { return c[1]; });
    var credits = (v.credits || []).filter(function (c) { return !isDir(c) && !isProd(c); }).map(function (c) {
      /* ogni nome resta su una riga: si va a capo solo tra un nome e l'altro */
      var names = String(c[1]).split(/, /).map(function (n) { return '<span class="nw">' + esc(n) + "</span>"; }).join(", ");
      return "<dt>" + esc(c[0]) + "</dt><dd>" + names + "</dd>";
    }).join("");
    return '<article class="vcard" data-v="' + k + '">' +
      '<button class="vcard__thumb" aria-label="Guarda ' + esc(v.title) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy" decoding="async">' +
        '<span class="vcard__play"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>Guarda</span></button>' +
      '<div class="vcard__body"><span class="vcard__icon">' + String(k + 1).padStart(2, "0") + "</span><div>" +
        '<div class="vcard__title">' + esc(v.title) + "</div>" +
        /* i prod stanno attaccati al titolo; data e visualizzazioni sotto, come etichetta */
        (v.music ? '<div class="vcard__music">' + esc(v.music) + "</div>" : "") +
        (sub ? '<div class="vcard__meta">' + sub + "</div>" : "") +
        /* riga finale: director a sinistra, tasto crediti a destra */
        ((dirs.length || credits) ? '<div class="vcard__foot">' +
          (dirs.length ? '<div class="vcard__dir"><span>Director</span>' + esc(dirs.join(", ")) + "</div>" : "<div></div>") +
          (credits ? '<button class="vcard__more" aria-expanded="false"><span>Crediti</span><i aria-hidden="true"></i></button>' : "") +
        "</div>" : "") +
        "</div></div>" +
      (credits ? '<dl class="credits">' + credits + "</dl>" : "") +
      "</article>";
  }

  function renderCard(a) {
    $("cardEmpty").hidden = true;
    var inner = $("cardInner");
    inner.classList.remove("is-watching");
    inner.hidden = false;
    inner.style.animation = "none"; void inner.offsetWidth; inner.style.animation = "";

    var vids = a.videos;
    var links = a.links || {};
    $("cNum").textContent = String(a.number).padStart(3, "0");
    $("cVideos").textContent = vids.length + " video";
    $("cName").textContent = a.name;
    fitName(); requestAnimationFrame(fitName);
    $("cDesc").textContent = a.description || "";
    $("cDesc").hidden = !a.description;
    var av = sumViews(vids);
    $("cViews").textContent = av ? fmtViews(av) + " visualizzazioni" : "";
    $("cViews").hidden = $("cViews").previousElementSibling.hidden = !av;
    /* Instagram e YouTube: stessi due tasti per tutti; quello che manca non si vede */
    var ig = $("cIg");
    ig.hidden = !links.instagram;
    if (links.instagram) {
      /* sul tasto il nome Instagram dell'artista (dal campo handle o dall'indirizzo del profilo) */
      var igName = a.handle || "@" + links.instagram.replace(/\/+$/, "").split("/").pop();
      ig.href = links.instagram; ig.title = "Instagram " + igName;
      $("cIgName").textContent = igName;
    }
    var sp = $("cSprite");
    var hasSprite = !!(a.sprite || a.spriteStatic);
    sp.hidden = !hasSprite;
    if (hasSprite) { sp.src = a.sprite || a.spriteStatic; sp.alt = "Sprite di " + a.name; }
    $("cGhost").innerHTML = hasSprite || !window.silhouetteSVG ? "" : window.silhouetteSVG(a.number);
    $("cGhost").hidden = hasSprite;
    $("cryBtn").hidden = !a.cry;
    /* barra compatta */
    $("mNum").textContent = $("cNum").textContent;
    $("mName").textContent = a.name;
    var ms = $("mSprite");
    ms.hidden = !hasSprite;
    if (hasSprite) ms.src = a.sprite || a.spriteStatic;
    $("mGhost").innerHTML = $("cGhost").innerHTML;
    $("mGhost").hidden = hasSprite;
    $("mCry").hidden = !a.cry;

    $("cVideoCount").textContent = String(vids.length).padStart(2, "0");
    renderVideos(a);

    var ch = $("cYt");
    var yt = links.youtube || (vids[0] && "https://www.youtube.com/watch?v=" + vids[0].id);
    ch.hidden = !yt;
    if (yt) ch.href = yt;
    $("cIg").parentNode.hidden = ig.hidden && ch.hidden;

    var many = ARTISTS.length > 1;
    $("prevBtn").hidden = $("nextBtn").hidden = !many;
    /* ogni scheda riparte dall'alto: sprite, nome e descrizione */
    if (mobile.matches) $("card").scrollTop = 0;
    else window.scrollTo({ top: 0, behavior: "instant" });
    updateMini();
  }

  /* numero = ordine di uscita (01 = il più vecchio); l'ordine di visualizzazione cambia col filtro */
  var videoSort = "new";
  function renderVideos(a) {
    var list = a.videos.map(function (v, k) { return { v: v, k: k }; });
    if (videoSort === "new") list.reverse();
    else if (videoSort === "top") list.sort(function (x, y) { return viewsOf(y.v) - viewsOf(x.v) || y.k - x.k; });
    $("cVideoList").innerHTML = list.map(function (o) { return videoCard(o.v, o.k); }).join("") ||
      '<p class="vcard__sub">Nessun video ancora.</p>';
  }
  $("vSort").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-sort]");
    if (!b || b.dataset.sort === videoSort) return;
    videoSort = b.dataset.sort;
    this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    if (ARTISTS[current]) renderVideos(ARTISTS[current]);
  });

  /* crediti nascosti di base: il tasto li apre e li chiude */
  $("cVideoList").addEventListener("click", function (e) {
    var more = e.target.closest(".vcard__more");
    if (!more) return;
    var open = more.getAttribute("aria-expanded") !== "true";
    more.setAttribute("aria-expanded", open);
    more.closest(".vcard").classList.toggle("is-open", open);
  });

  $("cVideoList").addEventListener("click", function (e) {
    var thumb = e.target.closest(".vcard__thumb");
    if (!thumb) return;
    var card = thumb.closest(".vcard");
    var k = +card.dataset.v;
    var v = ARTISTS[current].videos[k];
    // un solo video alla volta
    $("cVideoList").querySelectorAll(".vcard--playing").forEach(function (c) {
      var kk = +c.dataset.v;
      var tmp = document.createElement("div");
      tmp.innerHTML = videoCard(ARTISTS[current].videos[kk], kk);
      c.replaceWith(tmp.firstChild);
    });
    card.classList.add("vcard--playing");
    /* lo spazio in più sotto i video serve solo mentre se ne guarda uno */
    $("cardInner").classList.add("is-watching");
    thumb.outerHTML =
      '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0&playsinline=1" title="' + esc(v.title) +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });

  /* ---------- Selezione ---------- */
  /* ---------- Suono (verso) dell'artista ---------- */
  var cries = {}, playing = null;
  function playCry(a, retry) {
    if (!a || !a.cry) return;
    if (playing) { playing.pause(); playing.currentTime = 0; }
    var au = cries[a.slug] || (cries[a.slug] = new Audio(a.cry));
    au.volume = 0.85;
    au.currentTime = 0;
    playing = au;
    var btns = [$("cryBtn"), $("mCry")];
    var stop = function () { btns.forEach(function (b) { b.classList.remove("is-playing"); }); };
    btns.forEach(function (b) { b.classList.add("is-playing"); });
    [$("cSprite"), $("mSprite")].forEach(function (sp) {
      sp.classList.remove("is-crying"); void sp.offsetWidth; sp.classList.add("is-crying");
    });
    au.onended = au.onpause = stop;
    var p = au.play();
    if (p && p.catch) p.catch(function () {
      stop();
      if (!retry) return;
      var go = function () { removeEventListener("pointerdown", go, true); if (ARTISTS[current] === a) playCry(a); };
      addEventListener("pointerdown", go, true);
    });
  }
  $("cryBtn").addEventListener("click", function () { playCry(ARTISTS[current]); });
  $("mCry").addEventListener("click", function () { playCry(ARTISTS[current]); });

  /* il nome non va mai a capo a metà parola: se una parola non ci sta, il testo si rimpicciolisce */
  function fitName() {
    var el = $("cName");
    el.style.fontSize = "";
    if (!el.clientWidth) return;
    var size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + 1 && size > 24) {
      size -= 2;
      el.style.fontSize = size + "px";
    }
  }
  window.addEventListener("resize", fitName);

  /* quando la scheda grande esce dallo schermo compare la barra compatta in alto */
  /* --p va da 0 a 1 mentre la scheda grande esce: la barra entra insieme allo scroll */
  var miniTick = false;
  function updateMini() {
    miniTick = false;
    var card = $("card");
    card.style.setProperty("--hero-h", $("hero").offsetHeight + "px");
    var top = mobile.matches ? card.getBoundingClientRect().top : $("mini").getBoundingClientRect().top;
    var hero = $("hero").getBoundingClientRect();
    var range = Math.min(220, hero.height * 0.6);
    var p = $("cardInner").hidden ? 0 : Math.max(0, Math.min(1, (top + range - hero.bottom) / range));
    card.style.setProperty("--p", p.toFixed(3));
    card.classList.toggle("is-compact", p > 0.5);
  }
  function queueMini() { if (!miniTick) { miniTick = true; requestAnimationFrame(updateMini); } }
  window.addEventListener("scroll", queueMini, { passive: true });
  $("card").addEventListener("scroll", queueMini, { passive: true });
  window.addEventListener("resize", queueMini);

  function select(i, open, sound) {
    var a = ARTISTS[i];
    if (!a) return;
    if (sound) playCry(a, sound === "retry");
    else if (playing) playing.pause();
    current = i;
    grid.querySelectorAll("button.tile").forEach(function (b) { b.setAttribute("aria-selected", +b.dataset.i === i); });
    renderCard(a);
    if (location.hash.slice(1) !== a.slug) history.replaceState(null, "", "#" + a.slug);
    if (open && mobile.matches) openSheet();
  }
  function step(d) { select((current + d + ARTISTS.length) % ARTISTS.length, false, true); }
  $("prevBtn").addEventListener("click", function () { step(-1); });
  $("nextBtn").addEventListener("click", function () { step(1); });

  /* Foglio mobile */
  function openSheet() { document.body.classList.add("sheet-open"); $("card").scrollTop = 0; }
  /* scheda aperta dalla home (artisti.html?da=home#slug): chiudendola si torna alla home */
  var fromHome = /[?&]da=home\b/.test(location.search);
  if (fromHome) document.body.classList.add("from-home");
  function closeSheet() {
    if (fromHome) {
      /* torna al punto della home da cui sei partito; se manca, alla home.
         Nel frattempo la pagina resta nascosta, così la griglia artisti non si vede di passaggio */
      document.body.classList.add("is-leaving");
      var ref = document.referrer, home = location.origin + location.pathname.replace(/artisti\.html$/, "");
      if (ref && ref.split("#")[0].replace(/index\.html$/, "") === home && history.length > 1) history.back();
      else location.href = "./";
      return;
    }
    document.body.classList.remove("sheet-open");
    if ($("cVideoList").querySelector("iframe")) renderCard(ARTISTS[current]); // ferma il video
  }
  $("cardClose").addEventListener("click", closeSheet);
  /* tornando avanti su questa pagina dalla cronologia, la scheda riappare normale */
  addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    document.body.classList.remove("is-leaving");
    $("card").style.transition = ""; $("card").style.transform = "";
  });

  /* Gesti da telefono sulla scheda:
     - trascinare giù (dalla cima) chiude la scheda
     - scorrere a destra / sinistra passa all'artista precedente / successivo (solo quelli sbloccati) */
  (function () {
    var card = $("card"), inner = $("cardInner");
    var x0, y0, dx, dy, mode, t0;
    function reset(el) { el.style.transition = ""; el.style.transform = ""; el.style.opacity = ""; }
    card.addEventListener("touchstart", function (e) {
      if (!mobile.matches || e.touches.length > 1 || e.target.closest("iframe, .vcard__more")) { mode = "off"; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = dy = 0; mode = null; t0 = Date.now();
    }, { passive: true });
    card.addEventListener("touchmove", function (e) {
      if (mode === "off" || x0 == null) return;
      dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0;
      if (!mode) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) * 1.2 && ARTISTS.length > 1) mode = "x";
        else if (dy > 0 && card.scrollTop <= 0) mode = "down";
        else { mode = "off"; return; }
      }
      e.preventDefault();
      if (mode === "down") {
        card.style.transition = "none";
        card.style.transform = "translateY(" + Math.max(0, dy) + "px)";
      } else {
        inner.style.transition = "none";
        inner.style.transform = "translateX(" + dx * 0.9 + "px)";
        inner.style.opacity = String(1 - Math.min(Math.abs(dx) / 500, .5));
      }
    }, { passive: false });
    function end() {
      if (!mode || mode === "off") { x0 = null; return; }
      var fast = Date.now() - t0 < 300;
      if (mode === "down") {
        if (dy > 120 || (fast && dy > 50)) {
          card.style.transition = "transform var(--dur-m) var(--ease)";
          card.style.transform = "translateY(100%)";
          setTimeout(function () { closeSheet(); if (!fromHome) reset(card); }, 350);
        } else {
          card.style.transition = "transform var(--dur-m) var(--ease)"; card.style.transform = "";
          setTimeout(function () { reset(card); }, 350);
        }
      } else {
        var go = Math.abs(dx) > 80 || (fast && Math.abs(dx) > 40);
        if (go) {
          var d = dx < 0 ? 1 : -1;
          inner.style.transition = "transform var(--dur-f) ease-in, opacity var(--dur-f) ease-in";
          inner.style.transform = "translateX(" + (dx < 0 ? -110 : 110) + "%)"; inner.style.opacity = "0";
          setTimeout(function () {
            step(d);
            /* il nuovo artista entra dal lato opposto */
            inner.style.animation = "none";
            inner.style.transition = "none";
            inner.style.transform = "translateX(" + (d > 0 ? 40 : -40) + "%)"; inner.style.opacity = "0";
            void inner.offsetWidth;
            inner.style.transition = "transform var(--dur-m) var(--ease), opacity var(--dur-m) var(--ease)";
            inner.style.transform = ""; inner.style.opacity = "";
            setTimeout(function () { reset(inner); }, 360);
          }, 200);
        } else {
          inner.style.transition = "transform var(--dur-f) var(--ease), opacity var(--dur-f) var(--ease)";
          inner.style.transform = ""; inner.style.opacity = "";
          setTimeout(function () { reset(inner); }, 260);
        }
      }
      x0 = null; mode = null;
    }
    card.addEventListener("touchend", end);
    card.addEventListener("touchcancel", end);
  })();
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && (fromHome || document.body.classList.contains("sheet-open"))) closeSheet();
  });

  /* ---------- Avvio ---------- */
  buildGrid();

  /* nomi bloccati che provano a "decrittarsi" e tornano ??? */
  (function scramble() {
    var still = window.matchMedia("(prefers-reduced-motion: reduce)");
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$@!?";
    function run(el) {
      var len = 3 + Math.floor(Math.random() * 6), t = 0, steps = 14;
      el.classList.add("is-decoding");
      var id = setInterval(function () {
        t++;
        var out = "";
        for (var k = 0; k < len; k++) out += glyphs[Math.floor(Math.random() * glyphs.length)];
        el.textContent = t < steps ? out : "???";
        if (t >= steps) { clearInterval(id); el.classList.remove("is-decoding"); }
      }, 55);
    }
    /* glitch continuo di numero e nome finché dura (mouse sopra / 3 secondi al tocco) */
    var digits = "0123456789#%&$@";
    function startGlitch(t) {
      if (t._glitch) return;
      var num = t.querySelector(".tile__num"), nm = t.querySelector(".tile__name");
      var orig = num.dataset.n || (num.dataset.n = num.textContent);
      t.classList.add("is-glitching");
      nm.classList.add("is-decoding");
      t._glitch = setInterval(function () {
        if (still.matches) return;
        var len = 3 + Math.floor(Math.random() * 6), out = "", d = "";
        for (var k = 0; k < len; k++) out += glyphs[Math.floor(Math.random() * glyphs.length)];
        for (var j = 0; j < 3; j++) d += Math.random() < .5 ? orig[j] : digits[Math.floor(Math.random() * digits.length)];
        nm.textContent = out;
        num.textContent = d;
      }, 60);
    }
    function stopGlitch(t) {
      if (!t._glitch) return;
      clearInterval(t._glitch); t._glitch = null;
      clearTimeout(t._glitchEnd);
      var num = t.querySelector(".tile__num"), nm = t.querySelector(".tile__name");
      num.textContent = num.dataset.n;
      nm.textContent = "???";
      nm.classList.remove("is-decoding");
      t.classList.remove("is-glitching");
    }
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    grid.addEventListener("mouseover", function (e) {
      var t = e.target.closest(".tile--locked");
      if (!t || !canHover.matches || (e.relatedTarget && t.contains(e.relatedTarget))) return;
      startGlitch(t);
    });
    grid.addEventListener("mouseout", function (e) {
      var t = e.target.closest(".tile--locked");
      if (!t || (e.relatedTarget && t.contains(e.relatedTarget))) return;
      stopGlitch(t);
    });
    grid.addEventListener("click", function (e) {
      var t = e.target.closest(".tile--locked");
      if (!t || canHover.matches) return;
      stopGlitch(t);
      startGlitch(t);
      t._glitchEnd = setTimeout(function () { stopGlitch(t); }, 3000);
    });
    setInterval(function () {
      if (still.matches || document.hidden || grid.classList.contains("is-filtering")) return;
      var names = grid.querySelectorAll(".tile--locked .tile__name:not(.is-decoding)");
      if (names.length) run(names[Math.floor(Math.random() * names.length)]);
    }, 1400);
  })();
  var nArt = ARTISTS.length;
  /* quanti artisti ci sono già: il roster non ha una fine, ne arrivano sempre altri */
  $("progText").innerHTML = window.arcadeProg ? window.arcadeProg(nArt) : "";

  function fromHash() {
    var slug = decodeURIComponent(location.hash.slice(1));
    return ARTISTS.findIndex(function (a) { return a.slug === slug; });
  }
  var start = fromHash();
  /* senza un artista nel link si parte dalla scheda vuota con "Mi sento fortunato" */
  /* arrivando dalla home (uno dei 5 artisti) parte subito il suono dell'artista */
  /* ?suono=0: il suono è già partito in home al tocco sulla casella */
  var heard = /[?&]suono=0\b/.test(location.search);
  if (start >= 0) select(start, true, fromHome && !heard ? "retry" : false);

  /* scheda vuota: "indovina chi è", le sagome degli artisti del sito si alternano;
     cliccandone una si scopre chi è e si apre la sua scheda */
  (function guess() {
    var pool = ARTISTS.map(function (a, i) { return { i: i, src: a.spriteStatic || a.sprite }; }).filter(function (x) { return x.src; });
    var img = $("guessImg"), stage = $("guessStage"), name = $("guessName");
    if (!pool.length || !img) return;
    var still = matchMedia("(prefers-reduced-motion: reduce)");
    var k = Math.floor(Math.random() * pool.length), busy = false, timer;
    function show() {
      img.src = pool[k].src;
      stage.classList.remove("is-switch"); void stage.offsetWidth; stage.classList.add("is-switch");
    }
    function next() { if (busy || !$("cardInner").hidden) return; k = (k + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length; show(); }
    show();
    timer = setInterval(function () { if (!document.hidden && !still.matches) next(); }, 2600);
    /* senza salti: la sagoma si colora e dice il nome, poi il fondo sabbia si restringe fino al palco
       e lo sprite vola al suo posto nella scheda (View Transitions; dove non ci sono, la scheda compare e basta) */
    function morphTo(i) {
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || mobile.matches || reduce) { select(i, true, true); return; }
      var root = document.documentElement;
      root.classList.add("vt");
      /* la scheda arriva già al suo posto: niente animazione d'ingresso, che a fine passaggio ripartirebbe e farebbe uno scatto */
      var t = document.startViewTransition(function () { select(i, true, true); $("cardInner").style.animation = "none"; });
      t.finished.finally(function () { root.classList.remove("vt"); });
    }
    function reveal() {
      if (busy) return;
      busy = true;
      clearInterval(timer);
      stage.classList.remove("is-switch");
      stage.classList.add("is-revealed");
      name.textContent = ARTISTS[pool[k].i].name;
      setTimeout(function () { morphTo(pool[k].i); }, 650);
    }
    stage.addEventListener("click", reveal);
    /* Artista casuale: stessa cosa, con un artista estratto a caso */
    $("luckyBtn").addEventListener("click", function () {
      if (busy) return;
      k = Math.floor(Math.random() * pool.length);
      img.src = pool[k].src;
      reveal();
    });
  })();
  window.addEventListener("hashchange", function () { var i = fromHash(); if (i >= 0 && i !== current) select(i, true); });
})();
