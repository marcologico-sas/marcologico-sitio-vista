/* marco Logico · viñetas animadas. Kit de personajes y objetos en SVG (lienzo 240 × 120).
   Registro: ML.vineta('nombre', function (K) { return '...svg interno...'; });
   Los colores salen de clases (v-t, v-a, v-s…) ligadas a variables --ml-*, así siguen el esquema claro u oscuro.
   Ver ESPEC.md, sección «Kit de viñetas». */
(function () {
  'use strict';
  var registro = {};
  function n(v) { return Math.round(v * 100) / 100; }
  function attrs(o) {
    o = o || {};
    var s = '';
    if (o.clase) s += ' class="' + o.clase + '"';
    if (o.estilo) s += ' style="' + o.estilo + '"';
    return s;
  }
  function g(contenido, o) { return '<g' + attrs(o) + '>' + contenido + '</g>'; }
  function en(x, y, contenido, o) {
    o = o || {};
    var e = o.escala || 1;
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (e !== 1 ? ' scale(' + e + ')' : '') + (o.espejo ? ' scale(-1 1)' : '') + '"><g' + attrs(o) + '>' + contenido + '</g></g>';
  }

  var K = {
    g: g,
    en: en,

    /* Persona de pie con los pies en (x, y). Alto ≈ 47.
       o: { tono: 'tinta'|'acento'|'senal'|'linea' (color del cuerpo), brazo: 'abajo'|'arriba'|'saluda'|'frente',
            escala, espejo, clase (p. ej. 'v-caminar v-ir'), estilo (p. ej. '--dx:60px;--t:5s'), objeto: svg en la mano derecha (origen en la mano) } */
    persona: function (x, y, o) {
      o = o || {};
      var tono = { tinta: 'v-tf', acento: 'v-af', senal: 'v-sf', linea: 'v-lf' }[o.tono || 'tinta'];
      var brazoD;
      if (o.brazo === 'arriba') brazoD = '<line class="v-t" x1="7" y1="-29" x2="13" y2="-41"/>' + (o.objeto ? '<g transform="translate(13 -41)">' + o.objeto + '</g>' : '');
      else if (o.brazo === 'saluda') brazoD = '<g class="v-saludar v-o-ii"><line class="v-t" x1="7" y1="-29" x2="14" y2="-40"/></g>';
      else if (o.brazo === 'frente') brazoD = '<line class="v-t" x1="7" y1="-28" x2="16" y2="-24"/>' + (o.objeto ? '<g transform="translate(16 -24)">' + o.objeto + '</g>' : '');
      else brazoD = '<g class="v-brazo-d v-o-si"><line class="v-t" x1="7" y1="-29" x2="10" y2="-16"/>' + (o.objeto ? '<g transform="translate(10 -16)">' + o.objeto + '</g>' : '') + '</g>';
      var c =
        '<g class="v-pierna-a v-o-sc"><line class="v-t" x1="-3" y1="-13" x2="-3" y2="0"/></g>' +
        '<g class="v-pierna-b v-o-sc"><line class="v-t" x1="3" y1="-13" x2="3" y2="0"/></g>' +
        '<g class="v-brazo-i v-o-sd"><line class="v-t" x1="-7" y1="-29" x2="-10" y2="-16"/></g>' +
        '<path class="' + tono + '" stroke="none" d="M-7 -31 Q0 -35 7 -31 L8 -14 Q0 -11 -8 -14 Z"/>' +
        brazoD +
        '<circle class="v-f v-t" cx="0" cy="-40.5" r="6"/>';
      return en(x, y, c, o);
    },
    /* Niño o niña: una persona a escala 0,68. */
    nino: function (x, y, o) { o = o || {}; var c = {}; for (var k in o) c[k] = o[k]; c.escala = (o.escala || 1) * 0.68; return K.persona(x, y, c); },
    /* Persona en silla de ruedas, ruedas apoyadas en (x, y). */
    ruedas: function (x, y, o) {
      o = o || {};
      var tono = { tinta: 'v-tf', acento: 'v-af', senal: 'v-sf' }[o.tono || 'tinta'];
      return en(x, y,
        '<circle class="v-t" cx="-2" cy="-9" r="9"/><circle class="v-t" cx="11" cy="-3" r="3"/>' +
        '<path class="v-t" d="M-2 -9 L-2 -20 L9 -20 L11 -6"/>' +
        '<path class="' + tono + '" stroke="none" d="M-9 -37 Q-2 -41 5 -37 L6 -20 L-9 -20 Z"/>' +
        '<line class="v-t" x1="4" y1="-33" x2="12" y2="-26"/><circle class="v-f v-t" cx="-2" cy="-46.5" r="6"/>', o);
    },
    /* Hoja de papel, esquina superior izquierda en (x, y), 18 × 24. o.lineas: cuántos renglones (3). */
    hoja: function (x, y, o) {
      o = o || {};
      var l = '', k = o.lineas == null ? 3 : o.lineas;
      for (var i = 0; i < k; i++) l += '<line class="v-l" x1="4" y1="' + (7 + i * 5) + '" x2="' + (i === k - 1 ? 10 : 14) + '" y2="' + (7 + i * 5) + '"/>';
      return en(x, y, '<rect class="v-f v-t" x="0" y="0" width="18" height="24" rx="2"/>' + l, o);
    },
    /* Carpeta 26 × 20 con esquina superior izquierda en (x, y). */
    carpeta: function (x, y, o) { return en(x, y, '<path class="v-tinte v-t" d="M0 4 Q0 2 2 2 H9 L12 5 H24 Q26 5 26 7 V18 Q26 20 24 20 H2 Q0 20 0 18 Z"/>', o); },
    /* Casa con la base centrada en (x, y), 30 de ancho. */
    casa: function (x, y, o) { return en(x, y, '<rect class="v-f v-t" x="-13" y="-18" width="26" height="18"/><path class="v-tinte v-t" d="M-17 -18 L0 -32 L17 -18 Z"/><rect class="v-t" x="-4" y="-10" width="8" height="10"/>', o); },
    /* Árbol con la base en (x, y). */
    arbol: function (x, y, o) { return en(x, y, '<line class="v-t" x1="0" y1="0" x2="0" y2="-14"/><circle class="v-af" stroke="none" cx="0" cy="-22" r="10"/>', o); },
    /* Brote que nace en (x, y). */
    brote: function (x, y, o) { return en(x, y, '<path class="v-a" d="M0 0 V-12 M0 -8 Q-8 -10 -8 -17 Q0 -16 0 -8 M0 -11 Q8 -12 9 -19 Q1 -19 0 -11"/>', o); },
    sol: function (x, y, o) {
      var r = '';
      for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; r += '<line class="v-a" x1="' + n(Math.cos(a) * 13) + '" y1="' + n(Math.sin(a) * 13) + '" x2="' + n(Math.cos(a) * 17) + '" y2="' + n(Math.sin(a) * 17) + '"/>'; }
      return en(x, y, '<g class="v-girar" style="--t:14s">' + r + '</g><circle class="v-af" stroke="none" cx="0" cy="0" r="9"/>', o);
    },
    nube: function (x, y, o) { return en(x, y, '<path class="v-f v-t" d="M-14 6 Q-20 6 -20 0 Q-20 -6 -13 -6 Q-11 -13 -3 -12 Q4 -16 9 -9 Q18 -10 18 -2 Q18 6 11 6 Z"/>', o); },
    /* Sello de verificado centrado en (x, y), radio r (8). */
    check: function (x, y, o) { o = o || {}; var r = o.r || 8; return en(x, y, '<circle class="v-af" stroke="none" cx="0" cy="0" r="' + r + '"/><path class="v-sobre" d="M' + n(-r * 0.42) + ' 0 L' + n(-r * 0.08) + ' ' + n(r * 0.36) + ' L' + n(r * 0.46) + ' ' + n(-r * 0.34) + '"/>', o); },
    /* Punto de estado: o.tipo 'ok'|'revision'|'alerta'. */
    estado: function (x, y, o) { o = o || {}; var cl = { ok: 'v-okf', revision: 'v-revf', alerta: 'v-sf' }[o.tipo || 'ok']; return en(x, y, '<circle class="' + cl + '" stroke="none" cx="0" cy="0" r="' + (o.r || 4) + '"/>', o); },
    /* Marcador de lugar con la punta en (x, y). */
    pin: function (x, y, o) { return en(x, y, '<path class="v-sf" stroke="none" d="M0 0 C-9 -11 -9 -22 0 -22 C9 -22 9 -11 0 0 Z"/><circle class="v-f" stroke="none" cx="0" cy="-14" r="3.2"/>', o); },
    /* Pantalla o tablero w × h con esquina superior izquierda en (x, y); contenido en coordenadas locales. */
    pantalla: function (x, y, w, h, contenido, o) { return en(x, y, '<rect class="v-f v-t" x="0" y="0" width="' + w + '" height="' + h + '" rx="4"/>' + (contenido || ''), o); },
    /* Teléfono 22 × 38 con esquina superior izquierda en (x, y). */
    telefono: function (x, y, contenido, o) { return en(x, y, '<rect class="v-f v-t" x="0" y="0" width="22" height="38" rx="4"/><line class="v-t" x1="8" y1="33" x2="14" y2="33"/>' + (contenido || ''), o); },
    /* Barras verticales apoyadas en y, desde x. alturas: [..]. o.ancho (7), o.paso (10), o.animar: crecen en cadena. */
    barras: function (x, y, alturas, o) {
      o = o || {};
      var a = o.ancho || 7, p = o.paso || 10, s = '';
      for (var i = 0; i < alturas.length; i++) s += '<rect class="' + (i % 2 ? 'v-a2f' : 'v-af') + (o.animar ? ' v-crecer v-o-ic' : '') + '" style="--d:' + n(i * 0.25) + 's" stroke="none" x="' + (i * p) + '" y="' + (-alturas[i]) + '" width="' + a + '" height="' + alturas[i] + '" rx="1.5"/>';
      return en(x, y, s, o);
    },
    caja: function (x, y, o) { return en(x, y, '<rect class="v-tinte v-t" x="-10" y="-16" width="20" height="16" rx="1.5"/><line class="v-t" x1="-10" y1="-10" x2="10" y2="-10"/><line class="v-t" x1="0" y1="-16" x2="0" y2="-10"/>', o); },
    reloj: function (x, y, o) { o = o || {}; var r = o.r || 10; return en(x, y, '<circle class="v-f v-t" cx="0" cy="0" r="' + r + '"/><line class="v-t" x1="0" y1="0" x2="0" y2="' + n(-r * 0.6) + '"/><g class="v-girar" style="--t:' + (o.t || 3) + 's"><line class="v-s" x1="0" y1="0" x2="' + n(r * 0.7) + '" y2="0"/><circle cx="0" cy="0" r="' + r + '" stroke="none"/></g>', o); },
    /* Globo de diálogo w × 18 con esquina superior izquierda en (x, y). */
    burbuja: function (x, y, w, o) { return en(x, y, '<rect class="v-f v-t" x="0" y="0" width="' + w + '" height="18" rx="9"/><line class="v-l" x1="8" y1="9" x2="' + (w - 8) + '" y2="9"/>', o); },
    /* Línea de suelo a la altura y. */
    suelo: function (y, o) { o = o || {}; return '<line class="v-l" x1="' + (o.x1 == null ? 12 : o.x1) + '" y1="' + y + '" x2="' + (o.x2 == null ? 228 : o.x2) + '" y2="' + y + '"/>'; },
    /* Trazo libre. clase de color (v-t, v-a…) y, si se quiere dibujar, 'v-dibujar'. */
    trazo: function (d, o) { return '<path pathLength="1" d="' + d + '"' + attrs(o || { clase: 'v-t' }) + '/>'; },
    flecha: function (x1, y1, x2, y2, o) {
      var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos, s = Math.sin, L = 5;
      return '<g' + attrs(o || { clase: 'v-t' }) + '><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/><path d="M' + n(x2 - L * c(a - 0.5)) + ' ' + n(y2 - L * s(a - 0.5)) + ' L' + x2 + ' ' + y2 + ' L' + n(x2 - L * c(a + 0.5)) + ' ' + n(y2 - L * s(a + 0.5)) + '"/></g>';
    },
    /* Ícono del juego de Radar (ML_ICONOS), esquina superior izquierda en (x, y), lado tam. o.clase: 'v-ic-t' | 'v-ic-a' | 'v-ic-s'. */
    icono: function (nombre, x, y, tam, o) {
      o = o || {};
      return '<svg x="' + x + '" y="' + y + '" width="' + tam + '" height="' + tam + '" viewBox="0 0 48 48" class="' + (o.clase || 'v-ic-t') + '"' + (o.estilo ? ' style="' + o.estilo + '"' : '') + '>' + ((window.ML_ICONOS || {})[nombre] || '') + '</svg>';
    }
  };

  function montar() {
    var nodos = document.querySelectorAll('[data-vineta]');
    var obs = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('en-vista', e.isIntersecting); });
    }, { rootMargin: '80px' }) : null;
    Array.prototype.forEach.call(nodos, function (el) {
      var fn = registro[el.getAttribute('data-vineta')], dentro = '';
      try { dentro = fn ? fn(K) : ''; } catch (e) { console.error('[ML] viñeta ' + el.getAttribute('data-vineta'), e); }
      if (!dentro) dentro = K.icono('radar', 96, 36, 48, { clase: 'v-ic-a' });
      el.innerHTML = '<svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' + dentro + '</svg>';
      if (obs) obs.observe(el); else el.classList.add('en-vista');
    });
  }

  window.ML.vineta = function (nombre, fn) { registro[nombre] = fn; };
  window.ML.K = K;
  document.addEventListener('DOMContentLoaded', montar);
})();
