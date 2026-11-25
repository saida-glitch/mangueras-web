# UX/UI — Mangueras de Silicona

> Contenido base copiado de la referencia AdvantaPure · Tubing and Hose (`referencias/advantapure/referencia_advantapure.md`).

> Prefijo de identificadores: **ADVP**
> Convención de verificación: **[V]** = verificado con el navegador o con CSS calculado (`getComputedStyle`) · **[A]** = aproximación visual a partir de capturas · **[NV]** = no verificable en este análisis.

---

## 01. Información general

| Campo | Valor |
|---|---|
| Nombre de la página | AdvantaPure — "Tubing and Hose" (título del documento: *TPE & Silicone Tubing - High Purity Process Hoses for Biopharma*) |
| URL de referencia | https://www.advantapure.com/tubing-and-hose/ |
| Tipo de página web | Página de categoría de productos (landing de línea de producto) dentro de un sitio corporativo B2B de fabricante industrial. Construida en WordPress con editor de bloques (Gutenberg) y tema propio `ip_master`. |
| Fecha de análisis | 24 de noviembre de 2026 |

---

## 02. Contenido

La página presenta la línea de **tubos y mangueras de alta pureza** del fabricante (silicona curada con platino, TPE y mangueras con liner de PTFE) para industria biofarmacéutica y farmacéutica.

Distribución del contenido, de arriba abajo:

1. Barra superior de contacto + header con logo, menú principal y buscador.
2. Hero con imagen de fondo de tubos translúcidos, breadcrumb, título H1 y párrafo introductorio.
3. Fila de tres botones que funcionan como índice interno (anclas) hacia cada familia de producto.
4. Cuatro bloques de familias de producto, cada uno con: logo de submarca → párrafo descriptivo → título H2 → cuadrícula de tarjetas de producto. Los bloques se separan con líneas horizontales grises.
5. Bloque "Our Product Categories": cuadrícula de 8 tarjetas de texto que enlazan a otras categorías.
6. Bloque "Stay in the know!" (suscripción a newsletter).
7. Footer en tres franjas: formulario de contacto + datos de contacto sobre fondo fotográfico desenfocado; logo + enlaces + sellos de certificación; copyright + enlaces legales + redes sociales.

**Tipos de contenido y recursos:** texto descriptivo técnico, fotografía de producto sobre fondo verde azulado (teal), logotipos de submarca (AdvantaSil, AdvantaBio, AdvantaFlex, AdvantaPure), iconos de línea (teléfono, pin, sobre, flecha, chevron, lupa), sellos de certificación (B Corp, ESOP, SBA, EcoVadis) y una fotografía de fondo desenfocada en el footer. No hay video, audio ni elementos 3D **[V]**.

---

## 03. Enfoque

**Enfoque principal: comercial e informativo (catálogo B2B).** Secundario: corporativo/institucional.

Cómo se manifiesta en el diseño:

- **Comercial:** la página está organizada como catálogo. Cada producto se presenta en una tarjeta con foto, nombre técnico, especificación corta y un enlace "View Details". Los datos de contacto (teléfonos, formulario, distribuidor) aparecen en la parte superior y en el footer.
- **Informativo:** usa nomenclatura técnica (APST, APLT, APHP, "Platinum-Cured", "Polyester Braid") y párrafos breves que explican cada familia de producto.
- **Corporativo:** las submarcas tienen logo propio y en el footer aparecen sellos de certificación.
- La estética es **funcional y limpia**: fondo blanco, un solo color de marca (teal), tipografía sans-serif única y casi sin animaciones.

---

## 04. Público objetivo

*(Inferencia basada en contenido, lenguaje y estructura.)*

Profesionales técnicos y de compras de la industria **biofarmacéutica, farmacéutica y de alimentos y bebidas**, como ingenieros de proceso, responsables de validación y compradores industriales. El lenguaje técnico, las referencias de producto por código, la presencia de "Find a Distributor" y el formulario que pide "Company Name" apuntan a un público B2B que ya conoce el sector.

---

## 05. Estructura de la página

### Árbol jerárquico



### Detalle por sección

