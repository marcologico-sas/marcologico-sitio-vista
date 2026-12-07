/* marco Logico · viñetas de módulos, grupo B (m08 a m15). Ver ESPEC.md, «Kit de viñetas». */
(function () {
  'use strict';
  var V = window.ML.vineta;

  // Evidencias: una persona sube una hoja a la nube y la hoja vuelve con el sello de verificado.
  V('mod-m08', function (K) {
    return K.suelo(104) +
      K.nube(176, 36, { clase: 'v-flotar', estilo: '--t:3.4s' }) +
      K.flecha(118, 74, 148, 52, { clase: 'v-a' }) +
      K.persona(56, 104, { tono: 'tinta', brazo: 'arriba' }) +
      K.g(
        K.hoja(66, 54) +
        K.check(75, 66, { r: 6, clase: 'v-aparecer', estilo: '--t:4s;--d:2s' }),
        { clase: 'v-ir', estilo: '--dx:92px;--dy:-22px;--t:4s' }
      );
  });

  // Reportería: una hoja con barras y sello sale de la impresora y una persona la recibe.
  V('mod-m09', function (K) {
    return K.suelo(104) +
      K.g(
        K.hoja(146, 52) +
        K.barras(150, 66, [5, 9, 7], { ancho: 3, paso: 5 }) +
        K.check(172, 48, { r: 5, clase: 'v-aparecer', estilo: '--t:4s;--d:1.2s' }),
        { clase: 'v-ir', estilo: '--dx:0px;--dy:-24px;--t:3s' }
      ) +
      '<rect class="v-tinte v-t" x="120" y="70" width="64" height="28" rx="4"/>' +
      '<rect class="v-tf" x="134" y="70" width="36" height="3"/>' +
      K.persona(200, 104, { tono: 'acento', brazo: 'frente' });
  });

  // Analítica: una pantalla con una tendencia que se dibuja, barras que crecen y un punto alto.
  V('mod-m10', function (K) {
    return K.suelo(104) +
      K.pantalla(40, 22, 130, 70,
        K.trazo('M10 34 L35 22 L60 26 L85 8 L112 14', { clase: 'v-a v-dibujar', estilo: '--t:5s' }) +
        K.estado(85, 8, { tipo: 'ok', r: 3 }) +
        K.barras(16, 62, [14, 20, 12, 24, 18], { ancho: 10, paso: 20, animar: true })
      ) +
      '<line class="v-l" x1="105" y1="92" x2="105" y2="104"/>' +
      K.persona(196, 104, { tono: 'tinta', brazo: 'frente', espejo: true });
  });

  // IA asistida: una chispa flota, de ella sale un globo con una alerta y la persona asiente.
  V('mod-m11', function (K) {
    return K.suelo(104) +
      K.g(K.icono('ia', 74, 44, 22, { clase: 'v-ic-a' }), { clase: 'v-flotar', estilo: '--t:2.4s' }) +
      K.g(
        K.burbuja(106, 34, 74) +
        K.estado(118, 43, { tipo: 'alerta', r: 3.5 }),
        { clase: 'v-aparecer', estilo: '--t:5s;--d:0.6s' }
      ) +
      K.persona(60, 104, { tono: 'tinta', brazo: 'frente', clase: 'v-saltar', estilo: '--dy:-4px;--t:1.2s' });
  });

  // App de campo: una profesional camina con el teléfono entre una casa y un árbol; llega una nube y la sincronización gira.
  V('mod-m12', function (K) {
    return K.suelo(104) +
      K.casa(46, 104) +
      K.arbol(196, 104) +
      K.nube(196, 44, { clase: 'v-aparecer', estilo: '--t:5s;--d:1s' }) +
      K.en(160, 44, '<path class="v-a" d="M-8 2 A9 9 0 0 1 8 -2"/><path class="v-a" d="M8 -2 L3 -2 M8 -2 L8 -7"/>', { clase: 'v-girar', estilo: '--t:3s' }) +
      K.persona(96, 104, { tono: 'tinta', brazo: 'frente', clase: 'v-caminar v-ir', estilo: '--dx:70px;--t:4s', objeto: K.telefono(-4, -20) });
  });

  // Integraciones: una hoja de cálculo y un sistema se unen con Radar por líneas por las que viajan puntos.
  V('mod-m13', function (K) {
    return K.suelo(104) +
      K.hoja(26, 44) +
      K.trazo('M46 56 L98 56', { clase: 'v-l' }) +
      K.pantalla(100, 40, 40, 32, '<line class="v-l" x1="8" y1="12" x2="32" y2="12"/><line class="v-l" x1="8" y1="20" x2="26" y2="20"/>') +
      K.trazo('M140 56 L182 56', { clase: 'v-a v-dibujar', estilo: '--t:4s' }) +
      K.icono('radar', 184, 38, 36, { clase: 'v-ic-a' }) +
      K.g('<circle class="v-af" cx="46" cy="56" r="2.5"/>', { clase: 'v-ir', estilo: '--dx:50px;--t:3s' }) +
      K.g('<circle class="v-af" cx="140" cy="56" r="2.5"/>', { clase: 'v-ir', estilo: '--dx:40px;--t:2.4s' }) +
      K.persona(206, 104, { tono: 'tinta', brazo: 'arriba' });
  });

  // Cuentas y planes: tres casas-organización, cada una con su persona; una moneda o credencial aparece por turnos.
  V('mod-m14', function (K) {
    return K.suelo(104) +
      K.casa(52, 104) + K.persona(84, 104, { tono: 'tinta', brazo: 'saluda' }) +
      K.icono('moneda', 41, 42, 22, { clase: 'v-ic-a v-aparecer', estilo: '--t:6s;--d:0s' }) +
      K.casa(122, 104) + K.persona(154, 104, { tono: 'acento', brazo: 'abajo' }) +
      K.icono('identidad', 111, 42, 22, { clase: 'v-ic-t v-aparecer', estilo: '--t:6s;--d:2s' }) +
      K.casa(190, 104) + K.persona(222, 104, { tono: 'linea', brazo: 'abajo' }) +
      K.icono('moneda', 179, 42, 22, { clase: 'v-ic-a v-aparecer', estilo: '--t:6s;--d:4s' });
  });

  // Convocatorias: un megáfono emite ondas y una hoja baja a la carpeta de proyecto que una persona sostiene.
  V('mod-m15', function (K) {
    return K.suelo(104) +
      K.icono('convocatoria', 34, 40, 36, { clase: 'v-ic-a' }) +
      K.trazo('M80 48 Q88 58 80 68', { clase: 'v-a v-aparecer', estilo: '--t:3s;--d:0s' }) +
      K.trazo('M86 42 Q98 58 86 74', { clase: 'v-a v-aparecer', estilo: '--t:3s;--d:0.5s' }) +
      K.g(K.hoja(184, 26), { clase: 'v-ir', estilo: '--dx:0px;--dy:44px;--t:3s' }) +
      K.persona(170, 104, { tono: 'tinta', brazo: 'frente', objeto: K.carpeta(-6, -12) });
  });
})();
