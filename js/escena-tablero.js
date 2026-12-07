/* marco Logico · escena «tablero» (sección #radar). Ver ESPEC.md, Agente 3. */
(function () {
  'use strict';

  var TOTAL = 12;
  var COLUMNAS = 4;
  var FILAS = 3;
  var SEPARACION = 0.06;   // separación entre hojas, en fracción del ancho de hoja
  var ANCHO_HOJA = 44;     // proporción de la hoja: 44 × 42
  var ALTO_HOJA = 42;

  /* Pseudoaleatorio determinista por índice y canal. */
  function det(i, k) {
    var x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  /* Calcula la geometría del tablero a partir del tamaño del lienzo. */
  function calcular(e, o) {
    var w = o.w, h = o.h, cx, cy, tw;
    if (w >= 1280) {
      cx = w * 0.30; cy = h * 0.52; tw = Math.min(w * 0.44, 620);
    } else {
      cx = w * 0.5; cy = h * 0.34; tw = Math.min(w * 0.86, 520);
    }
    var sw = tw / (COLUMNAS + (COLUMNAS - 1) * SEPARACION);
    var gap = sw * SEPARACION;
    var sh = sw * ALTO_HOJA / ANCHO_HOJA;
    e.L = {
      cx: cx, cy: cy, sw: sw, sh: sh, gap: gap,
      gw: tw, gh: FILAS * sh + (FILAS - 1) * gap
    };
  }

  /* Posición y rotación de la hoja i en el instante p. */
  function posicion(L, i, p) {
    var col = i % COLUMNAS, fila = Math.floor(i / COLUMNAS);
    var gx = L.cx - L.gw / 2 + L.sw / 2 + col * (L.sw + L.gap);
    var gy = L.cy - L.gh / 2 + L.sh / 2 + fila * (L.sh + L.gap);
    var dx = L.cx + (det(i, 1) - 0.5) * 1.5 * L.gw;
    var dy = L.cy + (det(i, 3) - 0.5) * 1.5 * L.gh;
    var dr = (det(i, 2) * 2 - 1) * 0.7;
    var av = ML.suave(ML.tramo(p, 0.08 + i * 0.012, 0.50 + i * 0.012));
    return {
      x: ML.lerp(dx, gx, av),
      y: ML.lerp(dy, gy, av),
      rot: ML.lerp(dr, 0, av),
      av: av
    };
  }

  /* Trazado de hoja con esquinas de radio 6 (rect si no hay roundRect). */
  function trazarHoja(ctx, x, y, w, h) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, 6);
    else ctx.rect(x, y, w, h);
  }

  function dibujarHoja(ctx, C, L, i, pos, p, t) {
    var x0 = -L.sw / 2, y0 = -L.sh / 2;
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(pos.rot);

    trazarHoja(ctx, x0, y0, L.sw, L.sh);
    ctx.fillStyle = C.surface;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = C.line;
    ctx.stroke();

    if (pos.av < 0.6) {
      /* Formulario: cuatro renglones de largo variable. */
      var largos = [1, 0.7, 0.86, 0.5];
      ctx.strokeStyle = C.line;
      ctx.lineWidth = 2;
      for (var r = 0; r < 4; r++) {
        var yr = y0 + L.sh * (0.22 + r * 0.17);
        ctx.beginPath();
        ctx.moveTo(x0 + L.sw * 0.14, yr);
        ctx.lineTo(x0 + L.sw * 0.14 + L.sw * 0.72 * largos[r], yr);
        ctx.stroke();
      }
    } else {
      var k = ML.tramo(pos.av, 0.6, 1);
      var respira = (!ML.reducir && p > 0.66) ? 1 + 0.04 * Math.sin(t * 2.2 + i * 0.7) : 1;
      var base = y0 + L.sh * 0.86;
      var h1 = L.sh * (0.30 + 0.25 * det(i, 4)) * k * respira;
      var h2 = L.sh * (0.22 + 0.30 * det(i, 5)) * k * respira;

      ctx.fillStyle = C.accent;
      ctx.fillRect(x0 + L.sw * 0.20, base - h1, L.sw * 0.20, h1);
      ctx.fillStyle = C.accent300;
      ctx.fillRect(x0 + L.sw * 0.50, base - h2, L.sw * 0.20, h2);

      /* Punto de estado: 8 verificadas, 3 en revisión, 1 con alerta. */
      var color = i < 8 ? C.verificado : (i < 11 ? C.revision : C.signal);
      var radio = Math.max(2.5, L.sw * 0.05) * k;
      ctx.beginPath();
      ctx.arc(x0 + L.sw * 0.80, y0 + L.sh * 0.14, radio, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    }

    ctx.restore();
  }

  function colores() {
    return {
      paper: ML.token('paper'), surface: ML.token('surface'), line: ML.token('line'),
      accent: ML.token('accent'), accent300: ML.token('accent-300'),
      verificado: ML.token('state-verified'), revision: ML.token('state-review'), signal: ML.token('signal')
    };
  }

  ML.escena('tablero', {
    tema: function (e) { if (e) e.C = colores(); },

    crear: function (el) {
      var canvas = document.getElementById('lienzo-tablero');
      if (!canvas) return null;
      var e = {
        C: colores(),
        L: null,
        pos: []
      };
      e.o = ML.lienzo(canvas, function (o) { calcular(e, o); });
      calcular(e, e.o);
      return e;
    },

    progreso: function (p, e, info) {
      if (!e || !e.o || !e.L) return;
      var o = e.o, ctx = o.ctx, L = e.L, C = e.C;

      ctx.fillStyle = C.paper;
      ctx.fillRect(0, 0, o.w, o.h);

      var i;
      for (i = 0; i < TOTAL; i++) {
        e.pos[i] = posicion(L, i, p);
        dibujarHoja(ctx, C, L, i, e.pos[i], p, info.t);
      }

      /* Marco que recorre las hojas, como un informe que se arma. */
      if (p >= 0.70 && p <= 0.95) {
        var idx = Math.min(TOTAL - 1, Math.floor(ML.tramo(p, 0.70, 0.95) * TOTAL));
        var pos = e.pos[idx];
        ctx.save();
        ctx.translate(pos.x, pos.y);
        ctx.rotate(pos.rot);
        trazarHoja(ctx, -L.sw / 2, -L.sh / 2, L.sw, L.sh);
        ctx.lineWidth = 2;
        ctx.strokeStyle = C.accent;
        ctx.stroke();
        ctx.restore();
      }
    }
  });
})();
