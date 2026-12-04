/* Cauce · datos de las 5 referencias.
 * Fuente: fichas técnicas en PDF del usuario (carpeta FT/, diciembre de 2026).
 * Lo usan referencia.html (página de cada referencia) y fichas.html (folleto imprimible).
 * Capas numeradas de afuera hacia adentro, igual que los cortes de index.html. */
(function () {
  const CERT_FULL = ['USP Clase VI', 'FDA 21 CFR 177.2600', 'ISO 10993', 'Farmacopea Europea 3.1.9', 'NSF-51', 'USP 788 (partículas, ensayo trimestral)', 'Extraíbles BPOG', 'Libre de ingredientes de origen animal (ADIF)', 'Auditoría conjunta Rx-360', 'ISO 9001:2015'];
  const TEMP = '−73,3 °C a +204,4 °C (−100 °F a +400 °F)';
  const ASSEMBLY_WARN = 'En un ensamble con conexiones, la presión de los acoples puede ser menor que la de la manguera: siempre manda la presión del componente de menor capacidad.';
  const USE_WARN = 'No está diseñada para implantación médica ni para vapor continuo.';

  const REFS = [
    {
      code: '601', slug: '601',
      name: 'Manguera de silicona sin refuerzo',
      short: 'Sin refuerzo',
      subtitle: 'Tubería flexible y translúcida en silicona curada al platino de alta pureza, de grado farmacéutico, biofarmacéutico y alimentario.',
      headline: 'Silicona sin refuerzo para baja presión y dosificación',
      photo: ['img/ref/601-640.webp', 'img/ref/601-1080.webp 1080w'], photoAlt: 'Rollo de manguera de silicona 601, transparente y sin refuerzo, con la boca del tubo a la vista',
      photoB: ['img/ref/601-b-640.webp', 'img/ref/601-b-1080.webp 1080w'], photoBAlt: 'Rollo de manguera de silicona 601 transparente, visto en ángulo',
      description: [
        'La 601 es una manguera de silicona curada al platino, sin refuerzo, fabricada y empacada en sala limpia ISO clase 7. Su pared es una sola capa translúcida: deja ver el flujo y es la más flexible de la línea, para transferencia a baja presión, dosificación y muestreo.',
        'Cumple USP clase VI, FDA 21 CFR 177.2600, ISO 10993 y Farmacopea Europea 3.1.9, y tiene el protocolo completo de pruebas de extraíbles BPOG, hecho por un laboratorio externo acreditado.'
      ],
      keyfacts: [
        ['Temperatura', '−73 a +204 °C'],
        ['Presión de trabajo', '0,6 a 3,7 bar', '8 a 53 psi'],
        ['Diámetro interior', '0,76 a 25,4 mm', '0,030" a 1"'],
        ['Esterilización', 'Autoclave y gamma'],
      ],
      sectors: [
        ['Farmacia y biofarmacia', 'Transferencia estéril, muestreo, filtración, llenado aséptico, biorreactores y sistemas de un solo uso.'],
        ['Alimentos y bebidas', 'Dosificación y conducción sanitaria de líquidos, saborizantes, concentrados y bebidas, con certificación NSF-51.'],
        ['Cosmética', 'Trasvase de formulaciones, extractos, esencias y soluciones de alta pureza.'],
        ['Laboratorio y biotecnología', 'Reactivos, medios de cultivo, agua purificada e instrumentación analítica.'],
      ],
      feats: [
        ['Silicona de alta pureza', 'Baja volatilidad: no migra ni contamina el fluido.'],
        ['Sala limpia ISO clase 7', 'Control microbiológico y de partículas, con ensayos trimestrales según USP 788.'],
        ['Pared translúcida', 'Se ve el paso del producto y se verifica la limpieza interna.'],
        ['Apta para alimentos', 'Certificación NSF-51 y libre de ingredientes de origen animal (ADIF).'],
        ['Resistencia térmica y química', 'De −73 a +204 °C. Resiste la deformación por compresión, los químicos, el ozono, la radiación y la humedad.'],
        ['Trazabilidad por lote', 'Identificación en el empaque, paquete de validación y resultados BPOG bajo solicitud.'],
      ],
      layers: [
        ['Tubo', 'Silicona curada al platino', 'Pared de una sola capa, translúcida y con interior ultraliso. Es la que toca el fluido.'],
      ],
      draw: { edges: [130, 96], layers: [{ rings: [['sil', 113, 34]], lead: [113, 160] }] },
      service: [
        ['Temperatura de trabajo', TEMP],
        ['Presión de trabajo a 21,1 °C', '0,6 a 3,7 bar (8 a 53 psi), según el diámetro y la pared. Factor de seguridad 3:1 sobre la presión de estallido.'],
        ['Esterilización', 'Autoclave o radiación gamma. Nivel de esterilidad 10⁻⁶ validado según ISO 11137, método VDmax 25.'],
        ['Fabricación y empaque', 'Sala limpia ISO clase 7.'],
        ['Acabado', 'Pared monolítica translúcida, interior ultraliso.'],
      ],
      certs: CERT_FULL,
      tables: [{
        title: 'Tabla de medidas',
        head: ['Código', 'DI|pulg', 'DI|mm', 'Pared|mm', 'DE|mm', 'P. trabajo|bar (psi)', 'Rollos|ft'],
        rows: [
          ['SSR-0030-0160', '0,030"', '0,76', '1,65', '4,06', '3,7 (53)', '50'],
          ['SSR-0063-0125', '0,063"', '1,59', '0,79', '3,18', '1,5 (22)', '50'],
          ['SSR-0063-0188', '0,063"', '1,59', '1,59', '4,76', '2,3 (33)', '50'],
          ['SSR-0078-0141', '0,078"', '1,98', '0,79', '3,58', '1,2 (17)', '50'],
          ['SSR-0094-0219', '0,094"', '2,38', '1,59', '5,56', '1,7 (25)', '100'],
          ['SSR-0094-0281', '0,094"', '2,38', '2,38', '7,14', '2,3 (34)', '100'],
          ['SSR-0125-0250', '0,125"', '3,18', '1,59', '6,35', '1,6 (23)', '50, 100, carrete 500'],
          ['SSR-0125-0313', '0,125"', '3,18', '2,38', '7,94', '2,0 (29)', '50'],
          ['SSR-0125-0375', '0,125"', '3,18', '3,18', '9,53', '2,6 (37)', '50'],
          ['SSR-0156-0281', '0,156"', '3,97', '1,59', '7,14', '—', '100'],
          ['SSR-0156-0406', '0,156"', '3,97', '3,18', '10,31', '2,3 (33)', '50'],
          ['SSR-0188-0313', '0,188"', '4,76', '1,59', '7,94', '1,1 (16)', '50'],
          ['SSR-0188-0375', '0,188"', '4,76', '2,38', '9,53', '1,4 (21)', '50'],
          ['SSR-0188-0438', '0,188"', '4,76', '3,18', '11,11', '1,7 (25)', '50'],
          ['SSR-0250-0375', '0,250"', '6,35', '1,59', '9,53', '0,9 (13)', '50, 100'],
          ['SSR-0250-0438', '0,250"', '6,35', '2,38', '11,11', '1,2 (18)', '50, 100, carrete 300'],
          ['SSR-0250-0500', '0,250"', '6,35', '3,18', '12,70', '1,5 (22)', '50, 100'],
          ['SSR-0313-0375', '0,313"', '7,94', '0,79', '9,53', '—', '50, 100'],
          ['SSR-0313-0438', '0,313"', '7,94', '1,59', '11,11', '0,8 (11)', '25, 50'],
          ['SSR-0313-0500', '0,313"', '7,94', '2,38', '12,70', '1,2 (17)', '50, 100'],
          ['SSR-0313-0563', '0,313"', '7,94', '3,18', '14,30', '1,4 (21)', '50, 100'],
          ['SSR-0375-0500', '0,375"', '9,53', '1,59', '12,70', '0,7 (10)', '50, 100'],
          ['SSR-0375-0563', '0,375"', '9,53', '2,38', '14,30', '1,1 (16)', '50, 100'],
          ['SSR-0375-0625', '0,375"', '9,53', '3,18', '15,88', '1,1 (16)', '25, 50, 100, carrete 150'],
          ['SSR-0500-0625', '0,500"', '12,70', '1,59', '15,88', '—', '50'],
          ['SSR-0500-0688', '0,500"', '12,70', '2,38', '17,48', '0,8 (11)', '50'],
          ['SSR-0500-0750', '0,500"', '12,70', '3,18', '19,05', '0,8 (12)', '50, 100'],
          ['SSR-0625-0875', '0,625"', '15,88', '3,18', '22,23', '0,8 (11)', '50, 100'],
          ['SSR-0625-1000', '0,625"', '15,88', '4,76', '25,40', '1,1 (16)', '25, 50'],
          ['SSR-0750-1000', '0,750"', '19,05', '3,18', '25,40', '0,7 (10)', '50, 100'],
          ['SSR-0750-1125', '0,750"', '19,05', '4,76', '28,58', '1,0 (14)', '25, 50'],
          ['SSR-0875-1000', '0,875"', '22,23', '1,59', '25,40', '—', '50'],
          ['SSR-1000-1250', '1,000"', '25,40', '3,18', '31,75', '0,6 (8)', '50'],
          ['SSR-1000-1375', '1,000"', '25,40', '4,76', '34,93', '0,8 (11)', '25, 50'],
          ['SSR-1000-1500', '1,000"', '25,40', '6,35', '38,10', '0,9 (13)', '50'],
        ],
        notes: [
          'Valores a 21,1 °C (70 °F). Presiones de trabajo calculadas con un factor de seguridad de 3:1 sobre la presión de estallido. —: presión no disponible.',
          'Rollos de 25, 50 y 100 ft (7,62; 15,24 y 30,48 m).',
        ],
      }],
      supply: [
        ['Empaque', 'Rollos de 25, 50 o 100 ft (7,62; 15,24 o 30,48 m) o carretes de gran longitud, en doble bolsa de polietileno termosellada. Medidas y longitudes especiales bajo pedido.'],
        ['Conexiones Tri-Clamp moldeadas', 'Mini Tri-Clamp y Tri-Clamp estándar moldeados en silicona, hasta 1". No usan espigo, así que hay menos riesgo de fugas o contaminación.'],
        ['Colectores moldeados (manifolds)', 'Ensambles en Y, T, cruz y multipuerto con extremos sanitarios, cierres para contenedores y marcación para trazabilidad.'],
      ],
      warnings: [
        'Sin refuerzo: no está diseñada para presiones elevadas, vapor continuo ni implantación médica.',
        'Valide la manguera en su aplicación antes de ponerla en servicio.',
      ],
    },

    {
      code: '290', slug: '290',
      name: 'Manguera de silicona con refuerzo en nylon',
      short: 'Refuerzo en nylon',
      subtitle: 'Manguera translúcida en silicona curada al platino con trenzado interno de poliéster / nylon, de grado farmacéutico, biofarmacéutico y alimentario.',
      headline: 'Silicona reforzada con nylon para líneas con presión',
      photo: ['img/ref/290-640.webp', 'img/ref/290-1063.webp 1063w'], photoAlt: 'Manguera de silicona 290 enrollada, con el tramado del refuerzo de nylon visible en la pared',
      photoB: ['img/ref/290-b-640.webp', 'img/ref/290-b-1080.webp 1080w'], photoBAlt: 'Rollo de manguera de silicona 290 con refuerzo de nylon, con un extremo levantado',
      description: [
        'La 290 es una manguera de silicona curada al platino con un trenzado de hilo de poliéster (nylon) embebido en la pared. El refuerzo aumenta la presión que soporta sin quitarle flexibilidad ni la vista del flujo. Se fabrica y empaca en sala limpia ISO clase 7.',
        'Cumple USP clase VI, FDA 21 CFR 177.2600, ISO 10993 y Farmacopea Europea 3.1.9. Su tubo interior tiene el protocolo completo de pruebas de extraíbles BPOG, hecho por un laboratorio externo acreditado.'
      ],
      keyfacts: [
        ['Temperatura', '−73 a +204 °C'],
        ['Presión de trabajo', '4,1 a 12,1 bar', '60 a 175 psi'],
        ['Diámetro interior', '3,18 a 31,75 mm', '1/8" a 1-1/4"'],
        ['Esterilización', 'Autoclave, CIP, SIP y gamma'],
      ],
      sectors: [
        ['Farmacia y biofarmacia', 'Transferencia a presión de agua ultrapura (WFI), soluciones estériles y medios de cultivo; filtración, llenado aséptico y sistemas de un solo uso.'],
        ['Alimentos y bebidas', 'Conducción y dosificación sanitaria de líquidos, lácteos, saborizantes, concentrados y bebidas, con certificación NSF-51.'],
        ['Cosmética', 'Trasvase de cremas fluidas, lociones, extractos, esencias y materias primas.'],
        ['Biotecnología y laboratorio', 'Biorreactores, tanques presurizados, líneas de muestreo y equipos de proceso continuo.'],
      ],
      feats: [
        ['Refuerzo trenzado de poliéster / nylon', 'Soporta la presión de trabajo y conserva la flexibilidad.'],
        ['Silicona de alta pureza', 'Baja volatilidad: no migra ni altera el fluido.'],
        ['Sala limpia ISO clase 7', 'Control de partículas con ensayos trimestrales según USP 788.'],
        ['Pared translúcida', 'Se ve el paso del producto y se verifica la limpieza interna.'],
        ['Apta para alimentos', 'Certificación NSF-51 y libre de ingredientes de origen animal (ADIF).'],
        ['Resistencia térmica y química', 'De −73 a +204 °C. Resiste la deformación por compresión, los químicos, el ozono, la radiación y la humedad.'],
        ['Trazabilidad por lote', 'Identificación en el empaque, paquete de validación y resultados BPOG bajo solicitud.'],
      ],
      layers: [
        ['Cubierta', 'Silicona translúcida curada al platino', 'Protege el trenzado, deja ver el flujo y resiste ozono, radiación, humedad y químicos.'],
        ['Refuerzo', 'Trenzado de hilo de poliéster (nylon) de alta tenacidad', 'Soporta la presión interna sin quitar flexibilidad.'],
        ['Tubo interior', 'Silicona curada al platino de baja volatilidad', 'Interior ultraliso y no poroso, NSF-51 y libre de ingredientes de origen animal. Es la que toca el fluido.'],
      ],
      draw: { edges: [130, 116, 104, 84], layers: [
        { rings: [['sil', 123, 14]], lead: [123, 110] },
        { rings: [['braid', 110, 12]], lead: [110, 160] },
        { rings: [['sil', 94, 20]], lead: [94, 210] },
      ] },
      service: [
        ['Temperatura de trabajo', TEMP],
        ['Presión de trabajo a 21,1 °C', '4,1 a 12,1 bar (60 a 175 psi), según el diámetro interior.'],
        ['Esterilización', 'Autoclave, limpieza en sitio (CIP), esterilización en sitio (SIP) y radiación gamma.'],
        ['Fabricación y empaque', 'Sala limpia ISO clase 7.'],
        ['Acabado', 'Pared translúcida de 3 capas con trenzado textil interno e interior ultraliso.'],
      ],
      certs: CERT_FULL,
      tables: [{
        title: 'Tabla de medidas',
        head: ['Código', 'Nominal|pulg', 'DI|mm', 'Pared|mm', 'DE|mm', 'P. trabajo|bar (psi)', 'P. estallido|bar (psi)', 'Radio mín.|mm', 'Peso|kg/m'],
        rows: [
          ['290-P-0125', '1/8"', '3,18', '3,05', '9,53', '12,07 (175)', '48,27 (700)', 'Consultar', '0,076'],
          ['290-P-0188', '3/16"', '4,76', '3,30', '11,73', '11,72 (170)', '44,82 (650)', 'Consultar', '0,109'],
          ['290-P-0250', '1/4"', '6,35', '3,17', '12,70', '9,65 (140)', '37,92 (550)', '25,4', '0,115'],
          ['290-P-0375', '3/8"', '9,53', '3,17', '15,88', '9,65 (140)', '37,92 (550)', '25,4', '0,152'],
          ['290-P-0500', '1/2"', '12,70', '4,75', '22,23', '7,24 (105)', '28,96 (420)', '76,2', '0,314'],
          ['290-P-0625', '5/8"', '15,88', '4,32', '25,15', '6,90 (100)', '27,58 (400)', '76,2', '0,359'],
          ['290-P-0750', '3/4"', '19,05', '4,45', '28,58', '6,21 (90)', '24,13 (350)', '101,6', '0,427'],
          ['290-P-0875', '7/8"', '22,23', '4,57', '32,00', '4,48 (65)', '17,24 (250)', '127,0', '0,500'],
          ['290-P-1000', '1"', '25,40', '4,83', '35,69', '4,14 (60)', '15,51 (225)', '152,4', '0,597'],
          ['290-P-1250', '1-1/4"', '31,75', 'Consultar', 'Consultar', 'Consultar', 'Consultar', 'Consultar', 'Consultar'],
        ],
        notes: [
          'Valores a 21,1 °C (70 °F).',
          'La 290-P-1250 (1-1/4") es bajo pedido especial: pared, diámetro exterior, presiones y radio de curvatura se confirman según la configuración.',
        ],
      }],
      supply: [
        ['Empaque', 'Rollos de 50 ft (15,24 m). La 290-P-0625 (5/8") y la 290-P-1000 (1") también vienen en rollos de 25 ft (7,62 m). Doble bolsa de polietileno termosellada. Medidas y longitudes especiales bajo pedido.'],
        ['Ensambles', 'Por tramo o en ensambles sanitarios con extremos de silicona moldeados (Mini Tri-Clamp y Tri-Clamp), conectores de acero inoxidable 316L con casquillos de prensado, tapones sanitarios de silicona y marcación para trazabilidad.'],
      ],
      warnings: [ASSEMBLY_WARN, USE_WARN],
    },

    {
      code: 'SR', slug: 'sr',
      name: 'Manguera de silicona con doble refuerzo en nylon',
      short: 'Doble refuerzo en nylon',
      subtitle: 'Manguera extruida en silicona curada al platino con doble trenzado de poliéster / nylon y cubierta exterior blanca.',
      headline: 'Doble refuerzo de nylon para mayor presión',
      photo: ['img/ref/sr-640.webp', 'img/ref/sr-1080.webp 1080w'], photoAlt: 'Rollo de manguera de silicona SR, blanca, con el doble refuerzo de nylon bajo la cubierta',
      photoB: ['img/ref/sr-b-640.webp', 'img/ref/sr-b-1080.webp 1080w'], photoBAlt: 'Rollo de manguera de silicona SR, blanca, con los dos extremos a la vista',
      description: [
        'La SR es una manguera extruida de silicona curada al platino con doble trenzado de hilo de poliéster (nylon) y cubierta exterior blanca. Por ser extruida, viene en tramos continuos de hasta 50 ft (15,24 m) y es más flexible que una manguera envuelta sobre mandril, con presiones de trabajo comparables y sin espiral metálico.',
        'Cumple USP clase VI, FDA 21 CFR 177.2600, ISO 10993 y Farmacopea Europea 3.1.9. Su tubo interior está certificado NSF-51 y tiene el protocolo completo de pruebas de extraíbles BPOG.'
      ],
      keyfacts: [
        ['Temperatura', '−73 a +204 °C'],
        ['Presión de trabajo', '8,6 a 12,9 bar', '125 a 187,5 psi'],
        ['Diámetro interior', '12,7 a 25,4 mm', '1/2" a 1"'],
        ['Tramos continuos', 'Hasta 15,24 m', '50 ft'],
      ],
      sectors: [
        ['Farmacia y biofarmacia', 'Transferencia a presión de agua ultrapura, soluciones estériles y medios de cultivo; filtración, llenado aséptico y líneas de proceso limpio.'],
        ['Alimentos y bebidas', 'Conducción sanitaria de alimentos líquidos, lácteos, saborizantes, concentrados y bebidas, con certificación NSF-51.'],
        ['Cosmética', 'Trasvase de cremas, lociones, emulsiones, extractos y materias primas.'],
        ['Biotecnología y plantas de proceso', 'Conexión entre tanques presurizados, biorreactores, sistemas skid y equipos de dosificación móvil.'],
      ],
      feats: [
        ['Doble refuerzo trenzado', 'Hasta 12,9 bar en tramos continuos de hasta 15 m, sin espiral metálico.'],
        ['Silicona de alta pureza', 'Baja volatilidad: no migra ni altera el fluido.'],
        ['Tubo interior NSF-51', 'Certificado para contacto con alimentos y bebidas.'],
        ['Cubierta blanca', 'Acabado exterior limpio, de apariencia higiénica en planta.'],
        ['Sala limpia ISO clase 7', 'Control de partículas con ensayos trimestrales según USP 788.'],
        ['Libre de ingredientes de origen animal', 'Certificación ADIF.'],
        ['Resistencia térmica y química', 'De −73 a +204 °C. Resiste la deformación por compresión, los químicos, el ozono, la radiación y la humedad.'],
        ['Trazabilidad por lote', 'Identificación en el empaque, paquete de validación y resultados BPOG bajo solicitud.'],
      ],
      layers: [
        ['Cubierta', 'Silicona blanca curada al platino', 'Acabado limpio; resiste ozono, radiación, humedad y químicos.'],
        ['Doble refuerzo', 'Dos trenzados de hilo de poliéster (nylon) de alta tenacidad', 'Alta resistencia a la presión interna, con flexibilidad y sin espiral metálico.'],
        ['Tubo interior', 'Silicona translúcida curada al platino de baja volatilidad', 'Interior ultraliso y no poroso, NSF-51 y libre de ingredientes de origen animal. Es la que toca el fluido.'],
      ],
      draw: { edges: [130, 120, 112, 104, 96, 80], layers: [
        { rings: [['sil', 125, 10]], lead: [125, 90] },
        { rings: [['braid', 116, 8], ['sil', 108, 8], ['braid', 100, 8]], lead: [108, 160] },
        { rings: [['sil', 88, 16]], lead: [88, 230] },
      ] },
      service: [
        ['Temperatura de trabajo', TEMP],
        ['Presión de trabajo a 21,1 °C', '8,6 a 12,9 bar (125 a 187,5 psi), según el diámetro interior.'],
        ['Esterilización', 'Autoclave.'],
        ['Fabricación y empaque', 'Sala limpia ISO clase 7.'],
        ['Acabado', 'Pared extruida de 3 capas: interior translúcido ultraliso, doble trenza textil y cubierta exterior blanca.'],
      ],
      certs: ['USP Clase VI', 'FDA 21 CFR 177.2600', 'ISO 10993', 'Farmacopea Europea 3.1.9', 'NSF-51 (tubo interior)', 'USP 788 (partículas, ensayo trimestral)', 'Extraíbles BPOG', 'Libre de ingredientes de origen animal (ADIF)', 'ISO 9001:2015'],
      tables: [{
        title: 'Tabla de medidas',
        head: ['Código', 'Nominal|pulg', 'DI|mm', 'Pared|mm', 'DE|mm', 'P. trabajo|bar (psi)', 'P. estallido|bar (psi)', 'Radio mín.|mm', 'Rollos|m (ft)'],
        rows: [
          ['SR-0500', '1/2"', '12,70', '4,95', '22,60', '10,34 (150)', '41,36 (600)', '63,5', '15,24 (50)'],
          ['SR-0750', '3/4"', '19,05', '5,46', '29,97', '12,93 (187,5)', '51,72 (750)', '76,2', '15,24 (50)'],
          ['SR-1000', '1"', '25,40', '5,46', '36,32', '8,62 (125)', '34,48 (500)', '88,9', '7,62 (25) / 15,24 (50)'],
        ],
        notes: ['Valores a 21,1 °C (70 °F).'],
      }],
      supply: [
        ['Empaque', 'Rollos de 50 ft (15,24 m). La SR-1000 (1") también viene en rollos de 25 ft (7,62 m). Doble bolsa de polietileno termosellada. Longitudes y empaques especiales bajo pedido.'],
        ['Ensambles', 'Por rollo o en ensambles sanitarios con conexiones de acero inoxidable 316L y casquillos de prensado, extremos de silicona moldeados (Tri-Clamp) y codificación por color para identificar líneas.'],
      ],
      warnings: [ASSEMBLY_WARN, USE_WARN],
    },

    {
      code: 'SRA', slug: 'sra',
      name: 'Manguera de silicona con refuerzo en alambre',
      short: 'Refuerzo en alambre',
      subtitle: 'Manguera sanitaria translúcida de silicona curada al platino con espiral de alambre en acero inoxidable 316L.',
      headline: 'Alambre en espiral para succión y descarga',
      typical: true,
      photo: ['img/ref/sra-640.webp', 'img/ref/sra-1199.webp 1199w'], photoAlt: 'Manguera de silicona SRA enrollada, con el alambre en espiral visible en la pared y un extremo levantado',
      photoB: ['img/ref/sra-b-640.webp', 'img/ref/sra-b-1080.webp 1080w'], photoBAlt: 'Tramo de manguera de silicona SRA con racor sanitario de acero inoxidable 316L en el extremo',
      description: [
        'La SRA es una manguera sanitaria de succión y descarga en silicona curada al platino de baja volatilidad. Un espiral de alambre de acero inoxidable 316L embebido en la pared evita que colapse con vacío, y sus superficies interior y exterior, lisas y translúcidas, dejan ver el flujo.',
        'Resiste la abrasión por sólidos ligeros o suspensiones y no transfiere sabores, olores ni extraíbles al fluido.'
      ],
      keyfacts: [
        ['Temperatura', '−73 a +204 °C'],
        ['Presión de trabajo', '4 a 13 bar', '58 a 190 psi'],
        ['Vacío', 'Hasta 0,9 bar', '27 a 29 inHg'],
        ['Diámetro interior', '13 a 102 mm', '1/2" a 4"'],
      ],
      sectors: [
        ['Farmacia y biofarmacia', 'Trasvase y succión de agua purificada, soluciones estériles, medios de cultivo, suspensiones y líneas de proceso limpio.'],
        ['Alimentos y bebidas', 'Bombeo higiénico de lácteos, jugos, concentrados, jarabes, aceites vegetales y alimentos con partículas ligeras.'],
        ['Cosmética', 'Succión y descarga de cremas, geles, lociones, emulsiones y materias primas de alta viscosidad.'],
        ['Química fina y biotecnología', 'Conexión entre tanques, reactores, bombas peristálticas o lobulares y líneas de dosificación móvil.'],
      ],
      feats: [
        ['Espiral de alambre inoxidable 316L', 'Resiste el vacío y el aplastamiento, sin riesgo de corrosión.'],
        ['Interior y exterior lisos', 'Menos pérdida de carga y sin retención de residuos.'],
        ['Pared translúcida', 'Se ve el flujo en todo momento.'],
        ['Silicona de alta pureza', 'Baja volatilidad: no migra hacia el fluido.'],
        ['Rango térmico amplio', 'De −73 a +204 °C, sin perder elasticidad.'],
        ['Esterilización versátil', 'Autoclave, radiación gamma, CIP y SIP.'],
        ['Resistencia química y ambiental', 'Ozono, radiación UV, humedad y agentes de limpieza sanitaria.'],
      ],
      layers: [
        ['Cubierta', 'Silicona translúcida curada al platino, lisa', 'Resiste ozono, humedad, químicos y lavado externo frecuente.'],
        ['Refuerzo', 'Espiral continuo de alambre de acero inoxidable AISI 316L', 'Soporta la succión y evita el aplastamiento.'],
        ['Tubo interior', 'Silicona translúcida curada al platino, interior liso', 'Asepsia y resistencia al desgaste. Es la que toca el fluido.'],
      ],
      draw: { edges: [130, 80], layers: [
        { rings: [['sil', 124, 12]], lead: [124, 110] },
        { rings: [['sil', 109, 18]], hid: [118, 100], wire: [109, 57.07], lead: [109, 160] },
        { rings: [['sil', 90, 20]], lead: [90, 210] },
      ] },
      service: [
        ['Temperatura de trabajo', TEMP],
        ['Presión de trabajo típica', '4 a 13 bar (58 a 190 psi), según el calibre.'],
        ['Vacío', 'Hasta 0,9 bar (27 a 29 inHg).'],
        ['Refuerzo', 'Espiral continuo de alambre de acero inoxidable AISI 316L, con refuerzo textil adicional en configuraciones de mayor presión.'],
        ['Esterilización', 'Autoclave, radiación gamma, CIP y SIP.'],
        ['Acabado', 'Pared translúcida, interior y exterior lisos.'],
      ],
      certs: ['USP Clase VI', 'FDA 21 CFR 177.2600', 'Farmacopea Europea 3.1.9', 'ISO 10993', 'BfR XV', 'Libre de ingredientes de origen animal (ADIF)'],
      certsNote: 'Certificados por confirmar con el lote antes de cada pedido.',
      tables: [{
        title: 'Rangos de medidas',
        head: ['Nominal|pulg', 'DI|mm', 'P. trabajo típica|bar (psi)', 'Vacío típico|bar (inHg)', 'Tramo estándar|m'],
        rows: [
          ['1/2"', '13', '10 – 13 (145 – 190)', '0,9 (27 – 29)', '4 / 6'],
          ['3/4"', '19', '9 – 12 (130 – 175)', '0,9 (27 – 29)', '4 / 6'],
          ['1"', '25', '8 – 11 (115 – 160)', '0,9 (27 – 29)', '4 / 6'],
          ['1-1/4"', '32', '7 – 10 (100 – 145)', '0,9 (27 – 29)', '4 / 6'],
          ['1-1/2"', '38', '6 – 9 (87 – 130)', '0,9 (27 – 29)', '4 / 6'],
          ['2"', '51', '5 – 8 (72 – 115)', '0,9 (27 – 29)', '4 / 6'],
          ['2-1/2"', '63', '4,5 – 7 (65 – 100)', '0,9 (27 – 29)', '4 / 6'],
          ['3"', '76', '4 – 6 (58 – 87)', '0,9 (27 – 29)', '4 / 6'],
          ['4"', '102', '4 – 5 (58 – 72)', '0,9 (27 – 29)', '4 / 6'],
        ],
        notes: ['Valores típicos de referencia a 20 °C. Un asesor le confirma la medida exacta y la presión nominal según el inventario.'],
      }],
      supply: [
        ['Suministro', 'Por tramo estándar (normalmente 4 o 6 m).'],
        ['Ensambles', 'Con terminales prensados o vulcanizados en acero inoxidable 316L: conexiones Tri-Clamp, DIN, SMS o RJT, según el proceso.'],
      ],
      warnings: [ASSEMBLY_WARN, USE_WARN],
    },

    {
      code: 'SNA', slug: 'sna',
      name: 'Manguera de silicona con refuerzo en nylon y alambre',
      short: 'Refuerzo en nylon y alambre',
      subtitle: 'Manguera de succión y descarga en silicona curada al platino, con malla de poliéster / nylon y alambre de acero inoxidable. Exterior liso o corrugado.',
      headline: 'Nylon y alambre para presión y vacío total',
      photo: ['img/ref/sna-640.webp', 'img/ref/sna-1080.webp 1080w'], photoAlt: 'Manguera de silicona SNA con refuerzo de nylon y alambre, vista de la boca y del tramado',
      photoB: ['img/ref/sna-b-640.webp', 'img/ref/sna-b-1080.webp 1080w'], photoBAlt: 'Manguera de silicona SNA con racor sanitario de acero inoxidable 316L',
      description: [
        'La SNA es una manguera sanitaria de succión y descarga de 4 capas. Se construye sobre mandril: una malla de poliéster (nylon), un alambre helicoidal de acero inoxidable 302/304 y capas de silicona curada al platino se envuelven en espiral y se vulcanizan en un solo cuerpo de trabajo pesado.',
        'Soporta presión positiva y vacío total. Cumple USP clase VI, FDA 21 CFR 177.2600, ISO 10993 y Farmacopea Europea 3.1.9.'
      ],
      keyfacts: [
        ['Temperatura', '−73 a +177 °C'],
        ['Presión de trabajo', '12,8 a 27,6 bar', '185 a 400 psi'],
        ['Vacío', 'Total', 'más de 29 inHg'],
        ['Diámetro interior', '12,7 a 63,5 mm', '1/2" a 2-1/2"'],
      ],
      sectors: [
        ['Farmacia y biofarmacia', 'Agua ultrapura, medios de cultivo, soluciones estériles y fluidos críticos en sistemas skid y líneas de proceso.'],
        ['Alimentos y bebidas', 'Procesamiento y transferencia sanitaria de alimentos líquidos, lácteos, concentrados, saborizantes y bebidas.'],
        ['Cosmética', 'Trasvase de cremas, lociones, emulsiones, aceites y materias primas.'],
        ['Lavado y servicios sanitarios', 'Estaciones de lavado (washdown) y líneas de succión y descarga de alta exigencia higiénica.'],
      ],
      feats: [
        ['Envuelta en espiral sobre mandril', 'Más presión de trabajo y flexibilidad; hasta 2-1/2" de diámetro interior (4" bajo pedido).'],
        ['Vacío total', 'Mantiene su forma bajo succión plena, sin colapsar.'],
        ['Resiste aplastamiento y torceduras', 'Construcción de trabajo pesado, con buena recuperación elástica.'],
        ['Silicona de alta pureza', 'Baja volatilidad: no migra ni altera el fluido.'],
        ['Libre de ingredientes de origen animal', 'Tubo interior certificado ADIF.'],
        ['Resistencia química y ambiental', 'Temperaturas extremas, químicos, ozono, radiación y humedad.'],
        ['Trazabilidad y validación', 'Identificación por lote en el empaque y paquete de validación bajo solicitud.'],
      ],
      layers: [
        ['Cubierta', 'Silicona curada al platino vulcanizada, exterior liso o corrugado', 'Resiste ozono, radiación, humedad y químicos.'],
        ['Refuerzo metálico', 'Alambre helicoidal de acero inoxidable 302/304', 'Da el vacío total y la resistencia al aplastamiento y a las torceduras.'],
        ['Refuerzo textil', 'Malla de poliéster (nylon) envuelta en espiral', 'Aumenta la resistencia a la presión interna.'],
        ['Tubo interior', 'Silicona curada al platino de baja volatilidad', 'Interior liso sanitario, libre de ingredientes de origen animal. Es la que toca el fluido.'],
      ],
      draw: { edges: [130, 120, 110, 96, 80], layers: [
        { rings: [['sil', 125, 10]], lead: [125, 100] },
        { rings: [['sil', 115, 10]], wire: [115, 60.21], lead: [115, 140] },
        { rings: [['braid', 103, 14]], lead: [103, 180] },
        { rings: [['sil', 88, 16]], lead: [88, 220] },
      ] },
      service: [
        ['Temperatura de trabajo', '−73,3 °C a +176,6 °C (−100 °F a +350 °F)'],
        ['Presión de trabajo a 21,1 °C', 'Exterior liso: 12,8 a 21,7 bar (185 a 315 psi). Exterior corrugado: 14,1 a 27,6 bar (205 a 400 psi). Según el diámetro interior.'],
        ['Vacío', 'Total (más de 29 inHg / 736 mmHg).'],
        ['Dureza del compuesto', '70 Shore A.'],
        ['Esterilización', 'Autoclave, limpieza en sitio (CIP) y esterilización en sitio (SIP).'],
        ['Pared nominal', '5,21 mm (0,205") liso · 5,72 mm (0,225") corrugado.'],
      ],
      certs: ['USP Clase VI', 'FDA 21 CFR 177.2600', 'ISO 10993', 'Farmacopea Europea 3.1.9', 'Libre de ingredientes de origen animal (ADIF)', 'ISO 9001:2015'],
      tables: [
        {
          title: 'Tabla de medidas · exterior liso',
          head: ['Nominal|pulg', 'DI|mm', 'DE|mm', 'Vacío|inHg', 'P. trabajo|bar (psi)', 'P. estallido|bar (psi)', 'Radio mín.|mm', 'Peso|kg/m'],
          rows: [
            ['3/4"', '19,05', '29,46', '>29', '21,7 (315)', '86,9 (1260)', '44,5', '0,534'],
            ['1"', '25,40', '35,81', '>29', '17,2 (250)', '68,9 (1000)', '76,2', '0,652'],
            ['1-1/2"', '38,10', '48,51', '>29', '17,2 (250)', '68,9 (1000)', '101,6', '1,019'],
            ['2"', '50,80', '61,21', '>29', '14,1 (205)', '56,5 (820)', '152,4', '1,302'],
            ['2-1/2"', '63,50', '73,91', '>29', '12,8 (185)', '51,0 (740)', '266,7', '1,562'],
          ],
          notes: ['Valores a 21,1 °C (70 °F). Pared nominal de 5,21 mm. Tramo estándar de 12 ft (3,66 m). Los diámetros de 3" y 4" son bajo pedido especial.'],
        },
        {
          title: 'Tabla de medidas · exterior corrugado (bajo pedido)',
          head: ['Nominal|pulg', 'DI|mm', 'DE|mm', 'Vacío|inHg', 'P. trabajo|bar (psi)', 'P. estallido|bar (psi)', 'Radio mín.|mm', 'Peso|kg/m'],
          rows: [
            ['1/2"', '12,70', '24,13', '>29', '27,6 (400)', '110,3 (1600)', '25,4', '0,418'],
            ['3/4"', '19,05', '30,48', '>29', '23,3 (338)', '93,1 (1350)', '38,1', '0,534'],
            ['1"', '25,40', '36,83', '>29', '19,9 (288)', '79,3 (1150)', '63,5', '0,652'],
            ['1-1/2"', '38,10', '49,53', '>29', '17,2 (250)', '68,9 (1000)', '76,2', '1,019'],
            ['2"', '50,80', '62,23', '>29', '14,1 (205)', '56,5 (820)', '139,7', '1,302'],
          ],
          notes: ['Pared nominal de 5,72 mm. Más flexible: para instalaciones con radios de curvatura cerrados. Tramo estándar de 12 ft (3,66 m).'],
        },
      ],
      supply: [
        ['Suministro', 'Por tramo estándar de 12 ft (3,66 m) o en longitudes a medida.'],
        ['Ensambles', 'Con conexiones sanitarias Tri-Clamp, SMS, DIN o acoples rápidos de acero inoxidable 316L, y casquillos de prensado, según el proceso.'],
      ],
      warnings: [ASSEMBLY_WARN, USE_WARN],
    },
  ];

  /* Cross-section drawing (viewBox 400 x 320). Same markup as the switcher in index.html,
   * so the layer hover works the same way. */
  function drawing(ref, label) {
    const cx = 160, cy = 160;
    let s = `<svg class="drawing" viewBox="0 0 400 320" role="img" aria-label="${label || 'Corte transversal de la referencia ' + ref.code}">`;
    s += '<line class="dw-cl" x1="160" y1="18" x2="160" y2="302"/><line class="dw-cl" x1="18" y1="160" x2="226" y2="160"/>';
    ref.draw.layers.forEach((L, i) => {
      s += `<g class="layer" data-layer="${i + 1}">`;
      L.rings.forEach(([k, r, sw]) => { s += `<circle class="dw-${k}" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw}"/>`; });
      (L.hid || []).forEach((r) => { s += `<circle class="dw-hid" cx="${cx}" cy="${cy}" r="${r}"/>`; });
      if (L.wire) s += `<circle class="dw-wire" cx="${cx}" cy="${cy}" r="${L.wire[0]}" stroke-width="9" stroke-dasharray="0 ${L.wire[1]}"/>`;
      L.rings.forEach(([, r, sw]) => { s += `<circle class="dw-hit" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw}"/>`; });
      const [r, y] = L.lead;
      const x = (cx + Math.sqrt(r * r - (y - cy) ** 2)).toFixed(1);
      s += `<line class="dw-lead" x1="${x}" y1="${y}" x2="360" y2="${y}"/><circle class="dw-dot" cx="${x}" cy="${y}" r="2.5"/>`;
      s += `<g class="dw-ball"><circle cx="372" cy="${y}" r="12"/><text x="372" y="${y}">${i + 1}</text></g></g>`;
    });
    ref.draw.edges.forEach((r) => { s += `<circle class="dw-edge" cx="${cx}" cy="${cy}" r="${r}"/>`; });
    return s + '</svg>';
  }

  /* Table head cell "DI|mm" -> label with unit underneath */
  const th = (h) => { const [t, u] = h.split('|'); return u ? `${t}<small>${u}</small>` : t; };

  window.CAUCE = { REFS, drawing, th, find: (slug) => REFS.find((r) => r.slug === String(slug || '').toLowerCase()) };
})();