#### ADVP-SEC-001 · Barra superior de contacto


#### ADVP-SEC-002 · Header principal


#### ADVP-SEC-003 · Hero


#### ADVP-SEC-004 · Botones de anclaje (índice interno)


#### ADVP-SEC-005 a ADVP-SEC-008 · Bloques de familia de producto


#### ADVP-SEC-009 · Our Product Categories


#### ADVP-SEC-010 · Stay in the know!


#### Bloque oculto · Listado WooCommerce


#### ADVP-SEC-011 · Footer: contacto


#### ADVP-SEC-012 · Footer: franja de marca


#### ADVP-SEC-013 · Footer: franja legal


## 06. UX — Experiencia de usuario

**Recorrido.** El usuario entra a un hero oscuro y tecnológico con el header transparente encima. Al bajar, el header se vuelve blanco y el contenido pasa a fondos claros: primero el catálogo destacado en cuadrícula, luego los sectores en carrusel, después los accesos a catálogo, equipo y servicios, una pausa visual con la banda de video, noticias y, al final, la franja azul de contacto y el footer. Los botones de contacto acompañan todo el recorrido en el borde derecho (escritorio) o abajo (móvil).

**Sistema de navegación.**
- Escritorio: menú horizontal con megamenús que se abren al pasar el cursor (CHP-NAV-001). Cada megamenú ocupa todo el ancho bajo el header: imagen grande a la izquierda (30 %) y una cuadrícula de 3 columnas de tarjetas blancas con icono o foto y nombre (70 %) **[V]**. No hay un tercer nivel en escritorio **[V]**.
- Tablet y móvil: botón circular azul de hamburguesa que despliega el menú con `slideToggle` (deslizamiento vertical) **[V]**. Las entradas con chevron abren paneles que se superponen al menú, con un botón gris en píldora "‹ Volver"; "Productos" tiene un tercer nivel con 59 elementos **[V]** (CHP-NAV-002).
- Atajos: buscador desplegable, selector de idioma, columna flotante de contacto y botón "TOP".

**Comportamiento de los menús.** En escritorio, el megamenú aparece y desaparece sin transición (`display: none` → `flex`) **[V]**. La entrada "Inicio" en hover se convierte en un bloque azul `#0085C7` de toda la altura del header con texto blanco; las demás entradas cambian el texto a azul **[V]** (D15). Los elementos del megamenú en hover pasan el texto a azul **[V]**.

**Jerarquía de contenidos.** Cada sección se abre con un título centrado (azul en la primera, gris oscuro en el resto) y termina en botones de acción. Los productos se muestran antes que la información corporativa.

**Organización de las acciones.** Un único estilo de botón en píldora repetido (azul relleno o blanco) con textos "Tome más / Tomar más". Contacto en tres niveles: columna flotante permanente, franja "Escríbenos" y datos del footer.

**Comportamiento durante el scroll.**
- Header fijo con cambio de transparente a blanco a partir de 100 px **[V]**.
- Revelado de secciones con WOW.js + Animate.css: `fadeInUp` o `fadeInLeft`, 1 s, retardo 0,1 s **[V]**. Antes de entrar en pantalla, las secciones inferiores están con `visibility: hidden` **[V]**.
- Banda de video con fondo fijo (efecto tipo parallax) **[V]**.
- No hay smooth scroll del documento (`scroll-behavior: auto`) **[V]**; el botón "TOP" sí anima el scroll hasta arriba con jQuery (`animate`, "slow") **[V]**.

**Retroalimentación visual.** Inversión de colores en botones, texto azul en enlaces, bloque azul en "Inicio", zoom de imágenes en tarjetas, video en tarjetas de producto, fondo azul en el idioma resaltado y en las flechas de carrusel.

**Transiciones entre páginas.** No hay transiciones; los enlaces cargan páginas nuevas. Varias entradas del megamenú se abren en pestaña nueva (`target="_blank"`) **[V]**.

**Otros comportamientos.** El `<body>` bloquea el menú contextual, el arrastre y la selección de texto mediante atributos `oncontextmenu`, `ondragstart` y `onselectstart` **[V]**.

