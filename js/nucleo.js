/* marco Logico · núcleo del recorrido. Expone window.ML. Ver ESPEC.md. */
(function () {
  'use strict';
  gsap.registerPlugin(ScrollTrigger);
  var html = document.documentElement;
  html.classList.add('js');

  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqOscuro = window.matchMedia('(prefers-color-scheme: dark)');
  var definiciones = {};
  var vivas = [];
  var raiz = getComputedStyle(html);

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function tramo(p, a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function suave(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  /* Valor actual de --ml-<nombre>. Cambia con el esquema: vuelve a leerlo al recibir el evento 'ml:tema'. */
  function token(nombre) { return raiz.getPropertyValue('--ml-' + nombre).trim(); }

  /* ---------- Esquema claro, oscuro o según el sistema ---------- */
  function eleccion() { try { return localStorage.getItem('ml-tema') || 'sistema'; } catch (e) { return 'sistema'; } }
  function aplicarTema(avisar) {
    var e = eleccion();
    var oscuro = e === 'oscuro' || (e !== 'claro' && mqOscuro.matches);
    var nuevo = oscuro ? 'oscuro' : 'claro';
    var cambio = html.getAttribute('data-tema') !== nuevo;
    html.setAttribute('data-tema', nuevo);
    html.setAttribute('data-tema-eleccion', e);
    var botones = document.querySelectorAll('[data-tema-opcion]');
    for (var i = 0; i < botones.length; i++) botones[i].setAttribute('aria-pressed', String(botones[i].getAttribute('data-tema-opcion') === e));
    if (cambio && avisar) document.dispatchEvent(new CustomEvent('ml:tema', { detail: { tema: nuevo } }));
  }
  function fijarTema(e) { try { localStorage.setItem('ml-tema', e); } catch (x) {} aplicarTema(true); }
  if (mqOscuro.addEventListener) mqOscuro.addEventListener('change', function () { aplicarTema(true); });

  function montarTema() {
    var orden = ['claro', 'oscuro', 'sistema'];
    var botones = document.querySelectorAll('[data-tema-opcion]');
    Array.prototype.forEach.call(botones, function (b) {
      b.addEventListener('click', function () {
        var op = b.getAttribute('data-tema-opcion');
        /* En pantallas angostas solo se ve el botón activo: al pulsarlo, pasa al siguiente esquema. */
        if (b.getAttribute('aria-pressed') === 'true' && window.innerWidth < 768) op = orden[(orden.indexOf(op) + 1) % 3];
        fijarTema(op);
      });
    });
    aplicarTema(false);
  }

  /* ---------- Íconos ---------- */
  function svgIcono(nombre) {
    var t = (window.ML_ICONOS || {})[nombre];
    return t ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' + t + '</svg>' : '';
  }
  function montarIconos(dentro) {
    var n = (dentro || document).querySelectorAll('[data-icono]:not([data-listo])');
    for (var i = 0; i < n.length; i++) { n[i].innerHTML = svgIcono(n[i].getAttribute('data-icono')); n[i].setAttribute('data-listo', ''); }
  }

  /* Textura redonda con un ícono, para THREE.Sprite. Se pinta de forma asíncrona.
     op: { anillo: color del aro, fondo: color de relleno, trazo: color del ícono, tam: px (256), grosorAro: px (14) } */
  function texturaIcono(nombre, op) {
    op = op || {};
    var tam = op.tam || 256, aro = op.grosorAro || 14;
    var c = document.createElement('canvas'); c.width = c.height = tam;
    var x = c.getContext('2d');
    var tex = new THREE.CanvasTexture(c);
    x.beginPath(); x.arc(tam / 2, tam / 2, tam / 2 - aro / 2 - 2, 0, Math.PI * 2);
    x.fillStyle = op.fondo || token('surface'); x.fill();
    x.lineWidth = aro; x.strokeStyle = op.anillo || token('accent'); x.stroke();
    var trazo = ((window.ML_ICONOS || {})[nombre] || '').replace(/currentColor/g, op.trazo || token('ink'));
    var img = new Image();
    img.onload = function () { var m = tam * 0.24; x.drawImage(img, m, m, tam - 2 * m, tam - 2 * m); tex.needsUpdate = true; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="192" height="192" fill="none">' + trazo + '</svg>');
    tex.needsUpdate = true;
    return tex;
  }

  /* ---------- Rótulos DOM proyectados sobre una escena 3D ---------- */
  function rotulo(contenedor, texto, clase) {
    var s = document.createElement('span');
    s.className = 'rotulo' + (clase ? ' ' + clase : '');
    s.textContent = texto;
    contenedor.appendChild(s);
    return s;
  }
  var _v = null;
  /* Coloca el rótulo sobre el punto 3D (THREE.Vector3 en coordenadas de mundo). visible: boolean. */
  function ubicar(span, punto, camara, canvas, visible) {
    if (!_v) _v = new THREE.Vector3();
    _v.copy(punto).project(camara);
    var dentro = _v.z < 1 && _v.x > -1.05 && _v.x < 1.05 && _v.y > -1.05 && _v.y < 1.05;
    var x = (_v.x * 0.5 + 0.5) * canvas.clientWidth + canvas.offsetLeft;
    var y = (-_v.y * 0.5 + 0.5) * canvas.clientHeight + canvas.offsetTop;
    span.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-140%)';
    span.classList.toggle('es-visible', !!visible && dentro);
  }

  /* ---------- Lienzo 2D ajustado a la densidad de pantalla ---------- */
  function lienzo(canvas, alCambiar) {
    var o = { canvas: canvas, ctx: canvas.getContext('2d'), w: 0, h: 0, dpr: 1 };
    function medir() {
      o.dpr = Math.min(window.devicePixelRatio || 1, 2);
      o.w = canvas.clientWidth; o.h = canvas.clientHeight;
      canvas.width = Math.round(o.w * o.dpr); canvas.height = Math.round(o.h * o.dpr);
      o.ctx.setTransform(o.dpr, 0, 0, o.dpr, 0, 0);
      if (alCambiar) alCambiar(o);
    }
    medir();
    window.addEventListener('resize', medir);
    return o;
  }

  /* ---------- Escenas ligadas al scroll ---------- */
  function escena(nombre, def) { definiciones[nombre] = def; }

  function pasoActivo(v) {
    if (!v.pasos.length) return -1;
    var centro = window.innerHeight * (window.innerWidth < 900 ? 0.74 : 0.55);
    var mejor = -1, dist = Infinity;
    for (var i = 0; i < v.pasos.length; i++) {
      var r = v.pasos[i].getBoundingClientRect();
      var d = Math.abs((r.top + r.bottom) / 2 - centro);
      if (r.top < centro + 40 && d < dist) { dist = d; mejor = i; }
    }
    if (mejor < 0) mejor = 0;
    return mejor;
  }

  /* Enlaces internos con desplazamiento suave. Se hace aquí y no con scroll-behavior en CSS,
     porque esa propiedad desajusta las mediciones de ScrollTrigger al recargar o redimensionar. */
  function montarAnclas() {
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
      if (!a || a.getAttribute('href').length < 2) return;
      var destino = document.getElementById(a.getAttribute('href').slice(1));
      if (!destino) return;
      ev.preventDefault();
      window.scrollTo({ top: destino.getBoundingClientRect().top + window.pageYOffset - 64, behavior: mq.matches ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
    });
  }

  function montar() {
    montarTema();
    montarIconos();
    montarAnclas();
    var nodos = document.querySelectorAll('[data-escena]');
    Array.prototype.forEach.call(nodos, function (el) {
      var def = definiciones[el.getAttribute('data-escena')];
      if (!def) return;
      var v = { el: el, def: def, estado: null, creada: false, activa: false, objetivo: 0, actual: 0, paso: -1,
        pasos: Array.prototype.slice.call(el.querySelectorAll('.paso')) };
      vivas.push(v);
      ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom',
        onUpdate: function (s) { v.objetivo = s.progress; },
        onRefresh: function (s) { v.objetivo = s.progress; } });
      ScrollTrigger.create({ trigger: el, start: 'top bottom+=60%', end: 'bottom top-=60%',
        onToggle: function (s) {
          v.activa = s.isActive;
          if (v.activa && !v.creada) {
            v.creada = true;
            try { v.estado = def.crear ? def.crear(el) : {}; } catch (e) { console.error('[ML] escena ' + el.id, e); v.def = {}; }
            v.actual = v.objetivo;
          }
          if (v.creada && v.def.activar) v.def.activar(v.activa, v.estado, el);
        } });
    });
    document.addEventListener('ml:tema', function (ev) {
      for (var i = 0; i < vivas.length; i++) {
        var v = vivas[i];
        if (v.creada && v.def.tema) { try { v.def.tema(v.estado, ev.detail.tema); } catch (e) { console.error('[ML] tema ' + v.el.id, e); } }
      }
    });
    requestAnimationFrame(cuadro);
  }

  function cuadro(t) {
    for (var i = 0; i < vivas.length; i++) {
      var v = vivas[i];
      if (!v.activa || !v.creada) continue;
      v.actual = mq.matches ? v.objetivo : lerp(v.actual, v.objetivo, 0.17);
      if (Math.abs(v.actual - v.objetivo) < 0.0004) v.actual = v.objetivo;
      v.el.style.setProperty('--p', v.actual.toFixed(4));
      v.el.classList.toggle('es-iniciada', v.actual > 0.1);
      var n = pasoActivo(v);
      if (n !== v.paso) {
        if (v.pasos[v.paso]) v.pasos[v.paso].classList.remove('es-activo');
        if (v.pasos[n]) v.pasos[n].classList.add('es-activo');
        v.paso = n;
      }
      try {
        if (v.def.progreso) v.def.progreso(v.actual, v.estado, { paso: n, el: v.el, t: t / 1000 });
        if (v.def.cuadro) v.def.cuadro(t / 1000, v.estado, v.el);
      } catch (e) { console.error('[ML] escena ' + v.el.id, e); v.def = {}; }
    }
    requestAnimationFrame(cuadro);
  }

  window.ML = {
    get reducir() { return mq.matches; },
    get tema() { return html.getAttribute('data-tema'); },
    clamp: clamp, lerp: lerp, tramo: tramo, suave: suave, token: token, lienzo: lienzo, escena: escena,
    svgIcono: svgIcono, montarIconos: montarIconos, texturaIcono: texturaIcono, rotulo: rotulo, ubicar: ubicar, fijarTema: fijarTema
  };

  document.addEventListener('DOMContentLoaded', montar);
})();
