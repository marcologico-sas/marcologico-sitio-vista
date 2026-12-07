/* marco Logico · escena «escalera» (la escalera de resultados). Agente B, ver ESPEC.md. */
(function () {
  'use strict';

  var NOMBRES = ['Actividades', 'Componentes', 'Propósito', 'Fin'];
  var TITULOS = ['La matriz', 'Actividades', 'Componentes', 'Propósito', 'Fin', 'Lógica horizontal'];
  var ETIQUETAS_PEDESTAL = ['Indicador', 'Medio de verificación', 'Supuesto'];
  var RETRASO_COLUMNA = [0, 0.35, 0.7];
  var ESCALA_PEDESTAL = 1.8;
  var ANGULO_ABIERTA = 80 * Math.PI / 180;
  var OFFSET_CAMARA = new THREE.Vector3(-26, 22, 30);
  var DERECHA = new THREE.Vector3(30, 0, 26).normalize();

  function xTerraza(i) { return i * 9; }
  function zTerraza(i) { return -i * 7; }
  function altoTerraza(i) { return 3 * (i + 1); }

  /* Registra un material cuyo color sale de un token. tema() lo vuelve a leer. */
  function registrar(e, token, linea) {
    var m = linea ? new THREE.LineBasicMaterial() : new THREE.MeshLambertMaterial({ flatShading: true });
    m.color.set(ML.token(token));
    var entrada = { material: m, token: token };
    e.tabla.push(entrada);
    return entrada;
  }
  function fijar(entrada, token) {
    if (entrada.token === token) return;
    entrada.token = token;
    entrada.material.color.set(ML.token(token));
  }
  function malla(grupo, geo, entrada, x, y, z) {
    var m = new THREE.Mesh(geo, entrada.material);
    m.position.set(x, y, z);
    grupo.add(m);
    return m;
  }
  function persona(grupo, x, z, cuerpo, cabeza) {
    malla(grupo, new THREE.CylinderGeometry(0.32, 0.4, 1.3, 10), cuerpo, x, 0.65, z);
    malla(grupo, new THREE.SphereGeometry(0.34, 10, 8), cabeza, x, 1.64, z);
  }

  /* Maquetas de cada terraza: coordenadas locales, origen en el centro de la cara superior. */
  function poblarMaqueta(e, i, m) {
    var cabeza = e.muro;
    if (i === 0) { /* Actividades: un taller */
      malla(m, new THREE.BoxGeometry(3, 0.9, 1.6), e.techo, -1, 0.45, -2.4);
      persona(m, -3.6, -2.4, e.acento, cabeza);
      persona(m, 1.6, -2.4, e.tinta, cabeza);
      persona(m, -1, -4.4, e.tinta, cabeza);
      persona(m, -1, -0.6, e.tinta, cabeza);
      malla(m, new THREE.BoxGeometry(0.08, 2, 0.08), e.tinta, 3.9, 1, -3.4);
      malla(m, new THREE.BoxGeometry(0.08, 2, 0.08), e.tinta, 4.9, 1, -3.4);
      malla(m, new THREE.BoxGeometry(1.4, 1.1, 0.08), e.muro, 4.4, 1.7, -3.4);
    } else if (i === 1) { /* Componentes: lo entregado */
      var caja = new THREE.BoxGeometry(1.1, 0.9, 1.1);
      malla(m, caja, e.techo, -5.1, 0.45, -2.4);
      malla(m, caja, e.techo, -3.9, 0.45, -2.4);
      malla(m, caja, e.techo, -2.7, 0.45, -2.4);
      malla(m, caja, e.techo, -4.5, 1.35, -2.4);
      malla(m, caja, e.techo, -3.3, 1.35, -2.4);
      var kit = new THREE.BoxGeometry(0.9, 0.5, 0.6);
      malla(m, kit, e.acento3, 0.2, 0.25, -2.4);
      malla(m, kit, e.acento3, 1.4, 0.25, -2.4);
      malla(m, kit, e.acento3, 0.8, 0.25, -3.5);
      persona(m, 3.6, -2.4, e.tinta, cabeza);
    } else if (i === 2) { /* Propósito: lo que cambia */
      var casa = new THREE.BoxGeometry(1.8, 1.4, 1.8);
      var tejado = new THREE.ConeGeometry(1.5, 0.9, 4);
      var brote = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6);
      var copa = new THREE.IcosahedronGeometry(0.35, 0);
      var xs = [-5, 0, 5];
      for (var k = 0; k < 3; k++) {
        var x = xs[k];
        malla(m, casa, e.muro, x, 0.7, -2.6);
        malla(m, tejado, e.techo, x, 1.85, -2.6).rotation.y = Math.PI / 4;
        persona(m, x + 1.5, -0.8, e.tinta, cabeza);
        malla(m, brote, e.copa, x - 1.5, 0.4, -0.8);
        malla(m, copa, e.copa, x - 1.5, 0.95, -0.8);
      }
    } else { /* Fin: la transformación */
      malla(m, new THREE.CylinderGeometry(0.35, 0.45, 2.4, 8), e.techo, -4, 1.2, -2.5);
      malla(m, new THREE.IcosahedronGeometry(2.2, 1), e.copa, -4, 3.9, -2.5);
      for (var a = 0; a < 5; a++) {
        var ang = a * 2 * Math.PI / 5;
        persona(m, 2.5 + 2 * Math.cos(ang), -2.5 + 2 * Math.sin(ang), e.tinta, cabeza);
      }
      malla(m, new THREE.CylinderGeometry(0.05, 0.05, 3, 6), e.tinta, 6.5, 1.5, -3.5);
      malla(m, new THREE.BoxGeometry(1.2, 0.7, 0.06), e.acento, 7.1, 2.6, -3.5);
    }
  }

  function construirTerraza(e, i) {
    var xc = xTerraza(i), zc = zTerraza(i), alto = altoTerraza(i);
    var top = registrar(e, 'suelo');
    var geo = new THREE.BoxGeometry(16, alto, 10);
    var lado = e.muro.material;
    /* Orden de caras de BoxGeometry: +x, -x, +y (cara superior), -y, +z, -z. */
    var bloque = new THREE.Mesh(geo, [lado, lado, top.material, lado, lado, lado]);
    bloque.position.set(xc, alto / 2, zc);
    e.escena.add(bloque);

    var borde = registrar(e, 'muted', true);
    var bordes = new THREE.LineSegments(new THREE.EdgesGeometry(geo), borde.material);
    bordes.position.copy(bloque.position);
    e.escena.add(bordes);

    var maqueta = new THREE.Group();
    maqueta.position.set(xc, alto, zc);
    e.escena.add(maqueta);
    poblarMaqueta(e, i, maqueta);

    e.terrazas.push({ top: top, borde: borde, maqueta: maqueta, objetivoMaqueta: 1 });
    e.etiquetas.push(ML.rotulo(e.rotulos, NOMBRES[i]));
    e.puntosEtiqueta.push(new THREE.Vector3(xc - 8, alto, zc + 5));
  }

  /* Pedestales con indicador, medio de verificación y supuesto en el borde delantero. */
  function construirPedestales(e, i) {
    var xc = xTerraza(i), zc = zTerraza(i), alto = altoTerraza(i);
    var esfera = new THREE.SphereGeometry(0.45, 10, 8);
    for (var t = 0; t < 3; t++) {
      var xp = xc + (t - 1) * 4.5, zp = zc + 2.6;
      var grupo = new THREE.Group();
      grupo.position.set(xp, alto, zp);
      grupo.scale.setScalar(0.001);
      grupo.visible = false;
      e.escena.add(grupo);
      malla(grupo, new THREE.CylinderGeometry(0.6, 0.6, 0.3, 16), e.acento, 0, 0.15, 0);
      if (t === 0) {
        malla(grupo, new THREE.TorusGeometry(0.55, 0.09, 8, 16, Math.PI), e.acento, 0, 0.4, 0);
        malla(grupo, new THREE.BoxGeometry(0.05, 0.5, 0.05), e.acento, 0, 0.6, 0.03).rotation.z = 0.5;
      } else if (t === 1) {
        malla(grupo, new THREE.BoxGeometry(0.8, 1.1, 0.08), e.acento, 0, 0.85, 0);
        malla(grupo, new THREE.BoxGeometry(0.5, 0.08, 0.1), e.papel, 0, 0.7, 0.05);
        malla(grupo, new THREE.BoxGeometry(0.5, 0.08, 0.1), e.papel, 0, 0.98, 0.05);
      } else {
        malla(grupo, esfera, e.acento, -0.45, 0.85, 0);
        malla(grupo, esfera, e.acento, 0.45, 0.85, 0);
        malla(grupo, esfera, e.acento, 0, 1.2, 0);
      }
      e.columnas.push({ grupo: grupo, retraso: RETRASO_COLUMNA[t], escala: 0.001 });
      if (i === 1) {
        e.etiquetasPedestal.push(ML.rotulo(e.rotulos, ETIQUETAS_PEDESTAL[t]));
        e.puntosPedestal.push(new THREE.Vector3(xp, alto + 3.6, zp));
      }
    }
  }

  /* Escalera de tres peldaños hacia la terraza i+1, con su puerta de supuestos en lo alto. */
  function construirEscalera(e, i) {
    var xc = xTerraza(i), zc = zTerraza(i), base = altoTerraza(i), base2 = altoTerraza(i + 1);
    var k, h;
    for (k = 1; k <= 3; k++) {
      h = base + k;
      malla(e.escena, new THREE.BoxGeometry(2, h, 4), e.muro, xc + 8 + (k - 0.5) * 2, h / 2, zc);
    }
    var gx = xc + 13;
    var poste = new THREE.BoxGeometry(0.25, 2.6, 0.25);
    malla(e.escena, poste, e.tinta, gx - 0.9, base2 + 1.3, zc);
    malla(e.escena, poste, e.tinta, gx + 0.9, base2 + 1.3, zc);
    malla(e.escena, new THREE.BoxGeometry(2.4, 0.25, 0.25), e.tinta, gx, base2 + 2.725, zc);

    var pivote = new THREE.Group();
    pivote.position.set(gx - 0.9, base2 + 1.8, zc);
    e.escena.add(pivote);
    var barrera = registrar(e, 'signal');
    var barra = new THREE.Mesh(new THREE.BoxGeometry(2, 0.25, 0.12), barrera.material);
    barra.position.set(1, 0, 0);
    pivote.add(barra);

    e.puertas.push({
      pivote: pivote, barrera: barrera, angulo: 0, objetivo: 0,
      etiqueta: ML.rotulo(e.rotulos, 'Supuestos'),
      punto: new THREE.Vector3(gx, base2 + 3.2, zc)
    });
  }

  /* La gestora: se distingue por el color de señal, la carpeta y el icono sobre la cabeza. */
  function construirGestora(e) {
    var grupo = new THREE.Group();
    malla(grupo, new THREE.CylinderGeometry(0.42, 0.55, 1.7, 12), e.senal, 0, 0.85, 0);
    malla(grupo, new THREE.SphereGeometry(0.42, 12, 8), e.muro, 0, 2.07, 0);
    malla(grupo, new THREE.BoxGeometry(0.7, 0.9, 0.12), e.acento, 0.72, 0.9, 0);
    var sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: ML.texturaIcono('persona', { anillo: ML.token('signal') }) }));
    sprite.scale.set(2.4, 2.4, 1);
    sprite.position.set(0, 3.7, 0);
    grupo.add(sprite);
    grupo.position.set(0, altoTerraza(0), zTerraza(0) + 4.2);
    e.escena.add(grupo);
    e.gestora = { grupo: grupo, sprite: sprite };
  }

  function crear() {
    var canvas = document.getElementById('lienzo-escalera');
    var e = {
      canvas: canvas,
      rotulos: document.getElementById('rotulos-escalera'),
      nivelEl: document.getElementById('matriz-nivel'),
      cuentaEl: document.getElementById('matriz-cuenta'),
      renderer: new THREE.WebGLRenderer({ canvas: canvas, antialias: true }),
      escena: new THREE.Scene(),
      camara: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400),
      tabla: [], terrazas: [], puertas: [], columnas: [],
      etiquetas: [], puntosEtiqueta: [], etiquetasPedestal: [], puntosPedestal: [],
      gestora: null, gestoraNivel: 0, paso: -2, nivel: -2, t5: 0,
      H: window.innerWidth < 768 ? 21 : 15,
      objetivo: new THREE.Vector3(13.5, 6, -10.5)
    };
    e.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    e.renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    e.renderer.setClearColor(new THREE.Color(ML.token('cielo')));

    e.escena.add(new THREE.AmbientLight(new THREE.Color(1, 1, 1), 0.75));
    var sol = new THREE.DirectionalLight(new THREE.Color(1, 1, 1), 0.7);
    sol.position.set(30, 50, 20);
    e.escena.add(sol);

    e.muro = registrar(e, 'muro');
    e.tinta = registrar(e, 'ink');
    e.acento = registrar(e, 'accent');
    e.acento3 = registrar(e, 'accent-300');
    e.techo = registrar(e, 'techo');
    e.copa = registrar(e, 'copa');
    e.senal = registrar(e, 'signal');
    e.papel = registrar(e, 'paper');

    var i;
    for (i = 0; i < 4; i++) construirTerraza(e, i);
    for (i = 0; i < 3; i++) construirEscalera(e, i);
    for (i = 0; i < 4; i++) construirPedestales(e, i);
    construirGestora(e);

    window.addEventListener('resize', function () {
      e.renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    });
    return e;
  }

  function pintar(e, nivel) {
    var i, T, j, G;
    for (i = 0; i < 4; i++) {
      T = e.terrazas[i];
      if (i === nivel) { fijar(T.top, 'tinte-fuerte'); fijar(T.borde, 'accent'); }
      else if (i < nivel) { fijar(T.top, 'tinte'); fijar(T.borde, 'muted'); }
      else { fijar(T.top, 'suelo'); fijar(T.borde, 'muted'); }
      T.objetivoMaqueta = (nivel === -1 || i <= nivel) ? 1 : 0.001;
    }
    for (j = 0; j < 3; j++) {
      G = e.puertas[j];
      var abierta = nivel > j;
      G.objetivo = abierta ? ANGULO_ABIERTA : 0;
      fijar(G.barrera, abierta ? 'accent' : 'signal');
    }
  }

  function encuadrar(e, paso, nivel, W, t) {
    var H = W < 768 ? 21 : 15;
    var general = paso === 0 || paso === 5;
    var destino = new THREE.Vector3();
    var Hd;
    if (general) { destino.set(13.5, 8, -10.5); Hd = H * 1.45; }
    else { destino.set(nivel * 9, 3 * (nivel + 1) + 1, -nivel * 7); Hd = H; }
    /* En pantallas verticales el ancho visible manda: se abre el encuadre para que quepa la terraza. */
    var asp = e.canvas.clientHeight > 0 ? e.canvas.clientWidth / e.canvas.clientHeight : 1;
    if (asp < 1) Hd = Hd * 0.62 / Math.max(asp, 0.5);
    if (W >= 1280) destino.addScaledVector(DERECHA, 7);
    else destino.y -= 5;
    var r = ML.reducir ? 1 : 0.07;
    e.objetivo.x = ML.lerp(e.objetivo.x, destino.x, r);
    e.objetivo.y = ML.lerp(e.objetivo.y, destino.y, r);
    e.objetivo.z = ML.lerp(e.objetivo.z, destino.z, r);
    e.H = ML.lerp(e.H, Hd, r);

    var aspecto = e.canvas.clientHeight > 0 ? e.canvas.clientWidth / e.canvas.clientHeight : 1;
    var c = e.camara;
    c.left = -e.H * aspecto; c.right = e.H * aspecto; c.top = e.H; c.bottom = -e.H;
    c.position.copy(e.objetivo).add(OFFSET_CAMARA);
    c.lookAt(e.objetivo);
    c.updateProjectionMatrix();
  }

  function progreso(p, e, info) {
    var paso = Math.max(0, Math.min(5, info.paso));
    var t = info.t;
    var reducir = ML.reducir;
    var i, T, G, C;

    if (paso !== e.paso) {
      e.paso = paso;
      if (e.nivelEl) e.nivelEl.textContent = TITULOS[paso];
      if (e.cuentaEl) e.cuentaEl.textContent = (paso >= 1 && paso <= 4) ? paso + ' de 4' : '';
      if (paso === 5) e.t5 = t;
    }

    var nivel = paso === 0 ? -1 : (paso === 5 ? 4 : paso - 1);
    if (nivel !== e.nivel) { e.nivel = nivel; pintar(e, nivel); }
    if (nivel >= 0) e.gestoraNivel = Math.min(nivel, 3);

    /* Maquetas: se levantan al llegar a su terraza. */
    for (i = 0; i < 4; i++) {
      T = e.terrazas[i];
      T.maqueta.scale.y = Math.max(0.001, ML.lerp(T.maqueta.scale.y, T.objetivoMaqueta, reducir ? 1 : 0.1));
    }

    /* Puertas de supuestos. */
    for (i = 0; i < 3; i++) {
      G = e.puertas[i];
      G.angulo = ML.lerp(G.angulo, G.objetivo, reducir ? 1 : 0.1);
      G.pivote.rotation.z = G.angulo;
    }

    /* Pedestales del paso 5, escalonados. */
    for (i = 0; i < e.columnas.length; i++) {
      C = e.columnas[i];
      var obj = (paso === 5 && (reducir || t - e.t5 >= C.retraso)) ? ESCALA_PEDESTAL : 0.001;
      C.escala = ML.lerp(C.escala, obj, reducir ? 1 : 0.1);
      if (Math.abs(C.escala - obj) < 0.001) C.escala = obj;
      C.grupo.scale.setScalar(Math.max(0.001, C.escala));
      C.grupo.visible = paso === 5 || C.escala > 0.01;
    }

    /* La gestora: se oculta solo en el paso 0 y sube de terraza en terraza. */
    var g = e.gestora;
    g.grupo.visible = paso !== 0;
    var n = e.gestoraNivel;
    var vaiven = reducir ? 0 : Math.sin(t * 2 * Math.PI / 5) * 4.5;
    var rr = reducir ? 1 : 0.06;
    g.grupo.position.x = ML.lerp(g.grupo.position.x, xTerraza(n) + vaiven, rr);
    g.grupo.position.y = ML.lerp(g.grupo.position.y, altoTerraza(n), rr);
    g.grupo.position.z = ML.lerp(g.grupo.position.z, zTerraza(n) + 4.2, rr);

    encuadrar(e, paso, Math.max(0, nivel), window.innerWidth, t);

    e.renderer.render(e.escena, e.camara);

    /* Rótulos sobre la escena. */
    for (i = 0; i < 4; i++) {
      ML.ubicar(e.etiquetas[i], e.puntosEtiqueta[i], e.camara, e.canvas, true);
      e.etiquetas[i].classList.toggle('rotulo--activo', i === nivel);
    }
    for (i = 0; i < 3; i++) {
      G = e.puertas[i];
      ML.ubicar(G.etiqueta, G.punto, e.camara, e.canvas, nivel === i);
    }
    for (i = 0; i < e.etiquetasPedestal.length; i++) {
      ML.ubicar(e.etiquetasPedestal[i], e.puntosPedestal[i], e.camara, e.canvas, paso === 5);
    }
  }

  /* Esquema claro u oscuro: relee los tokens y regenera la textura de la gestora. */
  function tema(e) {
    e.renderer.setClearColor(new THREE.Color(ML.token('cielo')));
    for (var i = 0; i < e.tabla.length; i++) {
      e.tabla[i].material.color.set(ML.token(e.tabla[i].token));
    }
    var material = e.gestora.sprite.material;
    if (material.map) material.map.dispose();
    material.map = ML.texturaIcono('persona', { anillo: ML.token('signal') });
    material.needsUpdate = true;
  }

  ML.escena('escalera', { crear: crear, progreso: progreso, tema: tema });
})();