**Storytelling visual.** Ligero: del lema de innovación (robot) se pasa al producto, luego al uso en industrias y finalmente a la empresa y su equipo **[A]**.

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual


### 7.2. Paleta de colores
| Color | Código HEX | Uso dentro de la interfaz |
|---|---|---|
| Azul de marca | `#0064B3` **[V]** | Títulos, enlaces, selector de división, bloque "Engineering plastics", botones de contorno, fondo del formulario, pestaña de sobre, iconos "+" |
| Azul marino | `#034067` **[V]** | Bloque "Industrial plastics" |
| Celeste | `#04BBEE` **[V]** | Bloque "High-performance plastics", botón de newsletter flotante, botón "volver arriba", botón "Aplicar" del idioma |
| Verde | `#6CC24A` **[V]** | Pestaña flotante "Contacto" |
| Azul oscuro (hover) | `#003967` **[V]** | Color de los enlaces azules en hover |
| Azul grisáceo oscuro | `#253746` **[V]** | Hover de los enlaces del footer |
| Fondo de página | `#FDFDFD` **[V]** | Fondo general (blanco casi puro) |
| Blanco | `#FFFFFF` **[V]** | Header, tarjetas, megamenú, modal |
| Gris claro | `#F1F1F1` **[V]** | Franja de descargas, panel del selector de idioma, texto del footer |
| Texto principal | `#212529` **[V]** | Párrafos |
| Negro | `#000000` **[V]** | Enlaces del menú principal en reposo |
| Gris de breadcrumb | `#4E575E` **[V]** | Texto del breadcrumb; base del footer |
| Fondo del footer | `rgba(78,87,94,.7)` **[V]** → `#83898E` aprox. **[A]** | Footer |
| Gris de bordes de campo | `#A2AAAD` **[V]** | Borde de los inputs |
| Gris de campo deshabilitado | `#E9ECEF` **[V]** | Campo "Asunto" de solo lectura |
| Azul de foco | `#34A5FF` **[V]** | Borde de input enfocado |
| Overlay del buscador | `rgba(0,0,0,.8)` **[V]** | Fondo detrás de la búsqueda |
| Overlay del lightbox | `#000000` al 90 % **[V]** | Fondo del visor de imágenes |

No hay degradados en la interfaz **[V]**.


### 7.3. Tipografía



### 7.4. Layout y composición



### 7.5. Tratamientos y efectos visuales



## 08. Componentes UI

#### ADVP-UI-001 · Barra de contacto superior


#### ADVP-UI-002 · Menú principal con desplegables


#### ADVP-UI-003 · Buscador


#### ADVP-UI-004 · Tarjeta de producto


#### ADVP-UI-005 · Tarjeta de categoría (solo texto)


#### ADVP-UI-006 · Botón de anclaje (botón primario relleno)


#### ADVP-UI-007 · Botón secundario oscuro


#### ADVP-UI-008 · Enlace "View Details" con flecha

#### ADVP-UI-009 · Logo de submarca como encabezado


#### ADVP-UI-010 · Formulario de contacto (Gravity Forms)


#### ADVP-UI-011 · Fila de dato de contacto con icono


#### ADVP-UI-012 · Sellos de certificación


#### ADVP-UI-013 · Iconos sociales


#### ADVP-UI-014 · Banner de consentimiento de cookies (WebToffee)


#### ADVP-UI-015 · Menú móvil off-canvas


#### ADVP-UI-016 · Separador horizontal


#### ADVP-UI-017 · Breadcrumb


---

## 09. Animaciones y Motion Design



## 10. Interacciones

