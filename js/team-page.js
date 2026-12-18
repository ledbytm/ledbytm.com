/* LedByTM — pagina Team: tessere del Team TM e scheda di ogni persona con i video a cui ha lavorato */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };
  var TEAM = window.TEAM || [];
  var ARTISTS = window.ARTISTS || [];
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var ARROW = '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  var PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>';
  /* sagoma da fototessera finché non arriva la foto vera */
  var SIL = '<svg class="member__sil" viewBox="0 0 60 80" aria-hidden="true"><circle cx="30" cy="30" r="13" fill="currentColor"/><path d="M6 80c0-16 10.7-26 24-26s24 10 24 26z" fill="currentColor"/></svg>';
  var fmtDate = function (d) {
    var p = d.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  };

  /* i video a cui ha lavorato: cerca il nome nei crediti (solo artisti già sbloccati) */
  function videosOf(p) {
    var names = [p.name].concat(p.match || []).map(function (n) { return n.toLowerCase(); });
    var out = [];
    ARTISTS.forEach(function (a) {
      a.videos.forEach(function (v) {
        var roles = (v.credits || []).filter(function (c) {
          return String(c[1]).split(/,| e /).some(function (x) { return names.indexOf(x.trim().toLowerCase()) >= 0; });
        }).map(function (c) { return c[0]; });
        if (roles.length) out.push({ v: v, a: a, roles: roles });
      });
    });
    return out.sort(function (x, y) { return String(y.v.date).localeCompare(String(x.v.date)); });
  }
  TEAM.forEach(function (p) { p._videos = videosOf(p); });

  /* ---------- Tessere ---------- */
  /* tessera: foto, numero, nome, ruoli (orizzontale da computer, verticale da telefono).
     Prima il Team sul set, poi il Team interno (senza video) */
  var count = function (n) { return "<b>" + pad(n) + "</b><small>" + (n === 1 ? "persona" : "persone") + "</small>"; };
  var onSet = TEAM.filter(function (p) { return !p.internal; }), inner = TEAM.filter(function (p) { return p.internal; });
  $("teamCount").innerHTML = count(onSet.length);
  $("innerCount").innerHTML = count(inner.length);
  $("membersInner").closest(".band").hidden = !inner.length;
  function tile(p) {
    var i = TEAM.indexOf(p), n = p._videos.length;
    return '<li style="--k:' + (p.internal ? i - onSet.length : i) + '"><button class="member" data-i="' + i + '" aria-label="Apri la scheda di ' + esc(p.name) + '">' +
      '<span class="member__pic">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy">' : SIL) + "</span>" +
      '<span class="member__body">' +
        '<span class="member__no">' + pad(i + 1) + "</span>" +
        '<span class="member__name">' + esc(p.name) + "</span>" +
        (p.sub ? '<span class="member__sub">' + esc(p.sub) + "</span>" : "") +
        '<span class="member__role">' + esc(p.roles.join(" · ")) + "</span>" +
        (p.internal ? "" : '<span class="member__count">' + (n ? n + " video" : "Video in arrivo") + "</span>") +
      "</span></button></li>";
  }
  $("members").innerHTML = onSet.map(tile).join("");
  $("membersInner").innerHTML = inner.map(tile).join("");

  /* ---------- Scheda della persona ---------- */
  var modal = $("pmodal");
  var cur = -1;
  function openPerson(i) {
    i = (i + TEAM.length) % TEAM.length;
    cur = i;
    var p = TEAM[i], vids = p._videos;
    $("pInner").innerHTML =
      '<div class="pmodal__id">' +
        '<div class="pmodal__pic">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="">' : SIL) +
          '<span class="pmodal__no">' + pad(i + 1) + "</span></div>" +
        '<div class="pmodal__text">' +
          '<h2 class="pmodal__name" id="pName">' + esc(p.name) + "</h2>" +
          (p.sub ? '<div class="pmodal__sub">' + esc(p.sub) + "</div>" : "") +
          '<div class="pmodal__roles">' + p.roles.map(function (r) { return "<span>" + esc(r) + "</span>"; }).join("") + "</div>" +
          '<p class="pmodal__desc">' + esc(p.desc || "Descrizione in arrivo.") + "</p>" +
          (p.ig ? '<a class="link pmodal__ig" href="https://www.instagram.com/' + esc(p.ig) + '/" target="_blank" rel="noopener">@' + esc(p.ig) + " " + ARROW + "</a>"
                : '<span class="pmodal__ig is-soon">Instagram in arrivo</span>') +
        "</div>" +
      "</div>" +
      (p.internal ? "" : '<div class="pmodal__vhead"><h3>Video <span>' + pad(vids.length) + "</span></h3></div>" +
      (vids.length
        ? '<div class="pmodal__videos">' + vids.map(function (x) {
            return '<article class="pvid">' +
              '<button class="pvid__thumb" data-id="' + esc(x.v.id) + '" aria-label="Guarda ' + esc(x.v.title) + '">' +
                '<img src="https://i.ytimg.com/vi/' + esc(x.v.id) + '/hqdefault.jpg" alt="" loading="lazy" decoding="async">' +
                '<span class="vcard__play">' + PLAY + "Guarda</span></button>" +
              '<div class="pvid__title">' + esc(x.v.title) + "</div>" +
              '<a class="pvid__artist" href="artisti.html#' + esc(x.a.slug) + '">' + esc(x.a.name) + "</a>" +
              '<div class="pvid__meta">' + esc(x.roles.join(", ")) + (x.v.date ? " · " + esc(fmtDate(x.v.date)) : "") + "</div>" +
              "</article>";
          }).join("") + "</div>"
        : '<p class="pmodal__empty">I video arrivano presto.</p>'));
    modal.scrollTop = 0;
    var inner = $("pInner");
    inner.style.animation = "none"; void inner.offsetWidth; inner.style.animation = "";
    if (modal.open) return;
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("modal-open");
  }
  function closePerson() {
    $("pInner").innerHTML = "";
    if (modal.close) modal.close(); else modal.removeAttribute("open");
  }
  modal.addEventListener("close", function () { $("pInner").innerHTML = ""; document.body.classList.remove("modal-open"); });
  document.querySelector(".team").addEventListener("click", function (e) {
    var b = e.target.closest(".member");
    if (b) openPerson(+b.dataset.i);
  });
  $("pClose").addEventListener("click", closePerson);
  /* frecce: persona precedente / successiva (anche con i tasti ← →) */
  $("pPrev").addEventListener("click", function () { openPerson(cur - 1); });
  $("pNext").addEventListener("click", function () { openPerson(cur + 1); });
  document.addEventListener("keydown", function (e) {
    if (!modal.open) return;
    if (e.key === "ArrowLeft") openPerson(cur - 1);
    if (e.key === "ArrowRight") openPerson(cur + 1);
  });
  /* da telefono, come nelle schede artisti: trascina giù (dalla cima) per chiudere,
     a destra o sinistra per cambiare persona, con le stesse animazioni */
  (function swipe() {
    var inner = $("pInner"), x0, y0, mode, dx, dy, t0;
    function reset() { inner.style.transition = ""; inner.style.transform = ""; inner.style.opacity = ""; }
    modal.addEventListener("touchstart", function (e) {
      if (e.touches.length > 1 || e.target.closest("iframe")) { mode = "off"; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = dy = 0; mode = null; t0 = Date.now();
    }, { passive: true });
    modal.addEventListener("touchmove", function (e) {
      if (mode === "off" || x0 == null) return;
      dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0;
      if (!mode) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        mode = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : (dy > 0 && modal.scrollTop <= 0 ? "down" : "off");
        if (mode === "off") return;
      }
      e.preventDefault();
      if (mode === "down") {
        modal.style.transition = "none";
        modal.style.transform = "translateY(" + Math.max(0, dy) + "px)";
        return;
      }
      inner.style.transition = "none";
      inner.style.transform = "translateX(" + dx * 0.9 + "px)";
      inner.style.opacity = String(1 - Math.min(Math.abs(dx) / 500, .5));
    }, { passive: false });
    function end() {
      var fast = Date.now() - t0 < 300;
      if (mode === "down") {
        var shut = dy > 120 || (fast && dy > 50);
        modal.style.transition = "transform var(--dur-m) var(--ease)";
        modal.style.transform = shut ? "translateY(100%)" : "";
        setTimeout(function () { if (shut) closePerson(); modal.style.transition = ""; modal.style.transform = ""; }, 350);
        x0 = null; mode = null; return;
      }
      if (mode !== "x") { x0 = null; mode = null; return; }
      if (Math.abs(dx) > 80 || (fast && Math.abs(dx) > 40)) {
        var d = dx < 0 ? 1 : -1;
        inner.style.transition = "transform var(--dur-f) ease-in, opacity var(--dur-f) ease-in";
        inner.style.transform = "translateX(" + (dx < 0 ? -110 : 110) + "%)"; inner.style.opacity = "0";
        setTimeout(function () {
          openPerson(cur + d);
          /* la nuova persona entra dal lato opposto */
          inner.style.animation = "none"; inner.style.transition = "none";
          inner.style.transform = "translateX(" + (d > 0 ? 40 : -40) + "%)"; inner.style.opacity = "0";
          void inner.offsetWidth;
          inner.style.transition = "transform var(--dur-m) var(--ease), opacity var(--dur-m) var(--ease)";
          inner.style.transform = ""; inner.style.opacity = "";
          setTimeout(reset, 360);
        }, 200);
      } else {
        inner.style.transition = "transform var(--dur-f) var(--ease), opacity var(--dur-f) var(--ease)";
        inner.style.transform = ""; inner.style.opacity = "";
        setTimeout(reset, 220);
      }
      x0 = null; mode = null;
    }
    modal.addEventListener("touchend", end);
    modal.addEventListener("touchcancel", end);
  })();
  /* clic fuori dalla scheda: si chiude */
  modal.addEventListener("click", function (e) {
    if (e.target === modal) { closePerson(); return; }
    var t = e.target.closest(".pvid__thumb");
    if (!t) return;
    t.classList.add("is-playing");
    t.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(t.dataset.id) +
      '?autoplay=1&rel=0&playsinline=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });

})();
