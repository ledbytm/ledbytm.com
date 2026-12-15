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
  $("teamCount").innerHTML = "<b>" + pad(TEAM.length) + "</b><small>persone</small>";
  /* tessera: foto, numero, nome, ruoli (orizzontale da computer, verticale da telefono) */
  $("members").innerHTML = TEAM.map(function (p, i) {
    var n = p._videos.length;
    return '<li style="--k:' + i + '"><button class="member" data-i="' + i + '" aria-label="Apri la scheda di ' + esc(p.name) + '">' +
      '<span class="member__pic">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy">' : SIL) + "</span>" +
      '<span class="member__body">' +
        '<span class="member__no">' + pad(i + 1) + "</span>" +
        '<span class="member__name">' + esc(p.name) + "</span>" +
        (p.sub ? '<span class="member__sub">' + esc(p.sub) + "</span>" : "") +
        '<span class="member__role">' + esc(p.roles.join(" · ")) + "</span>" +
        '<span class="member__count">' + (n ? n + " video" : "Video in arrivo") + "</span>" +
      "</span></button></li>";
  }).join("");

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
      '<div class="pmodal__vhead"><h3>Video <span>' + pad(vids.length) + "</span></h3></div>" +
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
        : '<p class="pmodal__empty">I video arrivano presto.</p>');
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
  $("members").addEventListener("click", function (e) {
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
  /* da telefono, come nelle schede artisti: trascina giù per chiudere, a destra o sinistra per cambiare persona */
  (function swipe() {
    var x0, y0, mode, dx, dy;
    modal.addEventListener("touchstart", function (e) {
      if (e.touches.length > 1 || e.target.closest("iframe")) { mode = "off"; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = dy = 0; mode = null;
    }, { passive: true });
    modal.addEventListener("touchmove", function (e) {
      if (mode === "off") return;
      dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0;
      if (!mode && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
        mode = Math.abs(dx) > Math.abs(dy) ? "x" : (dy > 0 && modal.scrollTop <= 0 ? "y" : "off");
      }
      if (mode === "y") modal.style.transform = "translateY(" + Math.max(0, dy) + "px)";
      if (mode === "x") $("pInner").style.transform = "translateX(" + dx * .5 + "px)";
    }, { passive: true });
    modal.addEventListener("touchend", function () {
      if (mode === "y") {
        if (dy > 110) { modal.style.transition = "transform .25s ease"; modal.style.transform = "translateY(100%)"; setTimeout(function () { closePerson(); modal.style.transition = ""; modal.style.transform = ""; }, 240); }
        else { modal.style.transition = "transform .25s ease"; modal.style.transform = ""; setTimeout(function () { modal.style.transition = ""; }, 260); }
      }
      if (mode === "x") {
        $("pInner").style.transform = "";
        if (Math.abs(dx) > 70) openPerson(cur + (dx < 0 ? 1 : -1));
      }
      mode = null;
    });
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

  $("footNote").textContent = "Team TM · LedByTM";
})();