| ID | Elemento | Acción del usuario | Respuesta de la interfaz | Tipo |
|---|---|---|---|---|
| ADVP-INT-001 | Ítem del menú principal | Hover | Se abre el panel desplegable con subítems | Funcional |
| ADVP-INT-002 | Subítem con hijos ("Meet the Team", "Global Locations") | Hover | Se abre un sub-submenú lateral | Funcional |
| ADVP-INT-003 | Botón de anclaje | Clic | Desplazamiento suave hasta la familia de producto; la URL cambia a `#ancla` | Funcional |
| ADVP-INT-004 | "View Details" / imagen de tarjeta | Clic | Navega a la ficha del producto | Funcional |
| ADVP-INT-005 | "View Details" / imagen de tarjeta | Hover | El color pasa de teal a azul marino | Retroalimentación |
| ADVP-INT-006 | Enlaces de la barra superior y del footer | Hover | Baja la opacidad, sube 1 px y aparece un fondo translúcido | Retroalimentación |
| ADVP-INT-007 | Botón de anclaje | Hover | El texto y el borde pasan a negro | Retroalimentación |
| ADVP-INT-008 | Submit / View Global Locations | Hover | El fondo pasa a blanco al 70 % y el texto a negro | Retroalimentación |
| ADVP-INT-009 | Teléfonos | Clic | Enlace `tel:` que abre la llamada | Funcional |
| ADVP-INT-010 | Campos del formulario | Foco | Aparece una sombra suave | Retroalimentación |
| ADVP-INT-011 | Lupa (tablet y móvil) | Toque | La lupa se resalta en teal y aparece el campo de búsqueda bajo el header | Funcional |
| ADVP-INT-012 | Hamburguesa | Toque | Se abre el menú a pantalla completa; la X lo cierra | Funcional |
| ADVP-INT-013 | Chevron del menú móvil | Toque | Expande o colapsa el submenú (acordeón) | Funcional |
| ADVP-INT-014 | Página | Scroll hacia abajo | El header principal pasa a fijo con fondo blanco y sombra | Funcional |
| ADVP-INT-015 | Banner de cookies | Clic en Customize / Reject / Accept | Se cierra el banner y queda el botón flotante de preferencias | Funcional |
| ADVP-INT-016 | Tarjeta de producto (contenedor) | Hover | Sin cambio visual | — |
| ADVP-INT-017 | Navegación por teclado | Tab | Existe un enlace "Skip to content" oculto; los subítems muestran un contorno de foco (visible en las capturas como recuadro gris) **[A]** | Funcional |

---

## 11. Diseño responsive



## 12. Recursos gráficos y multimedia



## 13. Tecnologías relacionadas con el UX/UI



---

## 14. Propiedades visuales principales — Design tokens


## 15. Catálogo de elementos de referencia

