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
  var DEPTS = [["tutti", "Tutti"], ["direzione", "Direzione"], ["camera", "Camera"], ["produzione", "Produzione"],
    ["post", "Post"], ["suono", "Suono"], ["foto", "Foto"], ["comunicazione", "Comunicazione"]];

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
  $("members").innerHTML = TEAM.map(function (p, i) {
    var n = p._videos.length;
    return '<li data-dept="' + esc(p.dept.join(" ")) + '" style="--k:' + i + '"><button class="member' + (p.founder ? " member--founder" : "") + '" data-i="' + i + '" aria-label="Apri la scheda di ' + esc(p.name) + '">' +
      '<span class="member__top"><span class="member__no">TM' + pad(i + 1) + "</span>" +
        '<span class="member__code">' + esc(p.code) + "</span></span>" +
      '<span class="member__pic">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy">' : SIL) + "</span>" +
      '<span class="member__name">' + esc(p.name) + "</span>" +
      (p.sub ? '<span class="member__sub">' + esc(p.sub) + "</span>" : "") +
      '<span class="member__role">' + esc(p.roles.join(" · ")) + "</span>" +
      '<span class="member__count">' + (n ? n + " video" : "Video in arrivo") + "</span>" +
      "</button></li>";
  }).join("");

  /* ---------- Filtro per reparto ---------- */
  var used = {};
  TEAM.forEach(function (p) { p.dept.forEach(function (d) { used[d] = true; }); });
  $("teamFilter").innerHTML = DEPTS.filter(function (d) { return d[0] === "tutti" || used[d[0]]; }).map(function (d) {
    return '<button type="button" data-dept="' + d[0] + '" aria-pressed="' + (d[0] === "tutti") + '">' + d[1] + "</button>";
  }).join("");
  $("teamFilter").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-dept]");
    if (!b) return;
    var d = b.dataset.dept;
    $("teamFilter").querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    $("members").querySelectorAll("li").forEach(function (li) {
      li.hidden = d !== "tutti" && (" " + li.dataset.dept + " ").indexOf(" " + d + " ") < 0;
    });
  });

  /* ---------- Scheda della persona ---------- */
  var modal = $("pmodal");
  function openPerson(i) {
    var p = TEAM[i], vids = p._videos;
    $("pInner").innerHTML =
      '<div class="pmodal__id">' +
        '<div class="pmodal__pic' + (p.founder ? " is-founder" : "") + '">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="">' : SIL) +
          '<span class="pmodal__no">TM' + pad(i + 1) + "</span></div>" +
        '<div class="pmodal__text">' +
          '<span class="member__code">' + esc(p.code) + "</span>" +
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
