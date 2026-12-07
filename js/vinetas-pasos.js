/* marco Logico · viñetas de la tabla «Agente C» (14 escenas, ESPEC.md). Lienzo SVG 240 × 120.
   Usa solo el kit K de js/vinetas.js y las clases de css/vinetas.css; ningún color escrito a mano. */
(function () {
  'use strict';
  var V = window.ML.vineta;

  // p-territorio: una profesional camina entre dos casas y un árbol; un niño la saluda.
  V('p-territorio', function (K) {
    return K.suelo(104) +
      K.casa(40, 104) +
      K.arbol(118, 104) +
      K.casa(196, 104) +
      K.persona(66, 104, { tono: 'senal', brazo: 'abajo', clase: 'v-caminar v-ir', estilo: '--dx:34px;--t:4s' }) +
      K.nino(150, 104, { tono: 'acento', brazo: 'saluda' });
  });

  // p-evidencia: una profesional levanta una hoja; sobre ella aparecen un pin de lugar y un sello de verificado.
  V('p-evidencia', function (K) {
    return K.suelo(104) +
      K.persona(90, 104, { tono: 'senal', brazo: 'arriba', objeto: K.hoja(-9, -22) }) +
      K.pin(103, 46, { clase: 'v-aparecer', estilo: '--t:4s;--d:0s' }) +
      K.check(105, 58, { r: 7, clase: 'v-aparecer', estilo: '--t:4s;--d:0.6s' });
  });

  // p-confianza: dos personas en orillas opuestas; un puente se dibuja entre ellas y una carpeta lo cruza.
  V('p-confianza', function (K) {
    return K.suelo(104) +
      K.trazo('M54 80 Q120 0 186 80', { clase: 'v-t v-dibujar' }) +
      K.persona(38, 104, { tono: 'tinta', brazo: 'frente' }) +
      K.persona(202, 104, { tono: 'acento', brazo: 'frente', espejo: true }) +
      K.carpeta(56, 34, { clase: 'v-ir', estilo: '--dx:100px;--dy:0px;--t:4s' });
  });

  // e-matriz: cuatro escalones se iluminan de abajo arriba mientras una persona sube.
  V('e-matriz', function (K) {
    var s = '', i, x, alto, t;
    for (i = 0; i < 4; i++) {
      x = 40 + i * 44;
      alto = (i + 1) * 16;
      t = 104 - alto;
      s += '<rect class="v-tinte v-t" x="' + x + '" y="' + t + '" width="44" height="' + alto + '"/>';
    }
    for (i = 0; i < 4; i++) {
      x = 40 + i * 44;
      alto = (i + 1) * 16;
      t = 104 - alto;
      s += '<rect class="v-a2f v-aparecer" style="--t:6s;--d:' + (i * 0.8) + 's" x="' + x + '" y="' + t + '" width="44" height="' + alto + '"/>';
    }
    return K.suelo(104) + s +
      K.persona(50, 88, { tono: 'senal', clase: 'v-caminar v-ida', estilo: '--dx:140px;--dy:-48px;--t:6s' });
  });

  // e-actividades: una facilitadora señala un rotafolio; tres personas atienden y una levanta la mano.
  V('e-actividades', function (K) {
    return K.suelo(104) +
      K.pantalla(18, 40, 52, 36,
        K.trazo('M8 26 L20 16 L30 24 L42 14', { clase: 'v-a v-dibujar' }) +
        '<line class="v-l" x1="8" y1="8" x2="44" y2="8"/>') +
      '<line class="v-t" x1="30" y1="76" x2="24" y2="104"/>' +
      '<line class="v-t" x1="58" y1="76" x2="64" y2="104"/>' +
      K.persona(100, 104, { tono: 'senal', brazo: 'frente', espejo: true }) +
      K.persona(128, 104, { tono: 'acento', brazo: 'abajo' }) +
      K.persona(156, 104, { tono: 'linea', brazo: 'abajo' }) +
      K.persona(184, 104, { tono: 'tinta', brazo: 'arriba', clase: 'v-saltar', estilo: '--dy:-4px;--t:1.2s' });
  });

  // e-componentes: una persona entrega una caja a una familia (adulto y niño) frente a una casa.
  V('e-componentes', function (K) {
    return K.suelo(104) +
      K.casa(214, 104) +
      K.persona(96, 104, { tono: 'acento', brazo: 'frente' }) +
      K.caja(112, 84, { clase: 'v-ir', estilo: '--dx:46px;--t:4s' }) +
      K.nino(150, 104, { tono: 'tinta', brazo: 'arriba', clase: 'v-saltar', estilo: '--dy:-3px;--t:1s' });
  });

  // e-proposito: una persona cuida un brote que crece; aparece un indicador de barras que sube.
  V('e-proposito', function (K) {
    return K.suelo(104) +
      K.persona(70, 104, { tono: 'tinta', brazo: 'frente', objeto: K.icono('gota', -4, -6, 14, { clase: 'v-ic-a' }) }) +
      K.brote(110, 104, { clase: 'v-crecer v-o-ic', estilo: '--t:5s' }) +
      K.barras(160, 104, [18, 30, 44], { animar: true, ancho: 8, paso: 12 });
  });

  // e-fin: un grupo de personas y un niño bajo un sol que gira, junto a un árbol grande.
  V('e-fin', function (K) {
    return K.suelo(104) +
      K.sol(44, 38, {}) +
      K.persona(92, 104, { tono: 'tinta', brazo: 'saluda' }) +
      K.persona(118, 104, { tono: 'acento', brazo: 'frente' }) +
      K.nino(140, 104, { tono: 'senal', brazo: 'arriba', clase: 'v-saltar', estilo: '--dy:-4px;--t:1.4s' }) +
      K.arbol(194, 104, { escala: 1.5, clase: 'v-latir', estilo: '--t:3s;--esc:1.04' });
  });

  // e-horizontal: tres columnas (barras, hoja con sello, nube); una persona camina de una a otra.
  V('e-horizontal', function (K) {
    return K.suelo(104) +
      K.barras(30, 104, [22, 34, 28], { animar: true, ancho: 7, paso: 10 }) +
      K.hoja(96, 62, { lineas: 3 }) +
      K.check(105, 78, { r: 7 }) +
      K.nube(190, 72, { clase: 'v-flotar', estilo: '--t:3s' }) +
      K.persona(70, 104, { tono: 'senal', brazo: 'abajo', clase: 'v-caminar v-ir', estilo: '--dx:92px;--t:6s' });
  });

  // r-plataforma: una persona frente a una pantalla grande donde seis puntos en círculo se encienden en cadena.
  V('r-plataforma', function (K) {
    var puntos = [[58, 14], [78, 24], [78, 44], [58, 54], [38, 44], [38, 24]];
    var c = '', i;
    for (i = 0; i < puntos.length; i++) {
      c += '<circle class="v-a2f v-aparecer" style="--t:4s;--d:' + (i * 0.5) + 's" cx="' + puntos[i][0] + '" cy="' + puntos[i][1] + '" r="4"/>';
    }
    return K.suelo(104) +
      K.pantalla(84, 18, 116, 68, c) +
      K.persona(50, 104, { tono: 'tinta', brazo: 'frente' });
  });

  // r-formular: una pantalla con celdas que se llenan en cadena, un reloj con la aguja girando y una persona con el brazo arriba.
  V('r-formular', function (K) {
    var pos = [[12, 12], [58, 12], [12, 36], [58, 36]];
    var c = '', i;
    for (i = 0; i < pos.length; i++) {
      c += '<rect class="v-tinte" x="' + pos[i][0] + '" y="' + pos[i][1] + '" width="40" height="18" rx="2"/>';
      c += '<rect class="v-af v-aparecer" style="--t:5s;--d:' + (i * 0.6) + 's" x="' + pos[i][0] + '" y="' + pos[i][1] + '" width="40" height="18" rx="2"/>';
    }
    return K.suelo(104) +
      K.pantalla(20, 26, 110, 62, c) +
      K.reloj(178, 58, { r: 18, t: 3 }) +
      K.persona(214, 104, { tono: 'acento', brazo: 'arriba' });
  });

  // r-evidencia: un teléfono muestra una foto; sale una hoja con pin y una auditora le pone el sello.
  V('r-evidencia', function (K) {
    return K.suelo(104) +
      K.telefono(34, 54, '<rect class="v-a2f" x="4" y="8" width="14" height="12" rx="2"/>') +
      K.en(78, 50, K.hoja(0, 0, { lineas: 2 }) + K.pin(9, 16), { clase: 'v-ir', estilo: '--dx:74px;--t:4s' }) +
      K.check(161, 62, { r: 8, clase: 'v-aparecer', estilo: '--t:4s;--d:1.5s' }) +
      K.persona(196, 104, { tono: 'senal', brazo: 'frente', espejo: true });
  });

  // r-semaforo: una pantalla con una barra de avance que se llena y tres puntos de semáforo que parpadean por turnos; una persona señala.
  V('r-semaforo', function (K) {
    return K.suelo(104) +
      K.pantalla(36, 34, 130, 58,
        '<rect class="v-tinte" x="14" y="18" width="102" height="8" rx="4"/>' +
        '<rect class="v-af v-llenar v-o-ci" x="14" y="18" width="102" height="8" rx="4"/>' +
        K.en(34, 42, K.estado(0, 0, { tipo: 'ok', r: 6 }), { clase: 'v-parpadear', estilo: '--t:3s;--d:0s' }) +
        K.en(64, 42, K.estado(0, 0, { tipo: 'revision', r: 6 }), { clase: 'v-parpadear', estilo: '--t:3s;--d:1s' }) +
        K.en(94, 42, K.estado(0, 0, { tipo: 'alerta', r: 6 }), { clase: 'v-parpadear', estilo: '--t:3s;--d:2s' })) +
      K.persona(200, 104, { tono: 'acento', brazo: 'frente', espejo: true });
  });

  // r-informe: hojas pequeñas entran a una hoja grande que recibe un sello; una persona la recibe con el brazo al frente.
  V('r-informe', function (K) {
    return K.suelo(104) +
      K.hoja(14, 60, { lineas: 2, clase: 'v-pasar', estilo: '--dx:86px;--t:3s;--d:0s' }) +
      K.hoja(14, 60, { lineas: 2, clase: 'v-pasar', estilo: '--dx:86px;--t:3s;--d:1s' }) +
      K.hoja(14, 60, { lineas: 2, clase: 'v-pasar', estilo: '--dx:86px;--t:3s;--d:2s' }) +
      K.hoja(122, 36, { escala: 2, lineas: 3 }) +
      K.check(146, 76, { r: 9, clase: 'v-aparecer', estilo: '--t:3s;--d:1.2s' }) +
      K.persona(200, 104, { tono: 'tinta', brazo: 'frente', espejo: true });
  });
})();
