/* Barra in alto, uguale su tutte le pagine:
   - visualizzazioni YouTube totali in alto a destra (con una cifra dopo la virgola: 10,0 Mln)
   - contatore "arcade" degli artisti: "Insert coin", il gioco aspetta il prossimo giocatore */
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
  /* "10 PLAYER · INSERT COIN" come in sala giochi: una moneta a pixel che gira e la scritta che lampeggia.
     Il gioco aspetta il prossimo giocatore: altri artisti in arrivo, senza dire quanti */
  var COIN = '<svg class="arcade__coin" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="currentColor" d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z"/><path fill="#000" d="M3 2h2v4H3z"/><path fill="currentColor" d="M3.5 2h1v4h-1z"/></svg>';
  window.arcadeProg = function (n) {
    return "<b>" + String(n).padStart(2, "0") + '</b><small class="arcade" title="Nuovi artisti in arrivo"><span class="arcade__p">Player</span>' +
      '<span class="arcade__blink">' + COIN + "Insert coin</span></small>";
  };
})();
