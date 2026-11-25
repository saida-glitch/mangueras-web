# UX/UI — Cauce · Mangueras de silicona (página construida)

> Prefijo de identificadores: **MSIL**
> Página: [`index.html`](index.html) · Estilos: [`styles.css`](styles.css) · Tokens: [`tokens.css`](tokens.css)
> Base: estructura de `mangueras_silicona.md` (AdvantaPure). UX de China Pneumatic. Paleta en la línea de Röchling, con valores propios.

---

## 01. Información general

| Campo | Valor |
|---|---|
| Marca | **Cauce**, marca respaldada por Representaciones Industriales R.D.V. Ltda. |
| Dominio | manguerasdesilicona.com |
| Relación con RDV | Marca independiente. RDV aparece solo como respaldo ("Una línea de" + logo RDV en el footer, con enlace a www.rdv.com.co). |
| Tipo de página | Landing de línea de producto, una sola página con anclas. |
| Referencias de producto | 8 (SIL-01 a SIL-08) |
| Acción principal | Solicitar cotización |
| Tecnología | HTML + CSS + JavaScript sin dependencias. Fuentes de Google Fonts. |

**Nombre:** se eligió "Cauce" después de una búsqueda web previa: no apareció ninguna marca de mangueras con ese nombre. **Falta confirmarlo en SIPI (SIC), clases 17 y 35**, antes de registrarlo.

---

## 02. Contenido

1. Header fijo: logo Cauce, dos anclas (Referencias, Aplicaciones) y botón "Cotizar".
2. Hero: antetítulo, título, una frase, dos botones y un plano técnico de SIL-02 con su cajetín.
3. "Ocho referencias en corte" (banda azul marino): selector de las 8 referencias. Cada una muestra su corte numerado, nombre, uso, construcción y el botón "Pedir esta ficha".
4. "Dónde trabaja cada referencia": 4 industrias con enlaces a sus referencias.
5. "Pida su cotización" (banda azul profundo): formulario en forma de cajetín, con teléfono, WhatsApp, correo y horario.
6. Footer (banda azul marino): logo Cauce, respaldo RDV, sucursales de Bogotá, Cali y Medellín, horario, anclas y créditos.
7. Columna flotante de contacto (WhatsApp, llamar, correo, cotizar) y botón para volver arriba.

### Las 8 referencias (muestra de estructura)

| Código | Nombre | Construcción | Uso principal |
|---|---|---|---|
| SIL-01 | Grado alimenticio | Tubo de silicona translúcida, sin refuerzo | Líquidos a baja presión o por gravedad |
| SIL-02 | Reforzada con malla de poliéster | Cubierta, malla de poliéster, tubo interior | Líquidos con presión de bombeo |
| SIL-03 | Con espiral de acero inoxidable | Cubierta, espiral embebida, tubo interior | Succión y descarga |
| SIL-04 | Curada con platino | Tubo de silicona curada con platino | Farmacia, biotecnología, laboratorio |
| SIL-05 | Para vapor | Cubierta, refuerzo textil en dos capas, tubo interior | Vapor y limpieza en sitio (CIP) |
| SIL-06 | Peristáltica | Tubo de pared gruesa | Dosificación con bomba peristáltica |
| SIL-07 | Radiador y turbo | Cubierta, capas de tela de refuerzo, tubo interior | Motores y aire de admisión |
| SIL-08 | Ducto de aire caliente | Espiral de acero, tela de fibra de vidrio con silicona | Extracción de aire caliente |

> Reemplazar por las referencias reales. Diámetros, presiones y longitudes van en la ficha técnica de cada una.

### Contacto (el mismo de RDV)

| Sede | Dirección | Teléfono | Correo |
|---|---|---|---|
| Bogotá · Oficina principal | Calle 17 #28-A-00 | (601) 360 7188 | ventas@rdv.com.co |
| Cali | Carrera 4 #21-56 | (602) 885 1111 | ventas2@rdv.com.co |
| Medellín | Carrera 66B #38-32, Laureles - Estadio | (604) 235 0080 | ventas3@rdv.com.co |

WhatsApp: (+57) 312 378 3525. Horario: lunes a viernes de 8:30 a. m. a 5:30 p. m., sábado de 9:00 a. m. a 12:00 m.

---

## 03. Enfoque

**Comercial y técnico (catálogo B2B).** Cada referencia se explica por su construcción en corte, no con adjetivos. "Cotizar" aparece en el header, el hero, cada referencia y la columna flotante.

---

## 04. Público objetivo

Ingenieros de proceso y de mantenimiento, jefes de planta y compradores industriales de alimentos y bebidas, farmacia y laboratorio, plantas con vapor y limpieza CIP, y mantenimiento automotriz e industrial.

---

## 05. Estructura de la página

```
Cauce · Mangueras de silicona
├── HEADER fijo: logo · Referencias · Aplicaciones · Cotizar      MSIL-SEC-001
├── MAIN
│   ├── Hero blanco (texto 5 col + plano SIL-02 7 col)            MSIL-SEC-002
│   ├── Ocho referencias en corte · banda azul marino            MSIL-SEC-003
│   ├── Dónde trabaja cada referencia · blanco (bento 7/5 + 5/7)  MSIL-SEC-004
│   └── Pida su cotización · banda azul profundo                 MSIL-SEC-005
├── FOOTER azul marino: marca, respaldo RDV, sucursales          MSIL-SEC-006
└── Columna flotante de contacto + botón para subir               MSIL-SEC-007
```

