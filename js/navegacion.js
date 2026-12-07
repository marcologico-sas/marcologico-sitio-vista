/* marco Logico · navegación: menú móvil, hilo de progreso, revelado y contadores.
   No usa ML.escena. Se ejecuta en DOMContentLoaded. Cada bloque comprueba null. */
(function () {
  'use strict';

  var QUIEBRE_MENU = 1024;
  var QUIEBRE_HILO = 1280;
  var SECCIONES = ['portada', 'problema', 'metodo', 'radar', 'modulos', 'firma', 'fundador', 'contacto'];
  var HILO_DE_SECCION = { fundador: 'firma' };

  var reducir = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function clamp(v, a, b) {
    return Math.min(b, Math.max(a, v));
  }

  /* 1. Menú móvil */
  function iniciarMenu() {
    var boton = document.getElementById('boton-menu');
    var nav = document.getElementById('menu');
    if (!boton || !nav) return;

    function abierto() {
      return nav.classList.contains('es-abierto');
    }

    function cerrar(devolverFoco) {
      nav.classList.remove('es-abierto');
      boton.setAttribute('aria-expanded', 'false');
      if (devolverFoco) boton.focus();
    }

    boton.addEventListener('click', function () {
      if (abierto()) {
        cerrar(false);
      } else {
        nav.classList.add('es-abierto');
        boton.setAttribute('aria-expanded', 'true');
      }
    });

    var enlaces = nav.querySelectorAll('a');
    for (var i = 0; i < enlaces.length; i++) {
      enlaces[i].addEventListener('click', function () { cerrar(false); });
    }

    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && abierto()) cerrar(true);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= QUIEBRE_MENU && abierto()) cerrar(false);
    });
  }

  /* 2. Hilo de progreso */
  function iniciarHilo() {
    var hilo = document.getElementById('hilo');
    if (!hilo) return;

    var enlaces = hilo.querySelectorAll('a[data-hilo]');
    var secciones = [];
    for (var i = 0; i < SECCIONES.length; i++) {
      var el = document.getElementById(SECCIONES[i]);
      if (el) secciones.push({ id: SECCIONES[i], el: el });
    }

    var claveActual = null;
    var tintaActual = null;

    function marcarActual(clave) {
      if (clave === claveActual) return;
      for (var j = 0; j < enlaces.length; j++) {
        if (enlaces[j].getAttribute('data-hilo') === clave) {
          enlaces[j].classList.add('es-actual');
        } else {
          enlaces[j].classList.remove('es-actual');
        }
      }
      claveActual = clave;
    }

    function marcarTinta(tinta) {
      if (tinta === tintaActual) return;
      if (tinta) {
        hilo.classList.add('sobre-tinta');
      } else {
        hilo.classList.remove('sobre-tinta');
      }
      tintaActual = tinta;
    }

    function actualizar() {
      var mitad = window.innerHeight / 2;
      var sec = null;
      var id = null;

      for (var k = 0; k < secciones.length; k++) {
        var r = secciones[k].el.getBoundingClientRect();
        if (r.top <= mitad && r.bottom > mitad) {
          sec = secciones[k].el;
          id = secciones[k].id;
          break;
        }
      }

      if (sec) {
        marcarTinta(sec.classList.contains('escena--tinta'));
        marcarActual(HILO_DE_SECCION[id] || id);
      }

      var desplazado = window.pageYOffset || document.documentElement.scrollTop || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var avance = max > 0 ? clamp(desplazado / max, 0, 1) : 0;
      hilo.style.setProperty('--avance', avance.toFixed(4));
    }

    var pendiente = false;
    function pedir() {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(function () {
        pendiente = false;
        actualizar();
      });
    }

    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    pedir();
  }

  /* 3 y 4. Revelado y contadores */
  function ancestroRevelar(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (n.classList.contains('revelar')) return n;
    }
    return null;
  }

  function formatear(v) {
    return v.toLocaleString('es-CO');
  }

  function contar(el) {
    if (el.getAttribute('data-contado') === '1') return;
    el.setAttribute('data-contado', '1');

    var destino = parseInt(el.getAttribute('data-contar'), 10);
    if (isNaN(destino)) return;

    if (reducir) {
      el.textContent = formatear(destino);
      return;
    }

    var inicio = null;
    var duracion = 1200;
    el.textContent = formatear(0);

    function paso(ts) {
      if (inicio === null) inicio = ts;
      var t = clamp((ts - inicio) / duracion, 0, 1);
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = formatear(t < 1 ? Math.round(destino * e) : destino);
      if (t < 1) window.requestAnimationFrame(paso);
    }

    window.requestAnimationFrame(paso);
  }

  function activar(el) {
    el.classList.add('es-visible');
    if (el.hasAttribute && el.hasAttribute('data-contar')) contar(el);
    var internos = el.querySelectorAll('[data-contar]');
    for (var i = 0; i < internos.length; i++) contar(internos[i]);
  }

  function escalonar(el) {
    if (reducir) return;
    var k = 0;
    var hermano = el.previousElementSibling;
    while (hermano && hermano.classList.contains('revelar')) {
      k++;
      hermano = hermano.previousElementSibling;
    }
    if (k > 0) el.style.transitionDelay = Math.min(k * 70, 420) + 'ms';
  }

  function iniciarRevelado() {
    document.documentElement.classList.add('js');

    var revelables = document.querySelectorAll('.revelar');
    var contadores = document.querySelectorAll('[data-contar]');
    var objetivos = [];
    var i;

    for (i = 0; i < revelables.length; i++) {
      escalonar(revelables[i]);
      objetivos.push(revelables[i]);
    }

    for (i = 0; i < contadores.length; i++) {
      if (!ancestroRevelar(contadores[i])) objetivos.push(contadores[i]);
    }

    if (!('IntersectionObserver' in window)) {
      for (i = 0; i < objetivos.length; i++) activar(objetivos[i]);
      return;
    }

    var observador = new IntersectionObserver(function (entradas) {
      for (var j = 0; j < entradas.length; j++) {
        var entrada = entradas[j];
        if (entrada.isIntersecting || entrada.intersectionRatio > 0) {
          activar(entrada.target);
          observador.unobserve(entrada.target);
        }
      }
    }, { rootMargin: '0px 0px -12% 0px' });

    for (i = 0; i < objetivos.length; i++) observador.observe(objetivos[i]);
  }

  function iniciar() {
    iniciarMenu();
    iniciarHilo();
    iniciarRevelado();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
