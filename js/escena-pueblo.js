/* marco Logico · escenas «pueblo-portada» y «pueblo-cierre»: un pueblo 3D que el radar revela. Agente A, ver ESPEC.md. */
(function () {
  'use strict';

  /* ---------- Constantes del mundo ---------- */
  var O_X = -42, O_Z = 32;                         /* origen del radar */
  var RUTAS_X = [0, 14, -14];                      /* calles a lo largo de X (eje z) */
  var RUTAS_Z = [0, 20, -20];                      /* calles a lo largo de Z (eje x) */
  /* Centros de los emblemáticos (incluye cultivos): las casas se alejan 7 unidades. */
  var EMBLEMAS = [[-9, -9], [9, -9], [9, 9], [-12, 9], [24, -6], [-27, -8], [-28, 20], [28, 20]];
  var PROFESIONALES = [[-12, 14], [4, -3], [20, -12], [-24, 2], [14, 16]];
  var POBLACION = [
    ['nino', -10, 12], ['nino', -15, 6], ['nino', 7, 8],
    ['familia', -20, -15], ['familia', 16, 15], ['familia', 3, -15], ['familia', -30, 14],
    ['accesible', 22, -2], ['accesible', -4, 4],
    ['adulto-mayor', 11, 11], ['adulto-mayor', -7, -4],
    ['brote', -28, 23], ['brote', 28, 23],
    ['genero', -18, -3]
  ];

  /* ---------- Utilidades ---------- */
  var semilla = 0;
  /* Pseudoaleatorio determinista: siempre la misma secuencia, así el pueblo no cambia entre visitas. */
  function azar() {
    semilla++;
    var v = Math.sin(semilla * 12.9898 + 78.233) * 43758.5453;
    return v - Math.floor(v);
  }
  function distanciaXZ(ax, az, bx, bz) {
    return Math.sqrt((ax - bx) * (ax - bx) + (az - bz) * (az - bz));
  }
  function distanciaO(x, z) { return distanciaXZ(x, z, O_X, O_Z); }

  /* Casas: lotes junto a las calles (desfase 4.4 a 6.4), la puerta mira a la calle. */
  function valida(h, aceptadas) {
    var i;
    for (i = 0; i < EMBLEMAS.length; i++) {
      if (distanciaXZ(h.x, h.z, EMBLEMAS[i][0], EMBLEMAS[i][1]) < 7) return false;
    }
    for (i = 0; i < RUTAS_X.length; i++) if (Math.abs(h.z - RUTAS_X[i]) < 2.5) return false;
    for (i = 0; i < RUTAS_Z.length; i++) if (Math.abs(h.x - RUTAS_Z[i]) < 2.5) return false;
    for (i = 0; i < aceptadas.length; i++) {
      if (distanciaXZ(h.x, h.z, aceptadas[i].x, aceptadas[i].z) < 5.5) return false;
    }
    return true;
  }
  function generarCasas(n) {
    var casas = [], intentos = 0, h, zc, xc, lado, desfase;
    while (casas.length < n && intentos < 4000) {
      intentos++;
      h = {};
      lado = azar() < 0.5 ? -1 : 1;
      desfase = 4.4 + azar() * 2;
      if (azar() < 0.5) {
        zc = RUTAS_X[Math.floor(azar() * RUTAS_X.length)];
        h.x = -38 + azar() * 76;
        h.z = zc + lado * desfase;
        h.eje = 'x';
      } else {
        xc = RUTAS_Z[Math.floor(azar() * RUTAS_Z.length)];
        h.x = xc + lado * desfase;
        h.z = -28 + azar() * 56;
        h.eje = 'z';
      }
      h.sg = -lado;
      h.a = 3 + azar() * 1.2;
      h.f = 3 + azar() * 1.2;
      if (valida(h, casas)) casas.push(h);
    }
    return casas;
  }
  var CASAS = generarCasas(34);

  /* ---------- Materiales y texturas: todo sale de tokens ---------- */
  /* Un material por (tipo, token, opacidad). Se guarda en e.mats para que tema() lo repinte. */
  function material(e, tipo, token, opacidad) {
    var op = opacidad === undefined ? 1 : opacidad;
    var clave = tipo + '|' + token + '|' + op;
    if (e.cache[clave]) return e.cache[clave];
    var m = tipo === 'malla' ? new THREE.MeshLambertMaterial({ flatShading: true }) : new THREE.LineBasicMaterial();
    if (op < 1) { m.transparent = true; m.opacity = op; }
    m.color.set(ML.token(token));
    e.cache[clave] = m;
    e.mats.push({ material: m, token: token });
    return m;
  }
  function textura(spec) {
    return ML.texturaIcono(spec.icono, {
      anillo: ML.token(spec.anillo), fondo: ML.token(spec.fondo), trazo: ML.token(spec.trazo)
    });
  }

  /* ---------- Piezas ---------- */
  /* Estructura revelable: un grupo con un sólido (mallas) y una radiografía (aristas). */
  function estructura(e, nombre, x, z, alto) {
    var g = new THREE.Group();
    g.position.set(x, 0, z);
    g.userData.nombre = nombre;
    var solido = new THREE.Group(), rayos = new THREE.Group();
    g.add(solido);
    g.add(rayos);
    e.pueblo.add(g);
    var S = { nombre: nombre, grupo: g, solido: solido, rayos: rayos, x: x, z: z, d: distanciaO(x, z), alto: alto, k: 0 };
    e.estructuras.push(S);
    return S;
  }
  /* Una pieza de una estructura: malla en el sólido y sus aristas en la radiografía, con la misma posición y giro. */
  function pieza(e, S, geo, token, x, y, z, giro) {
    var m = new THREE.Mesh(geo, material(e, 'malla', token));
    var l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), material(e, 'linea', 'muted', 0.55));
    m.position.set(x, y, z);
    if (giro) m.rotation.set(giro[0], giro[1], giro[2]);
    l.position.copy(m.position);
    l.rotation.copy(m.rotation);
    S.solido.add(m);
    S.rayos.add(l);
    return m;
  }
  /* Elemento fijo del terreno: siempre en sólido. */
  function fijo(e, geo, token, x, y, z) {
    var m = new THREE.Mesh(geo, material(e, 'malla', token));
    m.position.set(x, y, z);
    e.pueblo.add(m);
    return m;
  }
  /* Sprite con ícono de ML_ICONOS y aro de token; se pinta y se repinta desde tema(). */
  function sprite(e, icono, anillo, x, y, z) {
    var spec = { icono: icono, anillo: anillo, fondo: 'surface', trazo: 'ink' };
    spec.material = new THREE.SpriteMaterial({ map: textura(spec), depthTest: false, transparent: true });
    var s = new THREE.Sprite(spec.material);
    s.position.set(x, y, z);
    s.renderOrder = 10;
    e.pueblo.add(s);
    e.sprites.push(spec);
    return s;
  }

  /* ---------- Edificios emblemáticos ---------- */
  function iglesia(e) {
    var S = estructura(e, 'Iglesia', -9, -9, 15.3);
    S.grupo.rotation.y = Math.PI / 2;            /* la fachada mira a la calle transversal */
    pieza(e, S, new THREE.BoxGeometry(6, 5, 10), 'muro', 0, 2.5, 0);
    var forma = new THREE.Shape();
    forma.moveTo(-3.2, 0); forma.lineTo(3.2, 0); forma.lineTo(0, 3); forma.closePath();
    var techo = new THREE.ExtrudeGeometry(forma, { depth: 10, bevelEnabled: false });
    techo.translate(0, 5, -5);
    pieza(e, S, techo, 'techo', 0, 0, 0);
    pieza(e, S, new THREE.BoxGeometry(3, 10, 3), 'muro', 0, 5, 3.5);
    pieza(e, S, new THREE.BoxGeometry(1.2, 2, 0.1), 'ink', 0, 1, 5.05);
    pieza(e, S, new THREE.ConeGeometry(2.4, 3.5, 4), 'techo', 0, 11.75, 3.5, [0, Math.PI / 4, 0]);
    pieza(e, S, new THREE.BoxGeometry(0.2, 1.8, 0.2), 'ink', 0, 14.4, 3.5);
    pieza(e, S, new THREE.BoxGeometry(1, 0.2, 0.2), 'ink', 0, 14.6, 3.5);
    return S;
  }
  function alcaldia(e) {
    var S = estructura(e, 'Alcaldía', 9, -9, 11.6);
    pieza(e, S, new THREE.BoxGeometry(11, 5, 7), 'muro', 0, 2.5, 0);
    pieza(e, S, new THREE.BoxGeometry(12, 0.6, 8), 'techo', 0, 5.3, 0);
    var k;
    for (k = 0; k < 4; k++) {
      pieza(e, S, new THREE.CylinderGeometry(0.35, 0.35, 5, 8), 'muro', -3.6 + k * 2.4, 2.5, 3.9);
    }
    pieza(e, S, new THREE.BoxGeometry(7, 0.25, 1.2), 'muro', 0, 0.125, 4.9);
    pieza(e, S, new THREE.BoxGeometry(6, 0.25, 0.6), 'muro', 0, 0.375, 4.4);
    pieza(e, S, new THREE.CylinderGeometry(0.08, 0.08, 6, 6), 'ink', 0, 8.6, 0);
    pieza(e, S, new THREE.BoxGeometry(2, 1.2, 0.08), 'accent', 1, 10.6, 0);
    return S;
  }
  function parque(e) {
    var S = estructura(e, 'Parque', 9, 9, 4.0);
    pieza(e, S, new THREE.BoxGeometry(12, 0.12, 12), 'verde', 0, 0.06, 0);
    var arboles = [[-4.5, -4.5], [4.5, -4.5], [-4.5, 4.5], [4.5, 4.5], [0, -4.8], [0, 4.8]];
    var i, x, z;
    for (i = 0; i < arboles.length; i++) {
      x = arboles[i][0]; z = arboles[i][1];
      pieza(e, S, new THREE.CylinderGeometry(0.25, 0.3, 1.6, 6), 'techo', x, 0.92, z);
      pieza(e, S, new THREE.IcosahedronGeometry(1.5, 0), 'copa', x, 2.5, z);
    }
    pieza(e, S, new THREE.CylinderGeometry(1.8, 1.8, 0.4, 8), 'muro', 0, 0.32, 0);
    var postes = [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]];
    for (i = 0; i < postes.length; i++) {
      pieza(e, S, new THREE.BoxGeometry(0.2, 2, 0.2), 'ink', postes[i][0], 1.52, postes[i][1]);
    }
    pieza(e, S, new THREE.ConeGeometry(2.3, 1.4, 8), 'techo', 0, 3.22, 0);
    pieza(e, S, new THREE.BoxGeometry(2.2, 0.14, 0.6), 'techo', -3.2, 0.5, 0);
    pieza(e, S, new THREE.BoxGeometry(2.2, 0.14, 0.6), 'techo', 3.2, 0.5, 0);
    return S;
  }
  function escuela(e) {
    var S = estructura(e, 'Escuela', -12, 9, 4.5);
    pieza(e, S, new THREE.BoxGeometry(12, 3.6, 4), 'muro', -1, 1.8, 0);
    pieza(e, S, new THREE.BoxGeometry(4, 3.6, 8), 'muro', -5, 1.8, -2);
    pieza(e, S, new THREE.BoxGeometry(12.4, 0.3, 4.4), 'techo', -1, 3.85, 0, [0.1, 0, 0]);
    var k;
    for (k = 0; k < 5; k++) {
      pieza(e, S, new THREE.BoxGeometry(0.9, 0.9, 0.1), 'accent-300', -2.2 + k * 1.4, 1.9, 2.05);
    }
    pieza(e, S, new THREE.BoxGeometry(7, 0.08, 2), 'via', 1.5, 0.04, 3);
    pieza(e, S, new THREE.CylinderGeometry(0.06, 0.06, 4.5, 6), 'ink', 6.6, 2.25, 3);
    pieza(e, S, new THREE.BoxGeometry(1.2, 0.7, 0.05), 'accent', 7.2, 4.2, 3);
    return S;
  }
  function hospital(e) {
    var S = estructura(e, 'Hospital', 24, -6, 7.0);
    pieza(e, S, new THREE.BoxGeometry(9, 7, 7), 'muro', 0, 3.5, 0);
    pieza(e, S, new THREE.BoxGeometry(6, 3.5, 5), 'muro', 7.5, 1.75, 1);
    pieza(e, S, new THREE.BoxGeometry(2.6, 0.8, 0.1), 'accent', 0, 4.8, 3.55);
    pieza(e, S, new THREE.BoxGeometry(0.8, 2.6, 0.1), 'accent', 0, 4.8, 3.55);
    pieza(e, S, new THREE.BoxGeometry(1.4, 2, 0.1), 'ink', 0, 1, 3.55);
    pieza(e, S, new THREE.BoxGeometry(4.4, 0.3, 2.4), 'techo', 0, 2.7, 4.7);
    pieza(e, S, new THREE.BoxGeometry(0.2, 2.4, 0.2), 'muro', -1.9, 1.2, 4.6);
    pieza(e, S, new THREE.BoxGeometry(0.2, 2.4, 0.2), 'muro', 1.9, 1.2, 4.6);
    return S;
  }
  function emisora(e) {
    var S = estructura(e, 'Emisora', -27, -8, 17.6);
    pieza(e, S, new THREE.BoxGeometry(5, 3, 4), 'muro', 0, 1.5, 0);
    pieza(e, S, new THREE.CylinderGeometry(0.12, 0.5, 14, 4), 'ink', 0, 10, 0);
    var anillos = [12.5, 14.2, 15.6], i;
    for (i = 0; i < anillos.length; i++) {
      pieza(e, S, new THREE.TorusGeometry(1.1, 0.07, 6, 16), 'ink', 0, anillos[i], 0, [Math.PI / 2, 0, 0]);
    }
    pieza(e, S, new THREE.SphereGeometry(0.3, 8, 6), 'signal', 0, 17.3, 0);
    return S;
  }
  /* Cultivos: sin rótulo. */
  function cultivo(e, x, z) {
    var S = estructura(e, 'Cultivo', x, z, 0.25);
    var k;
    for (k = 0; k < 6; k++) {
      pieza(e, S, new THREE.BoxGeometry(12, 0.25, 0.7), 'copa', 0, 0.125, (k - 2.5) * 1.4);
    }
    return S;
  }

  /* ---------- Casas ---------- */
  function casa(e, h) {
    var S = estructura(e, 'Casa', h.x, h.z, 3.2);
    pieza(e, S, new THREE.BoxGeometry(h.a, 2.4, h.f), 'muro', 0, 1.2, 0);
    pieza(e, S, new THREE.ConeGeometry(0.75 * Math.max(h.a, h.f), 1.6, 4), 'techo', 0, 3.2, 0, [0, Math.PI / 4, 0]);
    if (h.eje === 'x') {
      pieza(e, S, new THREE.BoxGeometry(0.6, 1, 0.08), 'ink', 0, 0.5, h.sg * (h.f / 2 + 0.04));
    } else {
      pieza(e, S, new THREE.BoxGeometry(0.08, 1, 0.6), 'ink', h.sg * (h.a / 2 + 0.04), 0.5, 0);
    }
    return S;
  }

  /* ---------- Avatares y grupos de población (sprites que aparecen con el radar) ---------- */
  function profesional(e, x, z) {
    var sp = sprite(e, 'persona', 'signal', x, 8, z);
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([x, 0, z, x, 4.5, z]), 3));
    var linea = new THREE.Line(geo, material(e, 'linea', 'signal'));
    var disco = new THREE.Mesh(new THREE.CircleGeometry(0.7, 16), material(e, 'malla', 'signal'));
    disco.rotation.x = -Math.PI / 2;
    disco.position.set(x, 0.05, z);
    e.pueblo.add(linea);
    e.pueblo.add(disco);
    e.marcas.push({ d: distanciaO(x, z), k: 0, sprite: sp, escala: 4.6, linea: linea, disco: disco });
  }
  function poblacion(e, icono, x, z) {
    var sp = sprite(e, icono, 'accent', x, 4.2, z);
    e.marcas.push({ d: distanciaO(x, z), k: 0, sprite: sp, escala: 2.8, linea: null, disco: null });
  }

  /* ---------- Arcos del radar ---------- */
  var ARCOS = [['signal', 1, 0], ['ink', 0.6, 5], ['ink', 0.3, 10]];
  var PUNTOS_ARCO = 64;
  function arcos(e) {
    var i, geo, arr, linea;
    e.arcos = [];
    for (i = 0; i < ARCOS.length; i++) {
      geo = new THREE.BufferGeometry();
      arr = new Float32Array((PUNTOS_ARCO + 1) * 3);
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      linea = new THREE.Line(geo, material(e, 'linea', ARCOS[i][0], ARCOS[i][1]));
      linea.frustumCulled = false;
      e.pueblo.add(linea);
      e.arcos.push({ linea: linea, arr: arr, atras: ARCOS[i][2] });
    }
  }
  /* Arco de 90 grados desde la dirección +X hasta la dirección -Z, con centro en O. */
  function actualizarArcos(e, R) {
    var i, A, r, j, th;
    for (i = 0; i < e.arcos.length; i++) {
      A = e.arcos[i];
      r = R - A.atras;
      A.linea.visible = r > 0;
      if (r <= 0) continue;
      for (j = 0; j <= PUNTOS_ARCO; j++) {
        th = -(j / PUNTOS_ARCO) * Math.PI / 2;
        A.arr[j * 3] = O_X + r * Math.cos(th);
        A.arr[j * 3 + 1] = 0.3;
        A.arr[j * 3 + 2] = O_Z + r * Math.sin(th);
      }
      A.linea.geometry.attributes.position.needsUpdate = true;
    }
  }

  /* ---------- Revelado: la radiografía se convierte en sólido al paso del radar ---------- */
  function revelar(e, R) {
    var i, S, M, s;
    e.rev = R;
    for (i = 0; i < e.estructuras.length; i++) {
      S = e.estructuras[i];
      S.k = ML.clamp((R - S.d) / 8, 0, 1);
      S.solido.scale.y = Math.max(0.001, ML.suave(S.k));
      S.solido.visible = S.k > 0;
      S.rayos.visible = S.k < 1;
    }
    for (i = 0; i < e.marcas.length; i++) {
      M = e.marcas[i];
      M.k = ML.clamp((R - M.d) / 8, 0, 1);
      s = ML.suave(M.k);
      M.sprite.scale.setScalar(Math.max(0.001, M.escala * s));
      M.sprite.visible = M.k > 0;
      if (M.linea) {
        M.linea.visible = M.k > 0;
        M.disco.visible = M.k > 0;
        M.disco.scale.setScalar(Math.max(0.001, s));
      }
    }
    actualizarArcos(e, R);
  }

  /* ---------- Mundo ---------- */
  function construirMundo(e, casasVisibles) {
    var i, rayas, S;

    /* Suelo y vías */
    fijo(e, new THREE.BoxGeometry(84, 0.4, 64), 'suelo', 0, -0.2, 0);
    fijo(e, new THREE.BoxGeometry(84, 0.06, 3.2), 'via', 0, 0.03, 0);
    fijo(e, new THREE.BoxGeometry(3.2, 0.06, 64), 'via', 0, 0.03, 0);
    fijo(e, new THREE.BoxGeometry(60, 0.06, 2), 'via', 0, 0.03, -14);
    fijo(e, new THREE.BoxGeometry(60, 0.06, 2), 'via', 0, 0.03, 14);
    fijo(e, new THREE.BoxGeometry(2, 0.06, 44), 'via', -20, 0.03, 0);
    fijo(e, new THREE.BoxGeometry(2, 0.06, 44), 'via', 20, 0.03, 0);
    rayas = new THREE.BoxGeometry(1.2, 0.02, 0.18);
    for (i = 0; i <= 27; i++) fijo(e, rayas, 'muro', -40.5 + i * 3, 0.07, 0);

    /* Emblemáticos, cultivos y sus rótulos */
    var emblemas = [iglesia(e), alcaldia(e), parque(e), escuela(e), hospital(e), emisora(e)];
    cultivo(e, -28, 20);
    cultivo(e, 28, 20);
    for (i = 0; i < emblemas.length; i++) {
      S = emblemas[i];
      e.etiquetas.push({
        span: ML.rotulo(e.rotulos, S.nombre),
        punto: new THREE.Vector3(S.x, S.alto + 1.5, S.z),
        S: S
      });
    }

    /* Casas */
    for (i = 0; i < casasVisibles; i++) casa(e, CASAS[i]);

    /* Profesionales de campo y grupos de población */
    for (i = 0; i < PROFESIONALES.length; i++) profesional(e, PROFESIONALES[i][0], PROFESIONALES[i][1]);
    for (i = 0; i < POBLACION.length; i++) poblacion(e, POBLACION[i][0], POBLACION[i][1], POBLACION[i][2]);

    /* Arcos del radar */
    arcos(e);
  }

  /* ---------- Ciclo de vida de una escena ---------- */
  function construir(idCanvas, idRotulos, modo) {
    var canvas = document.getElementById(idCanvas);
    var e = {
      modo: modo,
      canvas: canvas,
      rotulos: document.getElementById(idRotulos),
      renderer: new THREE.WebGLRenderer({ canvas: canvas, antialias: true }),
      escena: new THREE.Scene(),
      camara: new THREE.PerspectiveCamera(36, 1, 0.1, 600),
      pueblo: new THREE.Group(),
      cache: {}, mats: [], sprites: [], estructuras: [], marcas: [], etiquetas: [], arcos: [],
      rev: -1e9, giro: 0, arrastrando: false,
      w: new THREE.Vector3()
    };
    e.pueblo.name = 'pueblo';
    e.escena.add(e.pueblo);
    e.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    e.renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    e.renderer.setClearColor(new THREE.Color(ML.token('cielo')));

    e.escena.add(new THREE.AmbientLight(new THREE.Color(1, 1, 1), 0.75));
    var sol = new THREE.DirectionalLight(new THREE.Color(1, 1, 1), 0.7);
    sol.position.set(30, 50, 20);
    e.escena.add(sol);

    construirMundo(e, window.innerWidth < 768 ? 22 : 34);

    window.addEventListener('resize', function () {
      e.renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    });
    if (modo === 'portada') enlazarArrastre(e);
    return e;
  }

  /* Arrastre horizontal: gira el pueblo hasta ±0.6 rad. No se llama preventDefault. */
  function enlazarArrastre(e) {
    var x0 = 0, g0 = 0;
    e.canvas.addEventListener('pointerdown', function (ev) {
      e.arrastrando = true;
      x0 = ev.clientX;
      g0 = e.giro;
    });
    window.addEventListener('pointermove', function (ev) {
      if (!e.arrastrando) return;
      e.giro = ML.clamp(g0 + (ev.clientX - x0) * 0.01, -0.6, 0.6);
    });
    window.addEventListener('pointerup', function () { e.arrastrando = false; });
    window.addEventListener('pointercancel', function () { e.arrastrando = false; });
  }

  function progreso(p, e, info) {
    var s = ML.suave(p);
    var portada = e.modo === 'portada';
    var ancho = window.innerWidth;
    var movil = ancho < 768;
    var R = portada ? 4 + s * 118 : 140;
    var c = e.camara, w = e.canvas.clientWidth, h = e.canvas.clientHeight, i, E;

    if (Math.abs(R - e.rev) > 0.05) revelar(e, R);

    if (portada) {
      if (!e.arrastrando) e.giro = ML.lerp(e.giro, 0, 0.06);
      e.pueblo.rotation.y = e.giro + (ML.reducir ? 0 : Math.sin(info.t * 0.25) * 0.05);
    }

    if (h > 0) c.aspect = w / h;
    if (portada) {
      c.position.set(ML.lerp(34, 10, s), ML.lerp(44, 30, s), ML.lerp(66, 52, s));
      if (movil) c.position.multiplyScalar(1.45);
      var desplazo = ancho >= 1280 ? -14 * (1 - s) : 0;
      c.lookAt(ML.lerp(8, 0, s) + desplazo, 0, ML.lerp(0, 2, s));
    } else {
      var a = 0.5 + p * 0.6 + (ML.reducir ? 0 : info.t * 0.03);
      c.position.set(Math.sin(a) * 60, 34, Math.cos(a) * 60);
      if (movil) c.position.multiplyScalar(1.3);
      c.lookAt(0, 0, 0);
    }
    c.updateProjectionMatrix();

    e.renderer.render(e.escena, c);

    /* Rótulos de los emblemáticos: se ubican sobre el mundo ya transformado por el giro del grupo. */
    for (i = 0; i < e.etiquetas.length; i++) {
      E = e.etiquetas[i];
      e.w.copy(E.punto).applyMatrix4(e.pueblo.matrixWorld);
      ML.ubicar(E.span, e.w, c, e.canvas, E.S.k >= 1);
    }
  }

  /* El esquema cambió: repinta materiales, fondo y texturas de los sprites. */
  function tema(e) {
    var i, sp;
    e.renderer.setClearColor(new THREE.Color(ML.token('cielo')));
    for (i = 0; i < e.mats.length; i++) e.mats[i].material.color.set(ML.token(e.mats[i].token));
    for (i = 0; i < e.sprites.length; i++) {
      sp = e.sprites[i];
      if (sp.material.map) sp.material.map.dispose();
      sp.material.map = textura(sp);
      sp.material.needsUpdate = true;
    }
  }

  function fabrica(idCanvas, idRotulos, modo) {
    return {
      crear: function () { return construir(idCanvas, idRotulos, modo); },
      progreso: progreso,
      tema: tema
    };
  }

  ML.escena('pueblo-portada', fabrica('lienzo-pueblo-portada', 'rotulos-pueblo-portada', 'portada'));
  ML.escena('pueblo-cierre', fabrica('lienzo-pueblo-cierre', 'rotulos-pueblo-cierre', 'cierre'));
})();
