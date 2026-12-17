/* Barra in alto, uguale su tutte le pagine:
   - visualizzazioni YouTube totali in alto a destra (con una cifra dopo la virgola: 10,0 Mln)
   - contatore "arcade" degli artisti: il roster non finisce, arriva sempre un nuovo sfidante */
(function () {
  "use strict";
  var V = window.VIEWS || {}, el = document.getElementById("navStat");
  var total = Object.keys(V).reduce(function (t, k) { return t + (V[k] || 0); }, 0);
  if (el && total) {
    var f = total >= 1e6
      ? new Intl.NumberFormat("it-IT", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.floor(total / 1e5) / 10) + " Mln"
      : new Intl.NumberFormat("it-IT", { notation: "compact", maximumFractionDigits: 1 }).format(total);
    el.innerHTML = "<b>" + f + "</b> views";
    el.title = "Visualizzazioni YouTube di tutti i nostri video" + (window.VIEWS_UPDATED ? ", aggiornate al " + window.VIEWS_UPDATED.split("-").reverse().join("/") : "");
    el.hidden = false;
  }
  /* "10 PLAYER · NEW CHALLENGER" come in sala giochi: lampeggia, niente totale */
  window.arcadeProg = function (n) {
    return "<b>" + String(n).padStart(2, "0") + '</b><small class="arcade"><span class="arcade__p">Player</span>' +
      '<span class="arcade__blink"><i aria-hidden="true">▶</i>New challenger</span></small>';
  };
})();
