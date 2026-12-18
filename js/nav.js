/* Barra in alto, uguale su tutte le pagine:
   - visualizzazioni YouTube totali in alto a destra (10 Mln, oppure 10,3 Mln: la virgola solo se la cifra non è zero)
   - contatore "arcade" degli artisti e "Insert coin" per le caselle vuote della pagina artisti */
(function () {
  "use strict";
  var V = window.VIEWS || {}, el = document.getElementById("navStat");
  var total = Object.keys(V).reduce(function (t, k) { return t + (V[k] || 0); }, 0);
  if (el && total) {
    /* milioni con una cifra dopo la virgola, ma solo se non è zero: 10 Mln, 10,3 Mln */
    var f = total >= 1e6
      ? new Intl.NumberFormat("it-IT", { maximumFractionDigits: 1 }).format(Math.floor(total / 1e5) / 10) + " Mln"
      : new Intl.NumberFormat("it-IT", { notation: "compact", maximumFractionDigits: 1 }).format(total);
    el.innerHTML = "<b>" + f + "</b> views";
    el.title = "Visualizzazioni YouTube di tutti i nostri video" + (window.VIEWS_UPDATED ? ", aggiornate al " + window.VIEWS_UPDATED.split("-").reverse().join("/") : "");
    el.hidden = false;
  }
  /* contatore degli artisti: "11 PLAYER", come in sala giochi */
  window.arcadeProg = function (n) {
    return "<b>" + String(n).padStart(2, "0") + '</b><small class="arcade"><span class="arcade__p">Player</span></small>';
  };
  /* nelle caselle ancora vuote della griglia artisti lampeggia "INSERT COIN" con una moneta a pixel che gira:
     il posto aspetta il prossimo giocatore */
  window.arcadeCoin = '<span class="arcade__blink tile__coin" aria-hidden="true"><svg class="arcade__coin" viewBox="0 0 8 8" shape-rendering="crispEdges">' +
    '<path fill="currentColor" d="M2 0h4v1h1v1h1v4H7v1H6v1H2V7H1V6H0V2h1V1h1z"/><path fill="#000" d="M3 2h2v4H3z"/><path fill="currentColor" d="M3.5 2h1v4h-1z"/></svg>Insert coin</span>';
})();