| ID | Elemento | Categoría | Ubicación | Descripción breve |
|---|---|---|---|---|
| ADVP-SEC-001 | Barra superior de contacto | SEC | Header | Franja teal con teléfonos y enlaces rápidos |
| ADVP-SEC-002 | Header principal | SEC | Header | Logo, menú horizontal y buscador píldora |
| ADVP-SEC-003 | Hero con degradado | SEC | Inicio del main | Foto a ancho completo + degradado teal→transparente, breadcrumb, H1 e intro |
| ADVP-SEC-004 | Fila de botones de anclaje | SEC | Bajo el hero | Índice interno hacia las familias de producto |
| ADVP-SEC-005 | Bloque AdvantaSil | SEC | Main | Logo de submarca + intro + H2 + 7 tarjetas |
| ADVP-SEC-006 | Bloque AdvantaBio/EcoFlex | SEC | Main | Mismo patrón, 1 tarjeta |
| ADVP-SEC-007 | Bloque AdvantaFlex | SEC | Main | Mismo patrón, 1 tarjeta |
| ADVP-SEC-008 | Bloque Process Hoses | SEC | Main | Mismo patrón, 1 tarjeta |
| ADVP-SEC-009 | Our Product Categories | SEC | Final del main | 8 tarjetas de texto en 4×2 |
| ADVP-SEC-010 | Stay in the know! | SEC | Final del main | Título + texto + formulario HubSpot |
| ADVP-SEC-011 | Footer de contacto | SEC | Footer | Formulario + datos de contacto sobre foto desenfocada |
| ADVP-SEC-012 | Franja de marca | SEC | Footer | Logo, enlaces con barras separadoras y sellos |
| ADVP-SEC-013 | Franja legal | SEC | Footer | Copyright, legales y redes sobre teal |
| ADVP-UI-001 | Barra de contacto con iconos | UI | Header | Enlaces blancos con iconos y separadores |
| ADVP-UI-002 | Menú con desplegables | UI | Header | Paneles blancos con filas separadas y sombra |
| ADVP-UI-003 | Buscador píldora / lupa | UI | Header | Campo redondeado; en móvil, icono que despliega el campo |
| ADVP-UI-004 | Tarjeta de producto | UI | Bloques de producto | Imagen 5:4 + título + especificación + View Details |
| ADVP-UI-005 | Tarjeta de categoría | UI | SEC-009 | Tarjeta solo de texto con enlace |
| ADVP-UI-006 | Botón primario teal | UI | SEC-004 | Relleno teal, radio de 10 px, mayúsculas |
| ADVP-UI-007 | Botón secundario azul marino | UI | Footer | Relleno #244461; en hover, blanco translúcido |
| ADVP-UI-008 | Enlace "View Details →" | UI | Tarjetas | Enlace de texto en mayúsculas con flecha |
| ADVP-UI-009 | Logo de submarca como titular | UI | Bloques de producto | Imagen que encabeza cada familia |
| ADVP-UI-010 | Formulario de contacto | UI | SEC-011 | Campos blancos sobre fondo oscuro, 2 + 1 columnas |
| ADVP-UI-011 | Fila de contacto con icono | UI | SEC-011 | Icono + datos con sangría |
| ADVP-UI-012 | Fila de sellos | UI | SEC-012 | 4 logos de certificación de 45 px |
| ADVP-UI-013 | Iconos sociales | UI | SEC-013 | YouTube y LinkedIn blancos |
| ADVP-UI-014 | Banner de cookies | UI | Flotante, abajo a la izquierda | Caja con 3 botones + botón flotante de preferencias |
| ADVP-UI-015 | Menú off-canvas móvil | UI | Tablet y móvil | Pantalla completa gris claro con acordeón |
| ADVP-UI-016 | Separador horizontal | UI | Entre bloques | Línea gris de 3 px |
| ADVP-UI-017 | Breadcrumb | UI | Hero | Ruta en blanco de 12 px |
| ADVP-ANI-001 | Fade de opacidad en hover | ANI | Enlaces | Opacidad a 0.6–0.7 |
| ADVP-ANI-002 | Smooth scroll por ancla | ANI | SEC-004 | Desplazamiento suave a la sección |
| ADVP-ANI-003 | Nudge vertical | ANI | Menú y footer | Subida de 1 px + fondo translúcido |
| ADVP-ANI-004 | Nudge lateral | ANI | Submenús | Desplazamiento de 2 px a la derecha |
| ADVP-ANI-005 | Transición de color de botón | ANI | Botones | Cambio de color en 0.3 s |
| ADVP-ANI-006 | Slide del off-canvas | ANI | Menú móvil | Transición de `transform` de 0.3 s |
| ADVP-ANI-007 | Acordeón móvil | ANI | Menú móvil | Despliegue de submenú con chevron invertido |
| ADVP-ANI-008 | Aparición de imagen diferida | ANI | Imágenes | Keyframe `show-content-image` (no observada) |
| ADVP-INT-001 | Abrir desplegable con hover | INT | Menú | Muestra el panel de subítems |
| ADVP-INT-002 | Sub-submenú lateral | INT | Menú | Panel secundario a la derecha |
| ADVP-INT-003 | Clic en ancla | INT | SEC-004 | Navega dentro de la página |
| ADVP-INT-004 | Clic en "View Details" | INT | Tarjetas | Navega a la ficha |
| ADVP-INT-005 | Hover en "View Details" | INT | Tarjetas | Cambio a azul marino |
| ADVP-INT-006 | Hover en enlaces de navegación | INT | Header y footer | Opacidad + nudge + fondo |
| ADVP-INT-007 | Hover en botón de anclaje | INT | SEC-004 | Texto y borde negros |
| ADVP-INT-008 | Hover en botón oscuro | INT | Footer | Fondo blanco translúcido |
| ADVP-INT-009 | Clic en teléfono | INT | Barra superior y footer | Enlace `tel:` |
| ADVP-INT-010 | Foco en campo | INT | Formulario | Sombra suave |
| ADVP-INT-011 | Toque en lupa móvil | INT | Header móvil | Despliega el buscador |
| ADVP-INT-012 | Toque en hamburguesa | INT | Header móvil | Abre el menú a pantalla completa |
| ADVP-INT-013 | Toque en chevron móvil | INT | Off-canvas | Acordeón |
| ADVP-INT-014 | Scroll → header fijo | INT | Header | El header pasa a fijo con sombra |
| ADVP-INT-015 | Elección de cookies | INT | Banner | Cierra el banner y deja el botón flotante |
| ADVP-INT-016 | Hover en tarjeta | INT | Tarjetas | Sin cambio |
| ADVP-INT-017 | Teclado / skip link | INT | Global | "Skip to content" y contornos de foco |
| ADVP-VIS-001 | Fotografía de producto sobre teal | VIS | Tarjetas | Fondo de color uniforme en todas las fotos |
| ADVP-VIS-002 | Foto del hero con tubos translúcidos | VIS | Hero | Imagen de categoría |
| ADVP-VIS-003 | Iconografía de línea monocroma | VIS | Global | Iconos simples en blanco o teal |
| ADVP-VIS-004 | Separadores grises | VIS | Main | Ritmo visual entre bloques |
| ADVP-VIS-005 | Sellos de certificación | VIS | Footer | Refuerzo institucional |
| ADVP-LAY-001 | Contenedor de 1400 px alineado a la izquierda | LAY | Global | Columna única de bloques apilados |
| ADVP-LAY-002 | Patrón logo → intro → H2 → grid | LAY | Bloques de producto | Estructura repetida por familia |
| ADVP-LAY-003 | Grid de tarjetas de 4 columnas | LAY | Bloques de producto | `gap: 20px`; filas incompletas alineadas a la izquierda |
| ADVP-LAY-004 | Footer de contacto en 2 columnas | LAY | Footer | Formulario / datos |
| ADVP-LAY-005 | Footer en tres franjas | LAY | Footer | Contacto / marca / legal |
| ADVP-NAV-001 | Menú horizontal con desplegables | NAV | Header | Navegación principal en escritorio |
| ADVP-NAV-002 | Índice de anclas | NAV | SEC-004 | Navegación interna |
| ADVP-NAV-003 | Header fijo al hacer scroll | NAV | Header | `.is-sticky`, fondo blanco y sombra |
| ADVP-NAV-004 | Breadcrumb | NAV | Hero | Ruta jerárquica |
| ADVP-NAV-005 | Menú off-canvas con acordeón | NAV | Tablet y móvil | Navegación táctil |
| ADVP-EFX-001 | Degradado sobre imagen | EFX | Hero | Teal opaco → blanco translúcido |
| ADVP-EFX-002 | Sombras suaves de tarjeta | EFX | Tarjetas | `0 4px 8px rgba(0,0,0,.25)` |
| ADVP-EFX-003 | Foto desenfocada + overlay de color | EFX | Footer | `blur(4px)` + teal al 90 % |
| ADVP-EFX-004 | Sombra del header fijo | EFX | Header | `0 2px 10px rgba(0,0,0,.1)` |
| ADVP-TYP-001 | Montserrat como familia única | TYP | Global | Pesos 500–700 |
| ADVP-TYP-002 | Botones en mayúsculas y negrita | TYP | Botones | 16 px, peso 700, uppercase |
| ADVP-TYP-003 | H2 del footer con tracking negativo | TYP | Footer | 40 px, -1 px |
| ADVP-COL-001 | Teal primario #337F84 | COL | Global | Marca y acciones |
| ADVP-COL-002 | Azul marino #244461 | COL | Botones y hover | Secundario |
| ADVP-COL-003 | Texto #1D1D1D sobre blanco | COL | Global | Contraste base |
| ADVP-COL-004 | Gris de separador #929292 | COL | Main | Divisiones |
| ADVP-RES-001 | Grid 4 → 2 → 1 columnas | RES | Tarjetas | Escritorio / tablet / móvil |
| ADVP-RES-002 | Menú → hamburguesa + lupa | RES | Header | Desde la resolución de tablet |
| ADVP-RES-003 | Barra superior apilada | RES | Header móvil | Tres líneas centradas |
| ADVP-RES-004 | Botones de anclaje apilados | RES | SEC-004 | Ancho completo en móvil |
| ADVP-RES-005 | Footer en una columna | RES | Footer | Contenido apilado y centrado |
| ADVP-RES-006 | H1 de 40 → 30 px | RES | Hero | Reducción tipográfica |

