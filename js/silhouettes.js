/*
  Sagome finte per le caselle ancora da sbloccare.
  Ogni numero genera sempre lo stesso personaggio pixel-art (capelli, cappello,
  giacca, posa...), disegnato come contorno: nessuna immagine da scaricare.
*/
(function () {
  "use strict";
  var W = 26, H = 30;

  function rng(seed) {
    var t = (seed * 2654435761) >>> 0;
    return function () {
      t = (t + 0x6d2b79f5) >>> 0;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function mask(seed) {
    var r = rng(seed + 7);
    var pick = function (a, b) { return a + Math.floor(r() * (b - a + 1)); };
    var m = [];
    for (var y = 0; y < H; y++) m.push(new Array(W).fill(0));
    var set = function (x, y, v) { if (x >= 0 && x < W && y >= 0 && y < H) m[y][x] = v === undefined ? 1 : v; };
    /* k = distanza dal centro (0 = colonne centrali), speculare */
    var sym = function (k0, k1, y0, y1, v) {
      for (var y = y0; y <= y1; y++) for (var k = k0; k <= k1; k++) { set(13 + k, y, v); set(12 - k, y, v); }
    };

    /* proporzioni chibi, come gli sprite veri: testa grande, gambe corte */
    var gap = pick(0, 1), legW = pick(2, 3), baggy = r() < .35 ? 1 : 0;
    var legTop = H - 2 - pick(2, 3);
    sym(gap, gap + legW - 1 + baggy, legTop, H - 3);           /* gambe */
    sym(gap, gap + legW + baggy, H - 2, H - 1);                /* scarpe */

    var puffer = r() < .4;
    var half = pick(4, 5) + (puffer ? 1 : 0), torsoH = pick(6, 7);
    var top = legTop - torsoH;
    sym(0, half - 1, top, legTop);                             /* busto */
    if (puffer) sym(half - 1, half - 1, legTop, legTop, 0);
    var armW = 2, armLen = torsoH - pick(0, 1);
    var hh = pick(5, 6), headH = pick(9, 10);
    var hTop = top - headH;
    var pose = r();
    if (pose < .2) { /* un braccio alzato */
      sym(half, half + armW - 1, top + 1, top + armLen);
      for (var y = top + 1; y <= top + armLen; y++) for (var k = half; k < half + armW; k++) set(13 + k, y, 0);
      var ax0 = Math.max(half, hh + 1);
      for (var y2 = hTop + 2; y2 <= top + 1; y2++) for (var k2 = ax0; k2 < ax0 + armW; k2++) set(13 + k2, y2);
      for (var k3 = half; k3 < ax0 + armW; k3++) { set(13 + k3, top); set(13 + k3, top + 1); }
      set(13 + ax0, hTop + 1); set(14 + ax0, hTop + 1);
    } else {
      sym(half, half + armW - 1, top + 1, top + armLen);       /* braccia */
      sym(half + armW - 1, half + armW - 1, top + armLen, top + armLen, 0);
    }
    if (r() < .25) { /* borsello */
      for (var by = legTop - 3; by <= legTop; by++) for (var bx = 0; bx < 3; bx++) set(12 - half - armW - bx, by);
    }

    /* testa con angoli arrotondati */
    sym(0, hh - 1, hTop, top - 1);
    sym(hh - 2, hh - 1, hTop, hTop, 0); sym(hh - 1, hh - 1, hTop + 1, hTop + 1, 0);
    sym(hh - 1, hh - 1, top - 1, top - 1, 0);

    var hair = pick(0, 7);
    if (hair === 1) { /* afro */
      var cx = 12.5, cy = hTop + 3, rad = hh + 2;
      for (var ay = 0; ay < H; ay++) for (var ax = 0; ax < W; ax++) {
        var dx = (ax - cx) / rad, dy = (ay - cy) / (rad - 1);
        if (dx * dx + dy * dy <= 1 && ay <= hTop + 5) set(ax, ay);
      }
    } else if (hair === 2) { /* cappellino con visiera */
      sym(0, hh - 1, hTop - 2, hTop + 1);
      sym(hh - 2, hh - 1, hTop - 2, hTop - 2, 0);
      for (var vx = 0; vx < 4; vx++) set(13 + hh + vx, hTop + 1);
    } else if (hair === 3) { /* berretto */
      sym(0, hh - 1, hTop - 3, hTop + 1);
      sym(hh - 2, hh - 1, hTop - 3, hTop - 3, 0);
      sym(0, 0, hTop - 4, hTop - 4);
    } else if (hair === 4) { /* dread */
      sym(0, hh - 1, hTop - 1, hTop + 1);
      sym(hh - 2, hh - 1, hTop - 1, hTop - 1, 0);
      sym(hh, hh, hTop + 1, top + 1);
      sym(hh + 1, hh + 1, hTop + 3, top - 1);
    } else if (hair === 5) { /* twist */
      for (var t = 0; t < hh - 1; t += 2) sym(t, t, hTop - 2, hTop - 1);
    } else if (hair === 6) { /* cappuccio */
      sym(0, hh, hTop - 1, top);
      sym(hh - 1, hh, hTop - 1, hTop - 1, 0); sym(hh, hh, hTop, hTop, 0);
    } else if (hair === 7) { /* durag con coda */
      sym(0, hh - 2, hTop - 1, hTop - 1);
      for (var ty = hTop + 2; ty <= top + 2; ty++) set(12 - hh, ty);
    } else { /* corti */
      sym(0, hh - 3, hTop - 1, hTop - 1);
    }

    /* riempie i buchi interni: il contorno resta pulito */
    var seen = [], st = [];
    for (var yy = 0; yy < H; yy++) seen.push(new Array(W).fill(0));
    for (var e = 0; e < W; e++) { st.push([e, 0], [e, H - 1]); }
    for (var e2 = 0; e2 < H; e2++) { st.push([0, e2], [W - 1, e2]); }
    while (st.length) {
      var c = st.pop(), cx2 = c[0], cy2 = c[1];
      if (cx2 < 0 || cy2 < 0 || cx2 >= W || cy2 >= H || seen[cy2][cx2] || m[cy2][cx2]) continue;
      seen[cy2][cx2] = 1;
      st.push([cx2 + 1, cy2], [cx2 - 1, cy2], [cx2, cy2 + 1], [cx2, cy2 - 1]);
    }
    for (var fy = 0; fy < H; fy++) for (var fx = 0; fx < W; fx++) if (!seen[fy][fx]) m[fy][fx] = 1;
    return m;
  }

  /* contorno della maschera: segmenti orizzontali e verticali uniti */
  function outline(m) {
    var d = "", x, y, s;
    var at = function (x, y) { return y >= 0 && y < H && x >= 0 && x < W ? m[y][x] : 0; };
    for (y = 0; y <= H; y++) {
      s = -1;
      for (x = 0; x <= W; x++) {
        var e = x < W && at(x, y) !== at(x, y - 1);
        if (e && s < 0) s = x;
        if (!e && s >= 0) { d += "M" + s + " " + y + "h" + (x - s); s = -1; }
      }
    }
    for (x = 0; x <= W; x++) {
      s = -1;
      for (y = 0; y <= H; y++) {
        var f = y < H && at(x, y) !== at(x - 1, y);
        if (f && s < 0) s = y;
        if (!f && s >= 0) { d += "M" + x + " " + s + "v" + (y - s); s = -1; }
      }
    }
    return d;
  }

  var cache = {};
  window.silhouetteSVG = function (n) {
    if (!cache[n]) {
      var mk = mask(n), fill = "";
      for (var y = 0; y < H; y++) {
        var s = -1;
        for (var x = 0; x <= W; x++) {
          var on = x < W && mk[y][x];
          if (on && s < 0) s = x;
          if (!on && s >= 0) { fill += "M" + s + " " + y + "h" + (x - s) + "v1h-" + (x - s) + "z"; s = -1; }
        }
      }
      cache[n] = '<svg class="tile__ghost" viewBox="-1 -1 ' + (W + 2) + " " + (H + 2) + '" aria-hidden="true" shape-rendering="crispEdges">' +
        '<ellipse class="g-base" cx="13" cy="' + (H - .2) + '" rx="10" ry="1.6"/>' +
        '<path class="g-fill" d="' + fill + '"/><path class="g-line" d="' + outline(mk) + '"/></svg>';
    }
    return cache[n];
  };
})();
