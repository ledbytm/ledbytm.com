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

  /* ---------- Prima schermata come YouTube: video grande a sinistra, le uscite recenti in colonna a destra ---------- */
  /* toccando l'anteprima il video parte nello stesso riquadro; toccando un'uscita della colonna
     quella prende il posto grande e parte. L'ultima uscita non sta in colonna con le altre: quando ne guardi
     un'altra, in cima alla colonna compare "Torna all'ultima uscita". Il nome dell'artista porta alla sua scheda */
  var top = ALL[0], shown = top;
  var latest = ALL.slice(1, 6);
  $("uscite").innerHTML =
    '<div class="hero-home__panel">' +
    '<div class="hero-home__list" aria-label="Ultime uscite">' +
      '<div class="hero-home__label" id="heroLabel">Ultime uscite</div>' +
      '<button class="hero-home__back" id="heroBack" type="button" hidden>' +
        '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span class="hero-home__backthumb"><img src="' + thumb(top.v.id, false) + '" alt="" loading="lazy" decoding="async"></span>' +
        "<span>Torna all'ultima uscita<b>" + esc(top.v.title) + "</b></span></button>" +
      latest.map(function (x) {
        return '<button class="hitem" type="button" data-id="' + esc(x.v.id) + '" aria-label="Guarda ' + esc(x.v.title) + '">' +
          '<span class="hitem__thumb"><img src="' + thumb(x.v.id, false) + '" alt="" loading="lazy" decoding="async">' +
            "</span>" +
          '<span class="hitem__text"><span class="hitem__title">' + esc(x.v.title) + '</span>' +
          '<span class="hitem__artist">' + esc(x.a.name) + "</span>" +
          (x.v.date ? '<span class="hitem__date">' + esc(fmtDate(x.v.date)) + "</span>" : "") + "</span></button>";
      }).join("") +
      /* un tasto pieno teal con dentro la scritta e il numero dei video */
      '<a class="hero-home__all" href="artisti.html"><span>Tutti i video</span><small>' + ALL.length + " videoclip</small></a>" +
    "</div>" +
    '<div class="hero-home__main"><div class="hero-home__media"><button class="hero-home__frame" id="heroFrame" type="button"></button></div>' +
    '<div class="hero-home__text" id="heroText"></div></div></div>';
  function showMain(x, play) {
    shown = x;
    var f = $("heroFrame");
    f.classList.remove("is-on"); $("uscite").classList.remove("is-playing");
    f.setAttribute("aria-label", "Guarda " + x.v.title);
    f.innerHTML = '<img src="' + thumb(x.v.id, true) + '" data-id="' + esc(x.v.id) + '" alt=""' + (x === top ? ' fetchpriority="high"' : "") + ">" +
      '<span class="ncard__play" aria-hidden="true">' + PLAY + "</span>";
    /* sotto al video il titolo grande: sopra "Ultima uscita · artista", sotto la produzione */
    /* accanto al titolo lo sprite dell'artista, che porta alla sua scheda */
    var spr = x.a.sprite || x.a.spriteStatic;
    $("heroText").innerHTML =
      (spr ? '<a class="hero-home__sprite" href="' + artistLink(x.a) + '" aria-label="' + esc(x.a.name) + '"><img src="' + esc(spr) + '" alt="" decoding="async"></a>' : "") +
      '<div class="hero-home__words"><span class="hero-home__eyebrow">' + (x === top ? "Ultima uscita" : "Uscita") + ' <i aria-hidden="true">•</i> <a href="' + artistLink(x.a) + '">' + esc(x.a.name) + "</a></span>" +
      '<h1 class="hero-home__title">' + esc(x.v.title) + "</h1>" +
      (x.v.music ? '<p class="hero-home__music">' + esc(x.v.music) + "</p>" : "") +
      (dirOf(x.v) ? '<p class="hero-home__dir">Director <b>' + esc(dirOf(x.v)) + "</b></p>" : "") +
      (x.v.date ? '<p class="hero-home__date">' + esc(fmtDate(x.v.date)) + "</p>" : "") + "</div>" +
      /* a destra della riga: le views del video e il tasto per guardarlo */
      '<div class="hero-home__meta">' +
        (viewsOf(x.v) ? '<span class="hero-home__views"><b>' + esc(fmtViews(viewsOf(x.v))) + "</b> views</span>" : "") +
      "</div>";
    $("heroBack").hidden = x === top;
    $("heroLabel").hidden = x !== top;
    $("uscite").querySelectorAll(".hitem").forEach(function (b) { b.classList.toggle("is-current", b.dataset.id === x.v.id); });
    fallbackThumbs($("heroFrame"));
    fitTitle();
    if (play) playHero();
    if (window.fitHeroNow) fitHeroNow();
  }
  /* il titolo sta sempre su una riga: se è lungo si rimpicciolisce, così la riga sotto al video è sempre alta uguale */
  function fitTitle() {
    var t = $("heroText").querySelector(".hero-home__title");
    if (!t) return;
    t.style.fontSize = "";
    if (matchMedia("(max-width: 820px)").matches) return;
    /* spazio libero per le info: la riga meno lo sprite, le views e gli spazi tra loro */
    var row = $("heroText"), cs = getComputedStyle(row), gap = parseFloat(cs.columnGap) || 0, used = 0, n = 0;
    [].forEach.call(row.children, function (c) { if (!c.classList.contains("hero-home__words") && c.offsetWidth) { used += c.offsetWidth; n++; } });
    var avail = row.clientWidth - used - gap * n;
    var size = parseFloat(getComputedStyle(t).fontSize), min = 28;
    if (t.scrollWidth > avail) { size = Math.max(min, Math.floor(size * avail / t.scrollWidth)); t.style.fontSize = size + "px"; }
    while (t.scrollWidth > avail && size > min) { size -= 1; t.style.fontSize = size + "px"; }
  }
  function playHero() {
    var f = $("heroFrame");
    if (f.classList.contains("is-on")) return;
    f.classList.add("is-on"); $("uscite").classList.add("is-playing");
    f.innerHTML = player(shown.v);
  }
  $("heroFrame").addEventListener("click", playHero);
  $("uscite").querySelector(".hero-home__list").addEventListener("click", function (e) {
    var b = e.target.closest(".hitem, .hero-home__back");
    if (!b) return;
    var x = b.dataset.id ? ALL.find(function (y) { return y.v.id === b.dataset.id; }) : top;
    showMain(x, true);
    if (matchMedia("(max-width: 820px)").matches) $("uscite").scrollIntoView({ behavior: "smooth" });
  });
  showMain(top, false);
  /* il riquadro 16:9 è largo quanto la colonna, ma non più alto dello spazio che resta sopra al titolo;
     la colonna delle uscite è alta esattamente quanto il video: cima e fondo allineati */
  function fitHero() {
    var hero = $("uscite"), panel = hero.querySelector(".hero-home__panel"), main = hero.querySelector(".hero-home__main"), list = hero.querySelector(".hero-home__list"), f = $("heroFrame");
    var text = $("heroText");
    if (matchMedia("(max-width: 820px)").matches) { f.style.width = ""; text.style.width = ""; list.style.height = ""; panel.style.gridTemplateColumns = ""; return; } /* telefono */
    var cs = getComputedStyle(panel);
    var h = panel.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - text.offsetHeight;
    /* le uscite stanno subito accanto al video: il video prende lo spazio che lascia la colonna (almeno 300px) */
    var inner = panel.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - parseFloat(cs.columnGap);
    var listMin = Math.min(390, Math.max(300, inner * .26));
    var w = Math.round(Math.max(0, Math.min(inner - listMin, h * 16 / 9)));
    /* la riga del titolo è larga quanto il video: le views finiscono sul bordo del video */
    f.style.width = w + "px"; text.style.width = w + "px";
    fitTitle();
    panel.style.gridTemplateColumns = w + "px minmax(0, 560px)";
    /* la colonna è alta quanto tutto il pannello: dalla cima del video al fondo del titolo */
    list.style.height = (panel.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) + "px";
  }
  fitHero();
  window.fitHeroNow = fitHero;
  addEventListener("resize", fitHero);

  /* ---------- Notizie (js/news.js): le 6 più recenti, 2 grandi + 4 a lato (alte quanto le grandi) ---------- */
  var bySlug = {};
  ARTISTS.forEach(function (a) { bySlug[a.slug] = a; });
  var NEWS = (window.NEWS || []).slice().sort(function (x, y) { return String(y.date).localeCompare(String(x.date)); }).slice(0, 6);
  var newsCards = NEWS.map(function (n, k) {
    var media = n.youtube
      ? '<button class="ncard__media" data-yt="' + esc(n.youtube) + '" aria-label="Guarda ' + esc(n.title) + '">'
      : '<a class="ncard__media" href="' + esc(n.url) + '" target="_blank" rel="noopener" aria-label="' + esc(n.title) + ' su Instagram">';
    return '<article class="ncard' + (k < 2 ? " ncard--lead" : "") + '">' +
      media +
        /* in elenco la copertina prende il posto del fotogramma; nelle grandi sta nell'angolo del video */
        '<img src="' + esc(k >= 2 && n.cover ? n.cover : n.image) + '" alt="" loading="lazy" decoding="async">' +
        (k < 2 && n.cover ? '<img class="ncard__cover" src="' + esc(n.cover) + '" alt="Copertina" loading="lazy" decoding="async">' : "") +
      (n.youtube ? "</button>" : "</a>") +
      '<div class="ncard__body">' +
        '<h3 class="ncard__title">' + esc(n.title) + "</h3>" +
        /* notizie piccole: la descrizione si apre col tasto "Leggi la notizia", subito sotto al titolo */
        (k >= 2 && n.text ? '<button class="ncard__read" type="button" aria-expanded="false" aria-controls="nt' + k + '">' +
          '<span>Leggi la notizia</span><i aria-hidden="true"></i></button>' : "") +
        (n.text ? '<p class="ncard__text" id="nt' + k + '"><span>' + esc(n.text) + "</span></p>" : "") +
        '<div class="ncard__actions"><a class="ncard__cta" href="' + esc(n.url) + '" target="_blank" rel="noopener">' +
          PLAY + (n.trailer ? "Guarda il trailer" : "Guarda video") + "</a></div>" +
      "</div></article>";
  });
  /* le due più recenti grandi; le altre in colonna a lato (da telefono scorrono in orizzontale) */
  $("news").innerHTML = newsCards.slice(0, 2).join("") +
    (newsCards.length > 2 ? '<div class="news__side">' + newsCards.slice(2).join("") + "</div>" : "");
  if (!NEWS.length) $("notizie").hidden = true;
  /* caroselli: sfumatura sul bordo destro finché ci sono altre card da scorrere
     (con both anche a sinistra, appena si è scorso) */
  window.fadeEdges = function (el, both) {
    if (!el || el._fade) return;
    el._fade = true; el.classList.add("fader");
    var edges = function () {
      var max = el.scrollWidth - el.clientWidth;
      el.classList.toggle("fade-r", el.scrollLeft < max - 2);
      if (both) el.classList.toggle("fade-l", el.scrollLeft > 2);
    };
    el.addEventListener("scroll", edges, { passive: true });
    addEventListener("resize", edges);
    edges();
  };
  fadeEdges($("news").querySelector(".news__side"));
  /* tasto per leggere la notizia */
  $("news").addEventListener("click", function (e) {
    var more = e.target.closest(".ncard__read");
    if (!more) return;
    var card = more.closest(".ncard"), open = !card.classList.contains("is-open");
    card.classList.toggle("is-open", open);
    more.setAttribute("aria-expanded", String(open));
    more.querySelector("span").textContent = open ? "Chiudi" : "Leggi la notizia";
  });

  /* ---------- Heavy Rotation: classifica della settimana (js/ranking.js) ---------- */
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
  /* un video vecchio aggiunto al sito dopo la fotografia di base non ha un punto di partenza: non entra nel conto */
  var gainOf = function (v) {
    if (!base) return viewsOf(v);
    if (!(v.id in base.views) && String(v.date || "") < base.week) return 0;
    return Math.max(0, viewsOf(v) - (base.views[v.id] || 0));
  };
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
  /* tre livelli: il n.1 grande, il n.2 accanto più piccolo, dal 3 al 5 sotto in fila. Si guardano tutti */
  $("ranking").innerHTML = rank.map(function (x, k) {
    return '<article class="fcard fcard--r' + (k + 1) + (k < 1 ? " fcard--big" : k > 1 ? " fcard--sm" : "") + '">' +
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
    var b = e.target.closest(".rcard__thumb, button.fcard__media, button.ncard__media");
    if (!b) return;
    var id = b.dataset.id || b.dataset.yt;
    var x = ALL.find(function (y) { return y.v.id === id; });
    var box = document.createElement("div");
    box.className = b.className.split(" ")[0] + " is-playing";
    /* da telefono le posizioni piccole, quando partono, prendono tutta la riga */
    var card = b.closest(".fcard");
    if (card) card.classList.add("is-on");
    box.innerHTML = player(x ? x.v : { id: id, title: "" });
    b.replaceWith(box);
  });

  /* ---------- Roster: 5 artisti a caso a ogni visita (al massimo 2 da sbloccare) ---------- */
  var shuffle = function (arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  };
  var taken = {};
  ARTISTS.forEach(function (a) { taken[a.number] = true; });
  /* caselle da sbloccare: solo i numeri elencati in js/artists.js */
  var lockedNums = (window.LOCKED || []).filter(function (n) { return !taken[n]; });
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
  /* scegliendo un artista col suono: il suono parte qui (Safari non lo fa partire da solo nella pagina nuova),
     la casella si illumina come in una selezione del personaggio, e a suono finito si apre la scheda */
  var bySlugCry = {};
  ARTISTS.forEach(function (a) { if (a.cry) bySlugCry[a.slug] = a; });
  $("crew").addEventListener("click", function (e) {
    var t = e.target.closest("a.ctile");
    if (!t || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var slug = decodeURIComponent(t.getAttribute("href").split("#")[1] || ""), a = bySlugCry[slug];
    if (!a) return;
    e.preventDefault();
    var crewEl = $("crew");
    if (crewEl.classList.contains("is-picking")) { location.href = t.dataset.go || t.href; return; }
    var go = t.getAttribute("href").replace("?da=home", "?da=home&suono=0");
    t.dataset.go = go;
    var done = false, leave = function () { if (done) return; done = true; location.href = go; };
    var au = new Audio(a.cry);
    au.volume = 0.85;
    crewEl.classList.add("is-picking"); t.classList.add("is-picked");
    var im = t.querySelector("img[data-anim]");
    if (im && im.dataset.anim) im.src = im.dataset.anim;
    au.addEventListener("ended", leave);
    var p = au.play();
    if (p && p.catch) p.catch(function () { location.href = t.href; });
    setTimeout(leave, 2600);
  });
  addEventListener("pageshow", function () {
    $("crew").classList.remove("is-picking");
    $("crew").querySelectorAll(".is-picked").forEach(function (t) { t.classList.remove("is-picked"); });
  });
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
  })();
  /* Roll: le caselle si girano una dopo l'altra e arrivano le nuove; poi tutto resta fermo */
  var rolling = false;
  $("reroll").addEventListener("click", function () {
    if (rolling) return;
    rolling = true;
    var b = $("reroll"), crewEl = $("crew");
    b.classList.remove("is-spin"); void b.offsetWidth; b.classList.add("is-spin");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    crewEl.classList.remove("is-still");
    var old = crewEl.querySelectorAll(".ctile");
    old.forEach(function (t) { t.classList.add("is-out"); });
    setTimeout(function () {
      old.forEach(function (t) { t.remove(); });
      crewEl.classList.add("is-rolling");
      rollCrew();
      /* finito il cambio le caselle restano ferme */
      setTimeout(function () { crewEl.classList.remove("is-rolling"); crewEl.classList.add("is-still"); rolling = false; }, 900);
    }, reduce ? 0 : 420);
  });

  /* ---------- Record: quattro frasi scritte dai dati dei video (il più visto, il più veloce, l'artista con più video, il primo).
     Ogni frase ha la miniatura del suo video; toccandola il video parte nel riquadro grande in cima ---------- */
  (function () {
    var box = $("recList");
    if (!box) return;
    var today = new Date();
    var age = function (v) { var p = String(v.date || "").split("-"); return p.length < 3 ? 0 : Math.floor((today - new Date(+p[0], p[1] - 1, +p[2])) / 864e5); };
    var nf = new Intl.NumberFormat("it-IT");
    var byViews = ALL.slice().sort(function (x, y) { return viewsOf(y.v) - viewsOf(x.v); });
    var most = byViews[0];
    var fast = ALL.filter(function (x) { return x !== most && age(x.v) >= 7; })
      .sort(function (x, y) { return viewsOf(y.v) / age(y.v) - viewsOf(x.v) / age(x.v); })[0];
    var crew = ARTISTS.slice().sort(function (a, b) { return (b.videos || []).length - (a.videos || []).length; })[0];
    var crewTop = ALL.filter(function (x) { return x.a === crew; }).sort(function (x, y) { return viewsOf(y.v) - viewsOf(x.v); })[0];
    var first = ALL[ALL.length - 1];
    var month = function (d) { var p = d.split("-"); return new Date(+p[0], p[1] - 1, 1).toLocaleDateString("it-IT", { month: "long", year: "numeric" }); };
    var T = function (x) { return "<mark>" + esc(x.v.title) + "</mark>"; };
    var rows = [];
    if (most && viewsOf(most.v)) rows.push([most, "Il più visto", T(most) + " di " + esc(most.a.name) + " ha superato <b>" + esc(fmtViews(viewsOf(most.v))) + "</b> di views."]);
    if (fast && viewsOf(fast.v)) rows.push([fast, "Il più veloce", T(fast) + " corre: <b>" + esc(nf.format(Math.round(viewsOf(fast.v) / age(fast.v)))) + "</b> views al giorno da quando è uscito."]);
    if (crew && crewTop) rows.push([crewTop, "La crew", "Con <mark>" + esc(crew.name) + "</mark> abbiamo girato <b>" + (crew.videos || []).length + "</b> videoclip, più che con chiunque altro."]);
    if (first && first.v.date) rows.push([first, "Il primo", "Tutto è partito da " + T(first) + " di " + esc(first.a.name) + ", a <b>" + esc(month(first.v.date)) + "</b>."]);
    box.innerHTML = rows.map(function (r, k) {
      return '<li><button class="rec" type="button" data-id="' + esc(r[0].v.id) + '" aria-label="Guarda ' + esc(r[0].v.title) + '">' +
        '<span class="rec__num">' + pad(k + 1, 2) + '<small>' + esc(r[1]) + "</small></span>" +
        '<span class="rec__text">' + r[2] + "</span>" +
        '<span class="rec__thumb"><img src="' + thumb(r[0].v.id, false) + '" alt="" loading="lazy" decoding="async"><span class="ncard__play" aria-hidden="true">' + PLAY + "</span></span>" +
        "</button></li>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".rec");
      if (!b) return;
      var x = ALL.find(function (y) { return y.v.id === b.dataset.id; });
      if (!x) return;
      $("uscite").scrollIntoView({ behavior: "smooth" });
      showMain(x, true);
    });
  })();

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
    return '<a class="reel" href="' + esc(r.url) + '" target="_blank" rel="noopener" aria-label="' + esc(r.title) + (/tiktok\.com/.test(r.url) ? " su TikTok" : " su Instagram") + '">' +
      '<span class="reel__media"><img src="' + esc(r.image) + '" alt="" loading="lazy" decoding="async">' +
        '<span class="ncard__play" aria-hidden="true">' + PLAY + "</span></span>" +
      '<span class="reel__title">' + esc(r.title) + "</span></a>";
  }).join("");
  $("reels").hidden = !REELS.length;
  fadeEdges($("reels"));
  /* se i video entrano tutti nella larghezza, si distribuiscono fino al bordo destro (stessa grandezza) e le frecce spariscono */
  var spread = function () {
    var r = $("reels");
    r.classList.remove("is-spread");
    var fits = r.scrollWidth <= r.clientWidth + 2;
    r.classList.toggle("is-spread", fits);
    document.querySelector('[data-rail="reels"]').parentNode.hidden = fits;
  };
  spread(); addEventListener("resize", spread);

  /* ---------- Barra delle sezioni: la linea arancione segue la sezione che stai guardando ---------- */
  var subLinks = [].slice.call(document.querySelectorAll(".subnav a")), picked = null;
  var spy = function () {
    var y = window.innerHeight * 0.35, cur = null;
    subLinks.forEach(function (l) {
      var s = document.querySelector(l.getAttribute("href"));
      if (s && !s.hidden && s.getBoundingClientRect().top <= y) cur = l;
    });
    /* in fondo alla pagina le ultime sezioni non arrivano mai in alto: lì vale l'ultima */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = subLinks[subLinks.length - 1];
    if (picked && Date.now() - picked.t < 1200) cur = picked.l;
    subLinks.forEach(function (l) { if (l === cur) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
  };
  /* la sezione appena scelta resta accesa mentre la pagina ci scorre */
  subLinks.forEach(function (l) { l.addEventListener("click", function () { picked = { l: l, t: Date.now() }; spy(); }); });
  var spyRaf = 0;
  window.addEventListener("scroll", function () { if (!spyRaf) spyRaf = requestAnimationFrame(function () { spyRaf = 0; spy(); }); }, { passive: true });
  spy();

})();