---

## 16. Referencias visuales

Todas las capturas son reales y están en `referencias/advantapure/evidencias/`.

### Escritorio (1440×900)



### Tablet (834×1112)

| Captura | IDs relacionados |
|---|---|
| ![Tablet hero](referencias/advantapure/evidencias/T_02_hero.png) | ADVP-RES-002 |
| ![Tablet página completa](referencias/advantapure/evidencias/T_00_pagina_completa.png) | ADVP-RES-001 |
| ![Tablet menú abierto](referencias/advantapure/evidencias/T_03_menu_abierto.png) · ![Tablet submenú](referencias/advantapure/evidencias/T_04_submenu_movil.png) | ADVP-UI-015, NAV-005 |
| ![Tablet con cookies](referencias/advantapure/evidencias/T_01_inicial_con_cookies.png) | ADVP-UI-014 |

### Móvil (iPhone 13, 390×844)

| Captura | IDs relacionados |
|---|---|
| ![Móvil con cookies](referencias/advantapure/evidencias/M_01_inicial_con_cookies.png) | ADVP-UI-014, RES-003 |
| ![Móvil hero](referencias/advantapure/evidencias/M_02_hero.png) | ADVP-RES-003, RES-006 |
| ![Móvil página completa](referencias/advantapure/evidencias/M_00_pagina_completa.png) | ADVP-RES-001, RES-004 |
| ![Móvil menú abierto](referencias/advantapure/evidencias/M_03_menu_abierto.png) | ADVP-UI-015 |
| ![Móvil acordeón](referencias/advantapure/evidencias/M_04_submenu_movil.png) | ADVP-ANI-007, INT-013 |
| ![Móvil búsqueda](referencias/advantapure/evidencias/M_05_busqueda_movil.png) | ADVP-INT-011 |
| ![Móvil footer](referencias/advantapure/evidencias/M_06_footer_movil.png) | ADVP-RES-005 |
| ![Móvil header fijo al bajar](referencias/advantapure/evidencias/M_07_scroll_abajo.png) · ![Móvil header fijo al subir](referencias/advantapure/evidencias/M_08_scroll_arriba.png) | ADVP-NAV-003 |