---

## 06. UX — Experiencia de usuario

- Header fijo: transparente arriba, blanco con sombra suave después de 100 px de scroll.
- Las secciones aparecen con un fundido hacia arriba (0,8 s) al entrar en pantalla, una sola vez. Sin JavaScript o con movimiento reducido, se ven de inmediato.
- Contacto en tres niveles: columna flotante (borde derecho en escritorio, barra inferior en móvil), bloque de contacto junto al formulario y sucursales en el footer.
- Botón para subir (celeste), visible después de bajar una pantalla.
- Cuatro caminos a la cotización: header, hero, "Pedir esta ficha" (preselecciona la referencia) y columna flotante.
- Selector con teclado (flechas, Inicio, Fin). En móvil es una fila horizontal desplazable.
- El formulario valida los campos obligatorios y, mientras no tenga destino, avisa que no se envió nada.
- No se usan carruseles. Los dos módulos que el usuario pidió conservar (referencias y formulario) siguen iguales.

---

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual
Página blanca con títulos azules en mayúsculas, esquinas rectas y sin sombras en el contenido. Los dos módulos principales conservan la hoja de plano en bandas azul marino con línea blanca. Los planos del hero usan línea azul sobre cuadrícula clara.

### 7.2. Paleta de colores (propia de Cauce)

| Color | HEX | Uso |
|---|---|---|
| Azul Cauce | `#0B5CAD` | Títulos, enlaces, botón principal, pestaña activa en fondo claro, planos |
| Azul Cauce oscuro | `#084A8C` | Hover del azul |
| Azul marino | `#0A3756` | Logotipo, banda de referencias, footer |
| Azul profundo | `#072A44` | Banda de cotización |
| Celeste | `#13A8DC` | Anillo interior del logo, línea del hero, iconos del footer, botón para subir |
| Verde | `#3E9E45` | Botón de WhatsApp en la columna flotante |
| Blanco | `#FFFFFF` | Fondo general |
| Gris azulado claro | `#F2F6F9` | Inicio del hero, fichas de texto |
| Texto | `#16283A` / `#3B4C5C` | Párrafos y texto secundario |
| Etiquetas | `#5A6B7A` | Etiquetas y textos menores |
| Líneas | `#8FA6BA` / `#D3DDE6` | Marcos y divisiones |

Dentro de las bandas oscuras (`.band-dark`), el texto y las líneas pasan a blanco y el botón principal se vuelve blanco con texto azul marino.

### 7.3. Tipografía
Chakra Petch 600 (títulos; H1 y H2 en mayúsculas) · IBM Plex Sans 400/500 (texto y controles) · IBM Plex Mono 500 (códigos SIL y antetítulos).

### 7.4. Layout
Contenedor de 1440 px, 12 columnas con separación de 32 px y márgenes de 64 px. Entre secciones, de 120 a 144 px. Alternancia blanco / azul marino / blanco / azul profundo / azul marino.

### 7.5. Tratamientos
Doble línea de marco en planos y fotos, tramado para las capas de refuerzo, fotos en duotono de azul a blanco, y línea superior azul de 2 px en las fichas de texto.

---

## 08. Componentes UI

Logo Cauce (símbolo de manguera en corte + palabra), botón principal (relleno), botón secundario (contorno), plano con cajetín, pestaña de referencia, corte con globos numerados, ficha de especificación, ficha de aplicación con foto y de texto, formulario cajetín, bloque de sucursal con iconos, columna flotante de contacto y botón para subir.

### Logo
- `img/cauce-logo.svg`: para fondo claro (azul marino, anillo azul y celeste).
- `img/cauce-logo-blanco.svg`: para fondo oscuro.
- `img/cauce-icono.svg`: ícono de pestaña.

Símbolo: dos anillos concéntricos, que representan la manguera en corte con sus capas. Palabra: CAUCE en trazos rectos con esquinas en chaflán, de la misma familia que Chakra Petch.

## 09. Animaciones
Línea celeste sobre el H1 que se dibuja una vez, fundido de las secciones al entrar, header que cambia de color, botón para subir que aparece y desaparece. Hover en 220 ms. Se respeta `prefers-reduced-motion`.

## 10. Interacciones
Pestañas (clic y teclado), enlaces SIL-0X hacia la ficha, "Pedir esta ficha" hacia el formulario, validación del formulario, enlaces `tel:`, `mailto:` y WhatsApp, y foco visible en todo.

## 11. Responsive
En móvil: header con logo y Cotizar, hero apilado, selector en fila desplazable, bento, formulario y sucursales en una columna, y columna flotante convertida en barra inferior con cuatro botones.

## 12. Recursos
Logos Cauce (SVG), logo RDV blanco (respaldo, `img/logo-rdv-blanco.png`), planos SVG y 2 fotos provisionales de Wikimedia Commons (acreditadas en el footer).

---

## 17. Pendientes para publicar

1. Confirmar "Cauce" en SIPI (SIC), clases 17 y 35, y radicar la solicitud de registro.
2. Referencias reales (códigos, nombres, usos, capas).
3. Fichas técnicas: diámetros, presión, temperatura y longitudes.
4. Destino del formulario (`data-endpoint`).
5. Dos fotos propias para reemplazar las provisionales: `hallmarkSlots({ 'app-alimentos': 'img/alimentos.jpg', 'app-farmacia': 'img/farmacia.jpg' })`.
6. Publicar en manguerasdesilicona.com.
