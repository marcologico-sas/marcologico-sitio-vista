/* marco Logico · viñetas de firma (agente E). Doce escenas SVG 240 × 120 para las tarjetas de la sección «Firma».
   Usa solo el kit K de js/vinetas.js y las clases de css/vinetas.css. Sin colores escritos a mano. */
(function () {
  'use strict';
  var V = window.ML.vineta;

  // Quién guarda la evidencia: una profesional deja una hoja en una caja y se cierra con una telaraña en la esquina.
  V('q-archivo', function (K) {
    return K.suelo(104) +
      K.caja(150, 104) +
      K.persona(84, 104, { brazo: 'frente' }) +
      K.hoja(100, 68, { clase: 'v-pasar', estilo: '--dx:42px;--dy:16px;--t:4s' }) +
      K.trazo('M200 8 Q214 20 228 12 M200 8 Q208 24 226 26 M200 8 L222 16', { clase: 'v-l v-dibujar', estilo: '--t:4s' });
  });

  // La evidencia se persigue: una profesional corre detrás de tres hojas que se le escapan con el viento.
  V('q-persecucion', function (K) {
    return K.suelo(104) +
      K.hoja(150, 38, { clase: 'v-ir', estilo: '--dx:46px;--dy:-14px;--t:2.2s' }) +
      K.hoja(176, 56, { clase: 'v-ir', estilo: '--dx:30px;--dy:10px;--t:2.6s;--d:.3s', escala: 0.8 }) +
      K.hoja(128, 60, { clase: 'v-ir', estilo: '--dx:52px;--dy:-22px;--t:2.9s;--d:.6s', escala: 0.7 }) +
      K.persona(34, 104, { tono: 'senal', brazo: 'arriba', clase: 'v-caminar v-ir', estilo: '--dx:70px;--t:2.6s' });
  });

  // El informe se arma a mano: una persona encorvada mueve piezas que no encajan sobre una mesa; un reloj corre arriba.
  V('q-rompecabezas', function (K) {
    return K.suelo(104) +
      '<line class="v-t" x1="112" y1="80" x2="196" y2="80"/>' +
      '<line class="v-t" x1="122" y1="80" x2="122" y2="104"/>' +
      '<line class="v-t" x1="186" y1="80" x2="186" y2="104"/>' +
      K.en(124, 66, '<rect class="v-af" stroke="none" x="0" y="0" width="16" height="10" rx="2"/>', { clase: 'v-ir', estilo: '--dx:8px;--dy:2px;--t:3.2s' }) +
      K.en(150, 68, '<rect class="v-a2f" stroke="none" x="0" y="0" width="14" height="12" rx="2"/>', { clase: 'v-ir', estilo: '--dx:-6px;--dy:-4px;--t:3.6s;--d:.4s' }) +
      K.en(164, 62, '<rect class="v-lf" stroke="none" x="0" y="0" width="12" height="8" rx="2"/>', { clase: 'v-ir', estilo: '--dx:-4px;--dy:6px;--t:2.8s;--d:.8s' }) +
      K.persona(96, 104, { brazo: 'frente' }) +
      K.reloj(208, 26, { r: 10, t: 3 });
  });

  // Convertir la gestión en evidencia: una profesional y un niño; una hoja viaja a la derecha y recibe el sello al llegar.
  V('m-mision', function (K) {
    return K.suelo(104) +
      K.persona(40, 104, { tono: 'acento', brazo: 'frente' }) +
      K.nino(66, 104, { tono: 'linea', brazo: 'arriba' }) +
      K.hoja(112, 64, { clase: 'v-ir', estilo: '--dx:66px;--t:4s' }) +
      K.check(208, 74, { r: 9, clase: 'v-aparecer', estilo: '--t:4s' });
  });

  // Infraestructura de confianza: un pueblo y una institución en dos orillas; un puente se dibuja y dos personas se encuentran.
  V('m-vision', function (K) {
    return K.suelo(104) +
      K.casa(40, 104) +
      K.arbol(72, 104) +
      '<rect class="v-f v-t" x="184" y="60" width="34" height="44"/>' +
      '<path class="v-tinte v-t" d="M180 60 L201 46 L222 60 Z"/>' +
      '<line class="v-l" x1="190" y1="68" x2="190" y2="104"/>' +
      '<line class="v-l" x1="198" y1="68" x2="198" y2="104"/>' +
      '<line class="v-l" x1="206" y1="68" x2="206" y2="104"/>' +
      '<line class="v-l" x1="214" y1="68" x2="214" y2="104"/>' +
      K.trazo('M62 96 Q120 46 180 96', { clase: 'v-a v-dibujar', estilo: '--t:4.5s' }) +
      K.persona(100, 104, { clase: 'v-caminar v-ir', estilo: '--dx:12px;--t:3s' }) +
      K.persona(140, 104, { tono: 'acento', espejo: true, clase: 'v-caminar v-ir', estilo: '--dx:12px;--t:3s' });
  });

  // Estrategia y planeación: tres personas alrededor de un plano; dos pines aparecen y una ruta se dibuja.
  V('l-socialpro', function (K) {
    return K.suelo(104) +
      K.persona(120, 104, { tono: 'linea', brazo: 'arriba' }) +
      '<line class="v-l" x1="40" y1="86" x2="210" y2="86"/>' +
      '<rect class="v-f v-t" x="92" y="72" width="60" height="14" rx="2"/>' +
      K.trazo('M76 62 Q100 30 150 62', { clase: 'v-a v-dibujar', estilo: '--t:5s;--d:.8s' }) +
      K.pin(110, 70, { clase: 'v-aparecer', estilo: '--t:5s;--d:.4s' }) +
      K.pin(144, 70, { clase: 'v-aparecer', estilo: '--t:5s;--d:1.6s' }) +
      K.persona(56, 104, { brazo: 'frente' }) +
      K.persona(196, 104, { tono: 'acento', espejo: true, brazo: 'frente' });
  });

  // Formación: una formadora ante un tablero donde se dibuja un esquema; dos aprendices atienden y uno salta.
  V('l-academia', function (K) {
    return K.suelo(104) +
      K.pantalla(30, 14, 130, 56,
        K.trazo('M18 22 L56 22 L56 42 M56 22 L94 22 M94 22 L110 40', { clase: 'v-a v-dibujar', estilo: '--t:5s' })) +
      K.nino(54, 104, { tono: 'linea' }) +
      K.nino(84, 104, { tono: 'tinta', brazo: 'arriba' }) +
      K.nino(114, 104, { tono: 'linea', clase: 'v-saltar', estilo: '--dy:-5px;--t:.9s' }) +
      K.persona(186, 104, { tono: 'acento', brazo: 'frente', espejo: true });
  });

  // Innovación tecnológica: una persona con un teléfono; puntos de datos viajan a una pantalla donde crecen barras.
  V('l-labs', function (K) {
    return K.suelo(104) +
      K.persona(40, 104, { brazo: 'frente' }) +
      K.telefono(50, 56) +
      K.en(70, 72, '<circle class="v-af" stroke="none" cx="0" cy="0" r="3"/>', { clase: 'v-pasar', estilo: '--dx:70px;--dy:-8px;--t:2.8s' }) +
      K.en(70, 72, '<circle class="v-af" stroke="none" cx="0" cy="0" r="3"/>', { clase: 'v-pasar', estilo: '--dx:70px;--dy:0px;--t:2.8s;--d:.9s' }) +
      K.en(70, 72, '<circle class="v-af" stroke="none" cx="0" cy="0" r="3"/>', { clase: 'v-pasar', estilo: '--dx:70px;--dy:8px;--t:2.8s;--d:1.8s' }) +
      K.pantalla(146, 30, 74, 66, K.barras(12, 54, [10, 20, 30, 40], { animar: true, ancho: 8, paso: 14 }));
  });

  // Rigor técnico: una persona junto a una balanza que oscila hasta equilibrarse; una regla sobre el suelo.
  V('v-rigor', function (K) {
    return K.suelo(104) +
      K.persona(70, 104, { brazo: 'frente' }) +
      '<line class="v-t" x1="150" y1="50" x2="150" y2="102"/>' +
      '<line class="v-t" x1="138" y1="102" x2="162" y2="102"/>' +
      K.en(150, 50,
        '<line class="v-t" x1="-34" y1="0" x2="34" y2="0"/>' +
        '<line class="v-t" x1="0" y1="0" x2="0" y2="-6"/>' +
        '<line class="v-t" x1="-34" y1="0" x2="-34" y2="14"/>' +
        '<line class="v-t" x1="34" y1="0" x2="34" y2="14"/>' +
        '<rect class="v-af" stroke="none" x="-44" y="14" width="20" height="5" rx="1.5"/>' +
        '<rect class="v-af" stroke="none" x="24" y="14" width="20" height="5" rx="1.5"/>',
        { clase: 'v-balancear', estilo: '--ang:5deg;--t:2.4s' }) +
      '<rect class="v-tinte v-t" x="176" y="94" width="50" height="8" rx="1"/>' +
      '<line class="v-l" x1="184" y1="94" x2="184" y2="98"/>' +
      '<line class="v-l" x1="196" y1="94" x2="196" y2="98"/>' +
      '<line class="v-l" x1="208" y1="94" x2="208" y2="98"/>' +
      '<line class="v-l" x1="220" y1="94" x2="220" y2="98"/>';
  });

  // Innovación con propósito: una persona levanta una chispa que late sobre una casa; dos destellos parpadean.
  V('v-innovacion', function (K) {
    return K.suelo(104) +
      K.persona(90, 104, { tono: 'acento', brazo: 'frente' }) +
      K.casa(186, 104) +
      K.g(K.icono('ia', 170, 30, 26, { clase: 'v-ic-a' }), { clase: 'v-latir', estilo: '--t:1.2s' }) +
      K.trazo('M158 36 L152 30 M160 52 L152 56 M204 36 L210 30', { clase: 'v-a v-parpadear', estilo: '--t:1.6s' });
  });

  // Sensibilidad humanista: una persona se agacha junto a un niño; un corazón late entre ambos.
  V('v-humanista', function (K) {
    return K.suelo(104) +
      K.persona(100, 104, { tono: 'acento', escala: 0.8, brazo: 'frente' }) +
      K.nino(150, 104, { tono: 'linea', clase: 'v-saltar', estilo: '--dy:-3px;--t:1.6s' }) +
      K.g(K.icono('corazon', 118, 22, 24, { clase: 'v-ic-a' }), { clase: 'v-latir', estilo: '--t:1s' });
  });

  // Honestidad técnica: una persona muestra una hoja con una barra corta y otra larga, y un punto de revisión que parpadea.
  V('v-honestidad', function (K) {
    return K.suelo(104) +
      K.persona(60, 104, { brazo: 'frente' }) +
      K.pantalla(96, 40, 88, 60,
        K.barras(16, 46, [14, 40], { animar: true, ancho: 14, paso: 26 }) +
        K.estado(74, 14, { tipo: 'revision', r: 5, clase: 'v-parpadear', estilo: '--t:2s' }));
  });
})();