---

## 17. Alcance del análisis

- **Páginas inspeccionadas:** solo https://www.advantapure.com/tubing-and-hose/. No se navegó a fichas de producto ni a otras páginas, así que lo que ocurre tras hacer clic en "View Details" o en otros enlaces no se documenta.
- **Dispositivos y resoluciones:** escritorio 1440×900; tablet 834×1112 con emulación táctil; móvil iPhone 13 (390×844, emulación de Playwright).
- **Herramientas:** Chromium headless con Playwright (capturas, `getComputedStyle`, simulación de hover, foco, clic, toque y scroll, lectura de hojas de estilo y keyframes), `curl` para el HTML fuente y lectura del contenido de texto de la página. La extensión de navegador Claude in Chrome no estaba conectada y no se usó.
- **No verificado:**
  - Formulario de newsletter de HubSpot: no se renderizó en el entorno de análisis.
  - Validación y mensajes de error o éxito del formulario de contacto: no se envió.
  - Animación de aparición de imágenes `show-content-image`: definida en el CSS pero no observada.
  - Dirección exacta y fluidez del slide del off-canvas: deducidas del CSS, no grabadas.
  - Comportamiento con teclado más allá del skip link y de los contornos de foco visibles.
  - Resoluciones intermedias distintas de las tres inspeccionadas.
- **Control de mezcla:** toda la información de este documento proviene exclusivamente de la URL indicada; no se combinó con otras referencias.
