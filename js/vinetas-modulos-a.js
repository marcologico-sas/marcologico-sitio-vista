/* marco Logico · viñetas de módulos A (Agente D1): m01 a m07 y m03p. Lienzo 240 × 120. Ver ESPEC.md, «Kit de viñetas». */
(function () {
  'use strict';
  var V = window.ML.vineta;

  // Identidad: tres personas; cada una recibe por turnos su credencial y la del centro saluda.
  V('mod-m01', function (K) {
    return K.persona(48, 104, { tono: 'tinta' }) +
      K.persona(120, 104, { tono: 'acento', brazo: 'saluda' }) +
      K.persona(192, 104, { tono: 'linea' }) +
      K.g(K.icono('identidad', 36, 22, 24, { clase: 'v-ic-a' }), { clase: 'v-aparecer', estilo: '--t:6s;--d:0s' }) +
      K.g(K.icono('identidad', 108, 22, 24, { clase: 'v-ic-a' }), { clase: 'v-aparecer', estilo: '--t:6s;--d:2s' }) +
      K.g(K.icono('identidad', 180, 22, 24, { clase: 'v-ic-a' }), { clase: 'v-aparecer', estilo: '--t:6s;--d:4s' });
  });

  // Bitácora: una persona actúa frente a una pantalla y, a la derecha, los renglones de la bitácora se van llenando bajo un escudo.
  V('mod-m02', function (K) {
    var ys = [12, 28, 44, 60], filas = '', i;
    for (i = 0; i < ys.length; i++) {
      filas += '<circle class="v-af" stroke="none" cx="9" cy="' + ys[i] + '" r="2.5"/>' +
        K.trazo('M16 ' + ys[i] + ' H62', { clase: 'v-t v-fino v-llenar v-o-ci', estilo: '--t:5s;--d:' + (i * 0.6) + 's' });
    }
    var pantalla = '<line class="v-l" x1="10" y1="12" x2="62" y2="12"/>' +
      '<line class="v-l" x1="10" y1="20" x2="44" y2="20"/>' +
      K.barras(14, 38, [10, 16, 12, 22], { ancho: 8, paso: 12 });
    return K.icono('escudo', 175, 8, 20, { clase: 'v-ic-a' }) +
      K.pantalla(54, 40, 80, 46, pantalla) +
      K.persona(34, 104, { tono: 'acento', brazo: 'frente' }) +
      K.pantalla(150, 36, 72, 68, filas);
  });

  // Marco lógico: un árbol de problemas (raíces bajo el suelo) se dibuja; sus ramas se convierten en una matriz de cuatro filas; una persona escribe con lápiz.
  V('mod-m03', function (K) {
    var ys = [26, 42, 58, 74], xs = [136, 160, 184], celdas = '', r, c;
    for (r = 0; r < ys.length; r++) {
      for (c = 0; c < xs.length; c++) {
        celdas += '<rect class="' + (r === 0 ? 'v-a2f' : 'v-f') + ' v-t v-fino" x="' + xs[c] + '" y="' + ys[r] + '" width="22" height="12" rx="2"/>';
      }
    }
    var raiz = 'M55 104 V66 M55 72 L38 56 M55 72 L74 56 M55 66 L46 46 M55 66 L64 46 M55 104 L44 111 M55 104 L66 111';
    return K.suelo(104) +
      K.trazo(raiz, { clase: 'v-t v-dibujar', estilo: '--t:5s;--d:0s' }) +
      K.g(celdas, { clase: 'v-aparecer', estilo: '--t:5s;--d:2.5s' }) +
      K.persona(112, 104, { tono: 'acento', brazo: 'frente', clase: 'v-saltar', estilo: '--dy:-2px;--t:.8s', objeto: K.trazo('M0 0 H9', { clase: 'v-a' }) });
  });

  // Programas estandarizados: tres tarjetas salen de un libro (programa), se acomodan en árbol y una persona las recibe.
  V('mod-m03p', function (K) {
    return K.icono('programa', 18, 50, 40, { clase: 'v-ic-t' }) +
      K.trazo('M125 38 V50 H93 V62 M125 50 H157 V62', { clase: 'v-l v-dibujar', estilo: '--t:5s;--d:0s' }) +
      K.hoja(30, 50, { clase: 'v-ir', estilo: '--dx:86px;--dy:-36px;--t:4.5s;--d:0s' }) +
      K.hoja(36, 56, { clase: 'v-ir', estilo: '--dx:48px;--dy:6px;--t:4.5s;--d:.3s' }) +
      K.hoja(42, 60, { clase: 'v-ir', estilo: '--dx:106px;--dy:2px;--t:4.5s;--d:.6s' }) +
      K.persona(200, 104, { tono: 'tinta', brazo: 'frente' });
  });

  // Planificación: una tarjeta se desliza de la primera columna a la tercera del tablero; una persona la empuja.
  V('mod-m04', function (K) {
    var tablero = '<line class="v-l" x1="50" y1="0" x2="50" y2="66"/>' +
      '<line class="v-l" x1="100" y1="0" x2="100" y2="66"/>' +
      '<line class="v-t v-fino" x1="0" y1="14" x2="150" y2="14"/>' +
      '<rect class="v-a2f" stroke="none" x="7" y="44" width="36" height="14" rx="3"/>' +
      '<rect class="v-a2f" stroke="none" x="57" y="24" width="36" height="14" rx="3"/>' +
      '<rect class="v-a2f" stroke="none" x="107" y="44" width="36" height="14" rx="3"/>' +
      '<rect class="v-af v-ir" stroke="none" x="7" y="24" width="36" height="14" rx="3" style="--dx:100px;--dy:0px;--t:5s"/>';
    return K.pantalla(18, 14, 150, 66, tablero) +
      K.persona(190, 104, { tono: 'acento', brazo: 'frente', clase: 'v-ir v-caminar', estilo: '--dx:-8px;--t:5s' });
  });

  // Indicadores: una persona junto a un medidor cuya aguja oscila; a su lado, la meta late.
  V('mod-m05', function (K) {
    return K.trazo('M102 92 A48 48 0 0 1 198 92', { clase: 'v-l v-grueso' }) +
      K.trazo('M102 92 A48 48 0 0 1 150 44', { clase: 'v-a v-grueso' }) +
      '<g transform="translate(150 92)"><line class="v-t v-balancear" style="--ang:40deg;--t:2.4s" x1="0" y1="0" x2="0" y2="-40"/></g>' +
      K.g(K.icono('meta', 206, 58, 24, { clase: 'v-ic-a' }), { clase: 'v-latir', estilo: '--t:1.6s;--esc:1.12' }) +
      K.persona(58, 104, { tono: 'tinta', brazo: 'frente' });
  });

  // Seguimiento: tres hitos sobre una línea de tiempo; el del centro pasa de revisión a correcto; la alerta late y una persona camina hacia ella.
  V('mod-m06', function (K) {
    return K.trazo('M20 30 H220', { clase: 'v-l' }) +
      K.estado(50, 30, { tipo: 'ok', r: 6 }) +
      K.estado(120, 30, { tipo: 'revision', r: 6 }) +
      K.g(K.estado(120, 30, { tipo: 'ok', r: 6 }), { clase: 'v-aparecer', estilo: '--t:6s;--d:0s' }) +
      K.g(K.estado(190, 30, { tipo: 'alerta', r: 7 }), { clase: 'v-latir', estilo: '--t:0.9s;--esc:1.3' }) +
      K.persona(30, 104, { tono: 'tinta', clase: 'v-ir v-caminar', estilo: '--dx:120px;--t:6s' });
  });

  // Participantes: un adulto, un niño, una persona en silla de ruedas y un adulto mayor con bastón pasan uno a uno hacia una profesional que registra en una hoja.
  V('mod-m07', function (K) {
    var bastón = K.trazo('M0 0 V16', { clase: 'v-t' });
    return K.persona(10, 104, { tono: 'tinta', clase: 'v-pasar v-caminar', estilo: '--dx:150px;--t:6s;--d:0s' }) +
      K.nino(10, 104, { tono: 'acento', clase: 'v-pasar v-caminar', estilo: '--dx:150px;--t:6s;--d:-1.5s' }) +
      K.ruedas(10, 104, { tono: 'tinta', clase: 'v-pasar', estilo: '--dx:150px;--t:6s;--d:-3s' }) +
      K.persona(10, 104, { tono: 'linea', clase: 'v-pasar v-caminar', estilo: '--dx:150px;--t:6s;--d:-4.5s', objeto: bastón }) +
      K.persona(196, 104, { tono: 'acento', brazo: 'frente', objeto: K.hoja(0, 0) });
  });
})();
