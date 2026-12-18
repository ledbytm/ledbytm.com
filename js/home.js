/* LedByTM — Home: ultima uscita, ultime uscite, i più visti, artisti, numeri.
   Legge gli stessi dati dell'archivio (js/artists.js, js/views.js). */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var pad = function (n, k) { return String(n).padStart(k || 3, "0"); };
  var fmtDate = function (d) {
    if (!d) return "";
    var p = d.split("-");
    return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  };
  var VIEWS = window.VIEWS || {};
  var viewsOf = function (v) { return VIEWS[v.id] || 0; };
  var compact = new Intl.NumberFormat("it-IT", { notation: "compact", maximumFractionDigits: 1 });
  var fmtViews = function (n) { return compact.format(n); };

  var ARTISTS = (window.ARTISTS || []).slice().sort(function (a, b) { return a.number - b.number; });
  var SLOTS = Math.max(window.DEX_SLOTS || 0, ARTISTS.reduce(function (m, a) { return Math.max(m, a.number + 1); }, 0));

  /* tutti i video, dal più recente */
  var ALL = [];
  ARTISTS.forEach(function (a) { (a.videos || []).forEach(function (v) { ALL.push({ v: v, a: a }); }); });
  ALL.sort(function (x, y) { return String(y.v.date || "").localeCompare(String(x.v.date || "")); });
  if (!ALL.length) return;

  var dirOf = function (v) {
    return (v.credits || []).filter(function (c) { return /^(director|regia)$/i.test(c[0]); }).map(function (c) { return c[1]; }).join(", ");
  };
  /* "?da=home": chiudendo la scheda si torna alla home, non alla pagina Artisti */
  var artistLink = function (a) { return "artisti.html?da=home#" + encodeURIComponent(a.slug); };
  var thumb = function (id, big) { return "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/" + (big ? "maxresdefault" : "hqdefault") + ".jpg"; };
  var player = function (v) {
    return '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1&rel=0&playsinline=1" title="' + esc(v.title) +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  };
  var PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>';
  var ARROW = '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

  /* maxresdefault non esiste per tutti i video: YouTube risponde con un'immagine 120×90, allora si torna a hqdefault */
  function fallbackThumbs(root) {
    root.querySelectorAll("img[data-id]").forEach(function (img) {
      /* hqdefault ha bande nere sopra e sotto: la classe is-lb le taglia */
      var small = function () { img.src = thumb(img.dataset.id, false); img.classList.add("is-lb"); img.removeAttribute("data-id"); };
      var fix = function () { if (img.naturalWidth && img.naturalWidth <= 120) small(); };
      if (img.complete) fix(); else img.addEventListener("load", fix, { once: true });
      img.addEventListener("error", small, { once: true });
    });
  }

  /* ---------- Ultima uscita: anteprima e titolo in una schermata ---------- */
  /* premendo Guarda il video parte nello stesso riquadro dell'anteprima: nessuna misura cambia */
  var top = ALL[0];
  $("heroHome").innerHTML =
    '<div class="hero-home__media"><button class="hero-home__frame" id="heroFrame" type="button" aria-label="Guarda ' + esc(top.v.title) + '">' +
      '<img src="' + thumb(top.v.id, true) + '" data-id="' + esc(top.v.id) + '" alt="" fetchpriority="high">' +
      '<span class="ncard__play" aria-hidden="true">' + PLAY + "</span></button></div>" +
    '<div class="hero-home__text">' +
      '<span class="hero-home__eyebrow">Ultima uscita <i aria-hidden="true">•</i> <a href="' + artistLink(top.a) + '">' + esc(top.a.name) + "</a></span>" +
      '<h1 class="hero-home__title">' + esc(top.v.title) + "</h1>" +
      (top.v.music ? '<p class="hero-home__music">' + esc(top.v.music) + (dirOf(top.v) ? " <i aria-hidden=\"true\">•</i> Director " + esc(dirOf(top.v)) : "") + "</p>" : "") +
      '<div class="hero-home__actions">' +
        '<button class="hero-home__play" id="heroPlay" type="button" aria-pressed="false">' + PLAY + "<span>Guarda</span></button>" +
        '<a class="link" href="' + artistLink(top.a) + '">Scheda artista ' + ARROW + "</a>" +
      "</div>" +
    "</div>";
  fallbackThumbs($("heroHome"));
  function playHero() {
    var f = $("heroFrame");
    if (f.classList.contains("is-on")) return;
    f.classList.add("is-on");
    f.innerHTML = player(top.v);
    $("heroPlay").setAttribute("aria-pressed", "true");
    $("heroPlay").querySelector("span").textContent = "In riproduzione";
  }
  $("heroPlay").addEventListener("click", playHero);
  $("heroFrame").addEventListener("click", playHero);
  /* il riquadro 16:9 prende tutto lo spazio che resta sopra al titolo */
  function fitHero() {
    var box = $("heroHome").querySelector(".hero-home__media"), f = $("heroFrame");
    var cs = getComputedStyle(box);
    var w = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var h = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    /* da telefono il riquadro non si allunga: è largo quanto lo schermo */
    if (getComputedStyle(box).flexGrow === "0") { f.style.width = ""; return; }
    f.style.width = Math.round(Math.max(0, Math.min(w, h * 16 / 9))) + "px";
  }
  fitHero();
  addEventListener("resize", fitHero);

  /* ---------- Ultime uscite (carosello) ---------- */
  var latest = ALL.slice(1, 9);
  $("rail").innerHTML = latest.map(function (x) {
    return '<article class="rcard">' +
      '<button class="rcard__thumb" data-id="' + esc(x.v.id) + '" aria-label="Guarda ' + esc(x.v.title) + '">' +
        '<img src="' + thumb(x.v.id, false) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="vcard__play">' + PLAY + "Guarda</span></button>" +
      '<div class="rcard__title">' + esc(x.v.title) + "</div>" +
      '<a class="rcard__artist" href="' + artistLink(x.a) + '">' + esc(x.a.name) + "</a>" +
      (x.v.date ? '<div class="vcard__meta"><span>' + esc(fmtDate(x.v.date)) + "</span></div>" : "") +
      "</article>";
  }).join("");

  /* ---------- Notizie (js/news.js): le 6 più recenti, 2 grandi + 4 a lato (alte quanto le grandi) ---------- */
  var bySlug = {};
  ARTISTS.forEach(function (a) { bySlug[a.slug] = a; });
  var shortDate = function (d) {
    var p = d.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" }).replace(".", "");
  };
  var NEWS = (window.NEWS || []).slice().sort(function (x, y) { return String(y.date).localeCompare(String(x.date)); }).slice(0, 6);
  var newsCards = NEWS.map(function (n, k) {
    var a = bySlug[n.artist];
    var media = n.youtube
      ? '<button class="ncard__media" data-yt="' + esc(n.youtube) + '" aria-label="Guarda ' + esc(n.title) + '">'
      : '<a class="ncard__media" href="' + esc(n.url) + '" target="_blank" rel="noopener" aria-label="' + esc(n.title) + ' su Instagram">';
    return '<article class="ncard' + (k < 2 ? " ncard--lead" : "") + '">' +
      media +
        /* in elenco la copertina prende il posto del fotogramma; nelle grandi sta nell'angolo del video */
        '<img src="' + esc(k >= 2 && n.cover ? n.cover : n.image) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="ncard__play" aria-hidden="true">' + PLAY + "</span>" +
        (k < 2 && n.cover ? '<img class="ncard__cover" src="' + esc(n.cover) + '" alt="Copertina" loading="lazy" decoding="async">' : "") +
      (n.youtube ? "</button>" : "</a>") +
      '<div class="ncard__body">' +
        '<div class="ncard__kicker"><b>' + esc(n.tag || "News") + "</b>" +
          (a ? '<a href="' + artistLink(a) + '">' + esc(a.name) + "</a>" : "") +
          '<time datetime="' + esc(n.date) + '">' + esc(shortDate(n.date)) + "</time></div>" +
        '<h3 class="ncard__title">' + esc(n.title) + "</h3>" +
        (n.text ? '<p class="ncard__text" id="nt' + k + '"><span>' + esc(n.text) + "</span></p>" : "") +
        '<div class="ncard__actions">' +
        /* annuncio di un singolo o di un progetto: invito in evidenza a guardare il trailer */
        (n.trailer
          ? (n.youtube
              ? '<button class="ncard__cta" type="button" data-play>' + PLAY + "Guarda il trailer</button>"
              : '<a class="ncard__cta" href="' + esc(n.url) + '" target="_blank" rel="noopener">' + PLAY + "Guarda il trailer</a>")
          : '<a class="link ncard__src" href="' + esc(n.url) + '" target="_blank" rel="noopener">' +
              (/instagram\.com/.test(n.url) ? "Instagram" : "Guarda") + " " + ARROW + "</a>") +
        /* notizie piccole: la descrizione si apre solo col tasto + */
        (k >= 2 && n.text ? '<button class="vcard__more ncard__more" type="button" aria-expanded="false" aria-controls="nt' + k + '"><span>Leggi</span><i aria-hidden="true"></i></button>' : "") +
        "</div>" +
      "</div></article>";
  });
  /* le due più recenti grandi; le altre in colonna a lato (da telefono scorrono in orizzontale) */
  $("news").innerHTML = newsCards.slice(0, 2).join("") +
    (newsCards.length > 2 ? '<div class="news__side">' + newsCards.slice(2).join("") + "</div>" : "");
  if (!NEWS.length) $("notizie").hidden = true;
  /* tasto ▶ del trailer e tasto + per approfondire */
  $("news").addEventListener("click", function (e) {
    var cta = e.target.closest("[data-play]");
    if (cta) { cta.closest(".ncard").querySelector(".ncard__media").click(); return; }
    var more = e.target.closest(".ncard__more");
    if (!more) return;
    var card = more.closest(".ncard"), open = !card.classList.contains("is-open");
    card.classList.toggle("is-open", open);
    more.setAttribute("aria-expanded", String(open));
  });

  /* ---------- I più visti: classifica della settimana (js/ranking.js) ---------- */
  var HIST = window.RANKING || [];
  var day = function (d) { var p = d.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); };
  /* Power Ranking: i 5 video con più visualizzazioni fatte negli ultimi 28 giorni (i numeri non si mostrano).
     Base = la fotografia settimanale di circa 4 settimane fa; finché non ce n'è una così vecchia
     si usa la più vecchia disponibile (almeno 1 settimana), e se non c'è nemmeno quella le visualizzazioni totali */
  var now = window.VIEWS_UPDATED ? day(window.VIEWS_UPDATED) : Date.now();
  var snaps = HIST.filter(function (x) { return x.views && day(x.week) <= now - 7 * 864e5; });
  var old4 = snaps.filter(function (x) { return day(x.week) <= now - 28 * 864e5; });
  var base = old4.length ? old4[old4.length - 1] : snaps[0];
  var span = base ? Math.min(4, Math.round((now - day(base.week)) / (7 * 864e5))) : 0;
  var gainOf = function (v) { return base ? Math.max(0, viewsOf(v) - (base.views[v.id] || 0)) : viewsOf(v); };
  var rank = ALL.slice().sort(function (x, y) { return gainOf(y.v) - gainOf(x.v) || viewsOf(y.v) - viewsOf(x.v); }).slice(0, 5);
  /* settimana precedente: l'ultima fotografia completa prima di quella in corso
     (le voci "seed" segnano solo da quando un video è al n.1, aggiunte a mano) */
  var full = HIST.filter(function (x) { return !x.seed && x.top.length >= 5; });
  var prevTop = full.length > 1 ? full[full.length - 2].top.slice(0, 5) : null;
  /* da quando il n.1 è in cima: la prima fotografia di fila con lo stesso n.1 */
  var since = null;
  for (var h = HIST.length - 1; h >= 0 && HIST[h].top[0] === rank[0].v.id; h--) since = HIST[h].week;
  var today = new Date(), nowDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  var weeksTop = since ? Math.floor((nowDay - day(since)) / (7 * 864e5)) + 1 : 1;
  var move = function (id, pos) {
    if (!prevTop) return '<span class="move move--same" title="Prima settimana di classifica">=</span>';
    var was = prevTop.indexOf(id);
    if (was < 0) return '<span class="move move--new">New</span>';
    var d = was - pos;
    if (!d) return '<span class="move move--same" title="Posizione invariata">=</span>';
    return d > 0
      ? '<span class="move move--up" title="Sale di ' + d + '">▲ ' + d + "</span>"
      : '<span class="move move--down" title="Scende di ' + (-d) + '">▼ ' + (-d) + "</span>";
  };
  var CROWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z" fill="currentColor"/></svg>';
  $("ranking").innerHTML = rank.map(function (x, k) {
    return '<article class="fcard' + (k < 1 ? " fcard--big" : "") + '">' +
      '<button class="fcard__media" data-id="' + esc(x.v.id) + '" aria-label="Guarda ' + esc(x.v.title) + '">' +
        '<img src="' + thumb(x.v.id, true) + '" data-id="' + esc(x.v.id) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="fcard__rank">' + pad(k + 1, 2) + "</span>" +
        '<span class="fcard__trend">' + move(x.v.id, k) +
          (k === 0 ? '<span class="fcard__streak" title="' + weeksTop + (weeksTop === 1 ? " settimana" : " settimane") + ' al n.1">' + CROWN + "<b>" + weeksTop + "</b><span>" + (weeksTop === 1 ? "settimana" : "settimane") + " al n.1</span></span>" : "") +
        "</span>" +
        '<span class="fcard__text">' +

          '<span class="fcard__title">' + esc(x.v.title) + "</span>" +
          '<span class="fcard__artist">' + esc(x.a.name) + "</span>" +
          '<span class="fcard__play">' + PLAY + "Guarda</span>" +
        "</span></button>" +
      "</article>";
  }).join("");
  fallbackThumbs($("ranking"));
  var wk = full.length ? full[full.length - 1].week : window.VIEWS_UPDATED;
  /* Power Ranking · WEEK 51 '26: settimana dell'anno (ISO) dell'ultima classifica */
  var isoWeek = function (d) {
    var p = d.split("-"), t = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    var wd = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - wd);
    var y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return { w: Math.ceil(((t - y0) / 864e5 + 1) / 7), y: t.getUTCFullYear() };
  };
  if (wk) { var iw = isoWeek(wk); $("rankNote").textContent = "Power Ranking · Week " + iw.w + " '" + String(iw.y).slice(2); }
  $("rankNote").title = "I video più visti negli ultimi 28 giorni";

  /* un clic sull'anteprima apre il video al suo posto */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".rcard__thumb, .fcard__media, button.ncard__media");
    if (!b) return;
    var id = b.dataset.id || b.dataset.yt;
    var x = ALL.find(function (y) { return y.v.id === id; });
    var box = document.createElement("div");
    box.className = b.className.split(" ")[0] + " is-playing";
    box.innerHTML = player(x ? x.v : { id: id, title: "" });
    b.replaceWith(box);
  });

  /* ---------- Artisti: 5 a caso a ogni visita (al massimo 2 da sbloccare) + "Tutto il roster" ---------- */
  var shuffle = function (arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  };
  var taken = {};
  ARTISTS.forEach(function (a) { taken[a.number] = true; });
  var lockedNums = [];
  for (var n = 0; n < SLOTS; n++) if (!taken[n]) lockedNums.push(n);
  /* estrae 5 caselle e disegna la griglia; il tasto "Rimescola" la rigenera */
  /* tornando indietro alla home (es. dopo aver aperto un artista) si ritrovano le stesse 5 caselle */
  var nav = (performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || {};
  var isBack = nav.type === "back_forward";
  if (isBack) document.documentElement.classList.add("is-back");
  function rollCrew(keep) {
    var picks;
    if (keep) {
      picks = keep.map(function (n) {
        var a = ARTISTS.filter(function (x) { return x.number === n; })[0];
        return a ? { a: a, n: n } : (lockedNums.indexOf(n) > -1 ? { n: n } : null);
      }).filter(Boolean);
      if (picks.length !== 5) picks = null;
    }
    if (!picks) {
      var nLocked = Math.min(lockedNums.length, Math.floor(Math.random() * 3));
      picks = shuffle(shuffle(ARTISTS.slice()).slice(0, 5 - nLocked).map(function (a) { return { a: a, n: a.number }; })
        .concat(shuffle(lockedNums.slice()).slice(0, nLocked).map(function (n) { return { n: n }; })));
    }
    try { sessionStorage.setItem("crew", JSON.stringify(picks.map(function (p) { return p.n; }))); } catch (e) {}
    var crew = picks.map(function (p, k) {
      var a = p.a, n = p.n, d = ' style="--k:' + k + '"';
      if (a) {
        var img = a.spriteStatic || a.sprite;
        return '<a class="ctile" href="' + artistLink(a) + '"' + d + ">" +
          '<span class="ctile__num">' + pad(n) + "</span>" +
          (img ? '<img src="' + esc(img) + '" data-anim="' + esc(a.sprite || "") + '" alt="" decoding="async">'
               : (window.silhouetteSVG ? window.silhouetteSVG(n) : "")) +
          '<span class="ctile__name">' + esc(a.name) + "</span></a>";
      }
      var teaser = (window.TEASERS || {})[n];
      return '<div class="ctile ctile--locked" aria-hidden="true"' + d + ">" +
        '<span class="ctile__num">' + pad(n) + "</span>" +
        (teaser ? '<img class="ctile__teaser" src="' + esc(teaser) + '" alt="" decoding="async">'
                : (window.silhouetteSVG ? window.silhouetteSVG(n) : "")) +
        '<span class="ctile__name">Soon</span></div>';
    }).join("");
    crew += '<a class="ctile ctile--all" href="artisti.html" style="--k:5">' +
      '<img class="ctile__logo" src="assets/brand/logo.png" alt="" width="60" height="32">' +
      '<span class="ctile__alltext">Tutto il<br>roster</span>' +
      '<span class="ctile__go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>';
    $("crew").innerHTML = crew;
    /* caselle da sbloccare: lo stesso segnale disturbato della pagina artisti */
    $("crew").querySelectorAll(".ctile--locked").forEach(function (t, j) {
      t.style.setProperty("--d", (j * 2.3 + Math.random() * 3).toFixed(1) + "s");
    });
    /* passando sopra col mouse, lo sprite si anima (da telefono no: al ritorno resterebbe "appeso") */
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    $("crew").querySelectorAll("img[data-anim]").forEach(function (im) {
      if (!im.dataset.anim) return;
      var still = im.getAttribute("src");
      im.dataset.still = still;
      var box = im.closest(".ctile");
      box.addEventListener("mouseenter", function () { im.src = im.dataset.anim; });
      box.addEventListener("mouseleave", function () { im.src = still; });
    });
  }
  var saved = null;
  try { saved = isBack && JSON.parse(sessionStorage.getItem("crew") || "null"); } catch (e) {}
  rollCrew(saved || null);
  /* tornando indietro alla home (cache del browser): sprite di nuovo fermi e visibili, animazioni d'ingresso già finite */
  addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    $("crew").querySelectorAll("img[data-still]").forEach(function (im) { im.src = im.dataset.still; });
    document.documentElement.classList.add("is-back");
  });
  /* il numero e la scritta delle caselle bloccate "saltano": col mouse sopra o per 3 secondi al tocco */
  (function () {
    var still = matchMedia("(prefers-reduced-motion: reduce)");
    var glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$@!?", digits = "0123456789#%&$@";
    var rnd = function (set, n) { var o = ""; for (var k = 0; k < n; k++) o += set[Math.floor(Math.random() * set.length)]; return o; };
    function start(t) {
      if (t._g) return;
      var num = t.querySelector(".ctile__num"), nm = t.querySelector(".ctile__name");
      var orig = num.dataset.n || (num.dataset.n = num.textContent);
      t.classList.add("is-glitching");
      t._g = setInterval(function () {
        if (still.matches) return;
        nm.textContent = rnd(glyphs, 3 + Math.floor(Math.random() * 4));
        num.textContent = orig.split("").map(function (c) { return Math.random() < .5 ? c : rnd(digits, 1); }).join("");
      }, 60);
    }
    function stop(t) {
      if (!t._g) return;
      clearInterval(t._g); t._g = null; clearTimeout(t._ge);
      t.querySelector(".ctile__num").textContent = t.querySelector(".ctile__num").dataset.n;
      t.querySelector(".ctile__name").textContent = "Soon";
      t.classList.remove("is-glitching");
    }
    var canHover = matchMedia("(hover: hover) and (pointer: fine)");
    var crewBox = $("crew");
    crewBox.addEventListener("mouseover", function (e) {
      var t = e.target.closest(".ctile--locked");
      if (t && canHover.matches && !(e.relatedTarget && t.contains(e.relatedTarget))) start(t);
    });
    crewBox.addEventListener("mouseout", function (e) {
      var t = e.target.closest(".ctile--locked");
      if (t && !(e.relatedTarget && t.contains(e.relatedTarget))) stop(t);
    });
    crewBox.addEventListener("click", function (e) {
      var t = e.target.closest(".ctile--locked");
      if (!t || canHover.matches) return;
      stop(t); start(t);
      t._ge = setTimeout(function () { stop(t); }, 3000);
    });
    /* ogni tanto una scritta prova a decrittarsi da sola */
    setInterval(function () {
      if (still.matches || document.hidden) return;
      var ts = crewBox.querySelectorAll(".ctile--locked:not(.is-glitching)");
      if (!ts.length) return;
      var t = ts[Math.floor(Math.random() * ts.length)], nm = t.querySelector(".ctile__name"), i = 0;
      var id = setInterval(function () {
        if (t._g) { clearInterval(id); return; }
        nm.textContent = ++i < 14 ? rnd(glyphs, 3 + Math.floor(Math.random() * 4)) : "Soon";
        nm.classList.toggle("is-decoding", i < 14);
        if (i >= 14) clearInterval(id);
      }, 55);
    }, 1600);
  })();
  $("reroll").addEventListener("click", function () {
    var b = $("reroll");
    b.classList.remove("is-spin"); void b.offsetWidth; b.classList.add("is-spin");
    rollCrew();
  });
  $("homeProg").innerHTML = window.arcadeProg ? window.arcadeProg(ARTISTS.length) : "";

  /* ---------- Frecce dei caroselli ---------- */
  document.querySelectorAll("[data-rail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var r = $(btn.dataset.rail);
      r.scrollBy({ left: +btn.dataset.dir * r.clientWidth * 0.8, behavior: "smooth" });
    });
  });

  /* ---------- Dietro le quinte (js/bts.js) ---------- */
  var REELS = (window.BTS || []).slice().sort(function (x, y) { return String(y.date).localeCompare(String(x.date)); });
  $("reels").innerHTML = REELS.map(function (r) {
    var a = bySlug[r.artist];
    var src = /tiktok\.com/.test(r.url) ? "TikTok" : "Instagram";
    return '<a class="reel" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
      '<span class="reel__media"><img src="' + esc(r.image) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="ncard__play" aria-hidden="true">' + PLAY + "</span></span>" +
      '<span class="reel__kicker"><b>' + src + "</b>" + (a ? esc(a.name) : "") + "</span>" +
      '<span class="reel__title">' + esc(r.title) + "</span></a>";
  }).join("");
  $("reels").hidden = !REELS.length;

  /* ---------- Barra delle sezioni: la linea arancione segue la sezione che stai guardando ---------- */
  var subLinks = [].slice.call(document.querySelectorAll(".subnav a"));
  var spy = function () {
    var y = window.innerHeight * 0.35, cur = null;
    subLinks.forEach(function (l) {
      var s = document.querySelector(l.getAttribute("href"));
      if (s && !s.hidden && s.getBoundingClientRect().top <= y) cur = l;
    });
    subLinks.forEach(function (l) { if (l === cur) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
  };
  var spyRaf = 0;
  window.addEventListener("scroll", function () { if (!spyRaf) spyRaf = requestAnimationFrame(function () { spyRaf = 0; spy(); }); }, { passive: true });
  spy();

  if (window.VIEWS_UPDATED) $("footNote").textContent = "Visualizzazioni YouTube aggiornate al " + fmtDate(window.VIEWS_UPDATED);
})();
