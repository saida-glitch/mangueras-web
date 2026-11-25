# Referencia UX/UI — AdvantaPure · Tubing and Hose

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

```
Página Tubing and Hose
├── Banner de cookies (flotante, abajo a la izquierda)          ADVP-UI-014
├── HEADER
│   ├── Barra superior de contacto (teal)                       ADVP-SEC-001
│   └── Header principal: logo · menú · buscador                ADVP-SEC-002
│       └── (al hacer scroll se vuelve fijo)                    ADVP-NAV-003
├── MAIN
│   ├── Hero (cover con imagen + degradado)                     ADVP-SEC-003
│   │   ├── Breadcrumb
│   │   ├── H1
│   │   └── Párrafo introductorio
│   ├── Botones de anclaje (índice interno)                     ADVP-SEC-004
│   ├── Familia AdvantaSil (7 tarjetas)                         ADVP-SEC-005
│   ├── ── separador ──
│   ├── Familia AdvantaBio / EcoFlex (1 tarjeta)                ADVP-SEC-006
│   ├── ── separador ──
│   ├── Familia AdvantaFlex (1 tarjeta)                         ADVP-SEC-007
│   ├── ── separador ──
│   ├── Familia High-Purity Process Hoses (1 tarjeta)           ADVP-SEC-008
│   ├── ── separador ──
│   ├── Our Product Categories (8 tarjetas de texto)            ADVP-SEC-009
│   ├── ── separador ──
│   └── Stay in the know! (newsletter)                          ADVP-SEC-010
└── FOOTER
    ├── Contacto: formulario + datos (fondo desenfocado)        ADVP-SEC-011
    ├── Franja de marca: logo · enlaces · sellos                ADVP-SEC-012
    └── Franja legal: copyright · legales · redes (teal)        ADVP-SEC-013
```

### Detalle por sección

#### ADVP-SEC-001 · Barra superior de contacto
- **Función:** dar acceso inmediato a teléfonos y acciones de contacto.
- **Contenido:** dos teléfonos con icono de auricular a la izquierda; "Find a Distributor" (con icono de pin), "Contact Us" y "Newsletter Sign-Up" a la derecha.
- **Distribución:** flex con `space-between`; altura de 77 px en escritorio, padding vertical de 25 px **[V]**.
- **Visual:** fondo `#337F84`, texto blanco de 14 px y peso 600 en los teléfonos. Los enlaces de la derecha se separan con líneas verticales finas oscuras **[A]**.
- **Interacción:** al pasar el cursor, los enlaces bajan su opacidad a 0.7 con una transición de 0.3 s **[V]**.

#### ADVP-SEC-002 · Header principal
- **Función:** identidad de marca, navegación principal y búsqueda.
- **Contenido:** logo AdvantaPure (SVG, 239×52 px) a la izquierda; menú horizontal (Products, Single-Use Solutions, Resources, Innovation, Our Company, Careers) con chevrones a la derecha; buscador tipo "píldora" debajo del logo **[V]**.
- **Distribución:** contenedor flex de 1400 px de ancho máximo con padding lateral. El menú queda alineado arriba a la derecha y el buscador en una segunda línea a la izquierda (302×40 px) **[V]**.
- **Visual:** fondo blanco, texto `#1D1D1D` de 16 px y peso 500, chevrones en teal.
- **Interacciones:** menús desplegables al pasar el cursor (ADVP-UI-002); el header se vuelve fijo al hacer scroll (ADVP-NAV-003).
- Existe un párrafo con el lema "Manufacturers of High Purity Tubing, Hose, and Single Use Assemblies" en el DOM con `position: absolute`. No aparece visible en las capturas **[V/A]**.

#### ADVP-SEC-003 · Hero
- **Función:** presentar la categoría.
- **Contenido:** breadcrumb ("Home › Tubing and Hose", 12 px), H1 "High Purity Tubing & Hose" (40 px, peso 700) y párrafo introductorio de 16 px con un ancho máximo de 645 px **[V]**.
- **Distribución:** bloque de ancho completo de 407 px de alto. El texto está alineado a la izquierda y ocupa aproximadamente la mitad izquierda; la imagen domina la mitad derecha.
- **Visual:** foto de tubos translúcidos con un degradado lineal superpuesto que va de teal sólido (`#43999F`, hasta el 23 %) a blanco al 25 % de opacidad (`linear-gradient(90deg, rgb(67,153,159) 23%, rgba(255,255,255,.25) 100%)`) **[V]**. Gracias a este degradado el texto blanco se lee sobre la imagen.
- **Animación:** ninguna detectada.

#### ADVP-SEC-004 · Botones de anclaje (índice interno)
- **Función:** saltar a cada familia de producto dentro de la misma página.
- **Contenido:** tres botones en mayúsculas: "AdvantaSil Silicone Tubing & Hose", "AdvantaFlex Biopharm TPE Tubing" y "High-Purity SS Overbraided PTFE Process Hoses".
- **Distribución:** fila flex con 8 px de separación; los botones tienen ancho automático según el texto **[V]**.
- **Visual:** fondo `#337F84`, borde de 2 px del mismo color, radio de 10 px, padding de 18 px, texto blanco de 16 px y peso 700 **[V]**.
- **Interacción:** al pasar el cursor, el texto y el borde pasan a negro y el fondo se mantiene teal (transición de 0.3 s). Al hacer clic, la página baja con desplazamiento suave hasta la sección (ADVP-ANI-002) **[V]**.

#### ADVP-SEC-005 a ADVP-SEC-008 · Bloques de familia de producto
Los cuatro bloques comparten el mismo patrón (ADVP-LAY-002):

| Orden | Elemento | Detalle |
|---|---|---|
| 1 | Logo de submarca | Imagen PNG/SVG de unos 300×52 px, alineada a la izquierda **[V]** |
| 2 | Párrafo | 16 px, una o dos líneas |
| 3 | H2 | 24 px, peso 600, `#1D1D1D` **[V]** |
| 4 | Cuadrícula de tarjetas | CSS Grid de 4 columnas con 20 px de separación **[V]** (ADVP-UI-004) |

| ID | Sección | Logo | H2 | Tarjetas |
|---|---|---|---|---|
| ADVP-SEC-005 | AdvantaSil | AdvantaSil | AdvantaSil® Platinum-Cured Silicone Tubing & Hose | 7 (dos filas: 4 + 3) |
| ADVP-SEC-006 | AdvantaBio / EcoFlex | AdvantaBio | EcoFlex® Biopharmaceutical TPE Tubing | 1 |
| ADVP-SEC-007 | AdvantaFlex | AdvantaFlex | AdvantaFlex® Biopharmaceutical TPE Tubing | 1 |
| ADVP-SEC-008 | Process Hoses | AdvantaPure | High-Purity Process Hoses | 1 |

Entre bloques aparece un separador horizontal (`<hr>`) gris `#929292` de 3 px de alto y ancho completo del contenedor (ADVP-VIS-004) **[V]**. Cuando hay una sola tarjeta, esta ocupa la primera columna y el resto de la fila queda vacío **[V]**.

#### ADVP-SEC-009 · Our Product Categories
- **Función:** navegación cruzada hacia otras categorías del catálogo.
- **Contenido:** H2 centrado en teal y 8 tarjetas: Tubing & Hose, Single-Use Solutions, PETG Bottles, Molded Products, Aseptic Transfer, Hose Management, Labeling y Clamps & Fittings.
- **Distribución:** cuadrícula de 4 columnas × 2 filas.
- **Visual:** tarjetas blancas sin imagen, con sombra y radio iguales a los de las tarjetas de producto. Contienen solo el título y "View Details →" (ADVP-UI-005) **[V/A]**.

#### ADVP-SEC-010 · Stay in the know!
- **Función:** captar suscripciones al newsletter.
- **Contenido:** H2 "Stay in the know!" en teal y párrafo de una línea. El formulario se inserta con un bloque de HubSpot (`wp-block-leadin-hubspot-form-block`).
- **Nota:** en este análisis el contenedor del formulario midió 0 px de alto porque los scripts de HubSpot no cargaron en el entorno de inspección. La apariencia del formulario no se pudo verificar **[NV]**.

#### Bloque oculto · Listado WooCommerce
En el HTML existe un listado de productos de WooCommerce ("Showing 1–16 of 30 results", selector de orden, 16 productos y paginación) con `display: none`. **No es visible** en ninguna resolución inspeccionada **[V]**, así que no se documenta como sección visual.

#### ADVP-SEC-011 · Footer: contacto
- **Función:** convertir visitas en contactos.
- **Contenido:** a la izquierda, H2 "Contact Us" y un formulario (First Name y Last Name en dos columnas; Email, Company Name y Message a ancho completo; botón "Submit"). A la derecha, H2 "Contact Details", sede central, botón "View Global Locations" y filas con icono (pin + dirección, teléfono + dos números, sobre + dos emails) **[V]**.
- **Distribución:** dos columnas de 595 px; padding de 50 px arriba y 75 px abajo **[V]**.
- **Visual:** foto de fondo (`footer-bg.jpg`) con `filter: blur(4px)` y una capa encima de color `#2B6F74` al 90 % de opacidad (ADVP-EFX-003). Títulos blancos de 40 px y peso 700 con `letter-spacing: -1px` **[V]**.
- **Interacciones:** foco de los campos (ADVP-INT-010) y hover de botones (ADVP-INT-008).

#### ADVP-SEC-012 · Footer: franja de marca
- **Contenido:** logo AdvantaPure, enlaces "Newsroom | Contact Us | NewAge Industries | NewAge Performance Products" separados por barras verticales y 4 sellos de certificación de 45×45 px **[V]**.
- **Distribución:** flex `space-between` en tres columnas con padding vertical de 64 px. En la parte superior hay una línea fina teal **[A]**.

#### ADVP-SEC-013 · Footer: franja legal
- **Contenido:** "Copyright © 2026 AdvantaPure | All Rights Reserved", enlaces Sitemap · Privacy Policy · Terms & Conditions · Trademarks, e iconos de YouTube y LinkedIn **[V]**.
- **Visual:** fondo `#337F84`, texto blanco de 14 px, padding vertical de 32 px **[V]**.

---

## 06. UX — Experiencia de usuario

**Recorrido.** Al entrar se ven la barra de contacto, el header y el hero, y aparece un banner de cookies abajo a la izquierda. Bajo el hero, tres botones de anclaje funcionan como índice. El usuario hace scroll vertical por cuatro bloques de producto y en cada uno decide si entra a la ficha ("View Details"). Al final encuentra el resto de categorías del catálogo, la suscripción al newsletter y el footer con un formulario de contacto siempre visible.

**Navegación.**
- Menú principal horizontal con desplegables que se abren al pasar el cursor (escritorio), incluidos sub-submenús laterales en "Our Company" (Meet the Team y Global Locations).
- Breadcrumb dentro del hero.
- Índice interno con anclas y desplazamiento suave.
- Header que se vuelve fijo al hacer scroll (`.is-sticky`, `position: fixed`) con fondo blanco y sombra suave. La barra teal superior no lo acompaña **[V]**.
- En tablet y móvil el menú se reemplaza por un icono de hamburguesa que abre un panel a pantalla completa con submenús en acordeón **[V]**.

**Jerarquía de contenidos.** Logo de submarca → H2 → tarjetas. El peso visual recae en las fotografías de las tarjetas, que comparten fondo teal y dan uniformidad.

**Organización de las acciones.**
- Primarias de contacto: teléfonos (arriba), formulario y "View Global Locations" (footer).
- Secundarias de exploración: "View Details" en cada tarjeta y botones de anclaje.
- Utilitarias: buscador, "Find a Distributor", newsletter.

**Scroll.** Scroll vertical nativo. `scroll-behavior: smooth` en `html` hace que los saltos por ancla se desplacen suavemente **[V]**. No hay parallax, pinning ni reveal.

**Retroalimentación visual.** Cambios de opacidad, color o fondo al pasar el cursor, una sombra sutil al enfocar los campos del formulario y el botón de búsqueda que se resalta en teal en móvil al activarse **[V]**.

**Transiciones entre páginas.** Navegación tradicional con recarga; no hay transiciones animadas **[V]**.

**Storytelling visual.** No hay una narrativa secuencial. La coherencia visual viene de la repetición del color teal en fotos, botones y fondos.

---

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual

- **Estética:** corporativa, industrial y limpia, con predominio de blanco y un único color de marca.
- **Lenguaje gráfico:** fotografía de producto aislada sobre teal, iconos de línea simples y logotipos de submarca con tipografía propia.
- **Formas:** rectángulos con radio de 10 px en botones y tarjetas, buscador en forma de píldora (radio de 40 px) y campos con radio de 5 px **[V]**.
- **Composición:** columna única de bloques apilados, alineados a la izquierda, dentro de un contenedor de 1400 px. Solo el hero y el footer ocupan todo el ancho.
- **Jerarquía visual:** H1 grande sobre el hero, logos de submarca como "titulares visuales" de cada bloque y H2 medianos.
- **Contraste:** texto casi negro (`#1D1D1D`) sobre blanco y texto blanco sobre teal.
- **Espacio negativo:** generoso entre bloques, con un ritmo regular marcado por los separadores.
- **Simetría:** composición asimétrica alineada a la izquierda. Solo el H2 de "Our Product Categories" va centrado.
- **Profundidad y superposición:** degradado sobre la imagen del hero, capa de color sobre la foto desenfocada del footer y sombras en tarjetas y desplegables.
- **Elementos decorativos:** separadores horizontales grises; no hay ilustraciones.
- **Tratamiento de imágenes:** fotografías recortadas en rectángulo (sin redondeo propio; el redondeo superior lo da la tarjeta), todas sobre fondo teal para dar uniformidad **[A]**.

### 7.2. Paleta de colores

| Color | Código HEX | Uso dentro de la interfaz | Precisión |
|---|---|---|---|
| Teal primario | `#337F84` | Barra superior, botones de anclaje, texto "View Details", franja legal del footer, iconos, H2 destacados (variable `--color-primary`) | Exacto |
| Azul marino secundario | `#244461` | Botones "Submit" y "View Global Locations", color de hover de enlaces e iconos (variable `--color-secondary`) | Exacto |
| Teal del degradado | `#43999F` | Inicio del degradado del hero | Exacto |
| Teal del overlay del footer | `#2B6F74` (opacidad 0.9) | Capa sobre la foto desenfocada del footer | Exacto |
| Teal del logo | `#00958E` | Logotipo AdvantaPure (imagen) | Aproximado |
| Texto principal | `#1D1D1D` | Cuerpo, menú, títulos H2 y H3 | Exacto |
| Blanco | `#FFFFFF` | Fondo general, tarjetas, campos, texto sobre teal | Exacto |
| Gris claro | `#F1F1F1` | Color del H1 del hero y fondo del menú móvil | Exacto |
| Gris de separador | `#929292` | Líneas `<hr>` entre bloques | Exacto |
| Gris de borde de campos | `#D2D2D2` | Borde de inputs y textarea del formulario | Exacto |
| Borde del buscador | `rgba(29,29,29,0.66)` | Borde de la píldora de búsqueda | Exacto |
| Fondo hover del menú | `rgba(36,68,97,0.12)` | Fondo de los ítems del menú y del footer al pasar el cursor | Exacto |
| Hover de botones del footer | `rgba(255,255,255,0.7)` | Fondo de "Submit" y "View Global Locations" al pasar el cursor, con texto negro | Exacto |
| Degradado del hero | `linear-gradient(90deg, #43999F 23%, rgba(255,255,255,.25) 100%)` | Superposición sobre la foto del hero | Exacto |
| Negro | `#000000` | Botón "Accept All" del banner de cookies; texto y borde de botones en hover | Aproximado (banner) / Exacto (hover) |

### 7.3. Tipografía

| Aspecto | Valor |
|---|---|
| Familia | **Montserrat** (Google Fonts, pesos 300–700), usada en títulos, cuerpo y botones. También se carga Roboto 400/700, pero no se detectó en los elementos inspeccionados **[V]** |
| H1 (hero) | 40 px / 50 px · peso 700 · `#F1F1F1` **[V]** |
| H2 de sección | 24 px / 30 px · peso 600 **[V]** |
| H2 del footer | 40 px / 50 px · peso 700 · `letter-spacing: -1px` **[V]** |
| H3 (título de tarjeta) | 18 px / 22.5 px · peso 500 **[V]** |
| Párrafo | 16 px / 24 px · peso 500 **[V]** |
| Párrafo del hero | 16 px / 19.2 px (interlineado compacto) **[V]** |
| Subtítulo de tarjeta | 14 px / 21 px · peso 500 **[V]** |
| Botones | 16 px · peso 700 · `text-transform: uppercase` **[V]** |
| Menú principal | 16 px · peso 500 **[V]** |
| Barra superior | 14–16 px · peso 500–600 **[V]** |
| Breadcrumb | 12 px · peso 500 **[V]** |
| Footer legal | 14 px / 21 px **[V]** |
| Alineación | Izquierda en casi todo; centrado en el H2 de "Our Product Categories" y en la franja de marca del footer en móvil |
| Espaciado entre caracteres | Normal, excepto los H2 del footer (-1 px) |
| Mayúsculas | Solo en botones y en "View Details"; el resto usa capitalización tipo título |

### 7.4. Layout y composición

- **Contenedor:** `max-width: 1400px`, padding lateral de 10 px dentro de un margen de 20 px, lo que da unos 30 px de margen visual a 1440 px **[V]**.
- **Columnas:**
  - Header: 3 zonas flex (logo / menú / buscador).
  - Tarjetas: CSS Grid de **4 columnas** (330 px cada una) con `gap: 20px` en escritorio **[V]**.
  - Footer de contacto: 2 columnas de 595 px **[V]**.
  - Franja de marca del footer: 3 columnas flex **[V]**.
- **Tarjeta de producto:** 330 × aprox. 439 px; imagen de 330×264 px (proporción 5:4) y padding interno de unos 25 px **[V]**.
- **Ancho completo:** hero (407 px de alto) y footer **[V]**.
- **Espaciados verticales:** separadores con unos 20 px de margen; espaciadores de 20–50 px entre bloques; 64 px de padding en la franja de marca del footer **[V]**.
- **Elementos fijos:**
  - Header principal fijo al hacer scroll (ADVP-NAV-003) **[V]**.
  - Botón flotante de preferencias de cookies abajo a la izquierda (198×46 px, `position: fixed`) **[V]**.
- **Superposiciones:** texto sobre la imagen del hero; contenido del footer sobre foto + capa de color.
- **Distribución:** asimétrica, alineada a la izquierda.

### 7.5. Tratamientos y efectos visuales

| Efecto | Ubicación | Descripción |
|---|---|---|
| Sombras | Tarjetas | `0 4px 8px rgba(0,0,0,.25)` **[V]** |
| Sombras | Desplegables del menú | `0 3px 3px rgba(0,0,0,.5)` **[V]** |
| Sombras | Header fijo | `0 2px 10px rgba(0,0,0,.1)` **[V]** |
| Sombras | Foco de campos | `0 2px 5px rgba(0,0,0,.1)` **[V]** |
| Bordes redondeados | Botones y tarjetas | 10 px **[V]** |
| Bordes redondeados | Buscador | 40 px (píldora) **[V]** |
| Bordes redondeados | Campos del formulario | 5 px **[V]** |
| Bordes redondeados | Botón de cookies | 8 px **[V]** |
| Degradado | Hero | Lineal horizontal de teal opaco a blanco translúcido sobre la foto **[V]** |
| Desenfoque | Fondo del footer de contacto | `filter: blur(4px)` sobre la foto **[V]** |
| Transparencia | Overlay del footer | `#2B6F74` con `opacity: 0.9` **[V]** |
| Transparencia | Hover de enlaces | Opacidad 0.6–0.7 **[V]** |

No se detectaron texturas, grain, máscaras, glassmorphism, efectos de iluminación, perspectiva ni elementos 3D **[V]**.

---

## 08. Componentes UI

#### ADVP-UI-001 · Barra de contacto superior
Ubicada arriba de todo. Fondo teal con iconos de teléfono y pin, enlaces blancos y separadores verticales. Al pasar el cursor los enlaces bajan a opacidad 0.7. En móvil se apila centrada en tres líneas.

#### ADVP-UI-002 · Menú principal con desplegables
- **Ubicación y aspecto:** header, a la derecha. Ítems con texto y chevron teal.
- **Desplegable:** panel blanco de unos 388 px de ancho que aparece justo debajo del ítem. Las filas están separadas por líneas finas y el panel tiene una sombra dura.
- **Hover de ítem:** opacidad 0.6, fondo `rgba(36,68,97,.12)` y desplazamiento de 1 px hacia arriba.
- **Hover de subítem:** desplazamiento de 2 px a la derecha (`transform 0.15s`) y fondo gris claro.
- **Submenús anidados:** se abren lateralmente con un chevron ">" a la derecha. En "Our Company" a 1440 px, el sub-submenú se abre en x = 1435 px, es decir, sale del borde derecho de la ventana **[V]**.
- **Apertura:** el panel aparece sin animación (`display: none` → `block`) **[V]**.

#### ADVP-UI-003 · Buscador
- **Escritorio:** campo píldora de 302×40 px con borde gris al 66 % y una lupa a la derecha.
- **Tablet y móvil:** icono de lupa en el header. Al tocarlo, el icono se resalta con fondo teal y el campo de búsqueda aparece a ancho completo bajo el header **[V]**.

#### ADVP-UI-004 · Tarjeta de producto
- **Estructura:** imagen de 5:4 arriba; debajo, H3 (nombre), subtítulo de 14 px (especificación) y enlace "VIEW DETAILS →" en teal y mayúsculas.
- **Aspecto:** fondo blanco, radio de 10 px y sombra suave.
- **Hover:** la tarjeta no cambia (sin elevación ni zoom) **[V]**. Al pasar sobre "View Details" o sobre la imagen enlazada, el color cambia a azul marino `#244461` **[V]**.

#### ADVP-UI-005 · Tarjeta de categoría (solo texto)
Igual que ADVP-UI-004 pero sin imagen: título + "View Details →". Están en ADVP-SEC-009.

#### ADVP-UI-006 · Botón de anclaje (botón primario relleno)
Teal relleno, borde de 2 px, radio de 10 px, mayúsculas en negrita. En hover el texto y el borde pasan a negro.

#### ADVP-UI-007 · Botón secundario oscuro
"Submit" y "View Global Locations": fondo `#244461`, texto blanco en mayúsculas, radio de 10 px y padding de 18 px (54 px laterales en Submit). En hover pasa a fondo blanco al 70 % con texto negro (transición de 0.3 s) **[V]**.

#### ADVP-UI-008 · Enlace "View Details" con flecha
Texto teal de 16 px en negrita y mayúsculas, seguido de un icono de flecha →. En hover el color pasa a `#244461`.

#### ADVP-UI-009 · Logo de submarca como encabezado
Imagen de unos 300×52 px que encabeza cada bloque de familia y funciona como titular visual.

#### ADVP-UI-010 · Formulario de contacto (Gravity Forms)
- **Campos:** etiquetas blancas sobre fondo oscuro; inputs blancos de 38 px de alto con borde `#D2D2D2` y radio de 5 px; textarea de 96 px redimensionable; nota "*" indicates required fields.
- **Foco:** aparece una sombra suave.
- **Botón:** ADVP-UI-007.
- No se envió el formulario, así que la validación quedó sin verificar **[NV]**.

#### ADVP-UI-011 · Fila de dato de contacto con icono
Icono blanco (pin, teléfono o sobre) alineado a la izquierda y texto con 57 px de sangría. Puede llevar una o dos líneas de datos.

#### ADVP-UI-012 · Sellos de certificación
Cuatro imágenes de 45×45 px alineadas en fila; tres de ellas son enlaces.

#### ADVP-UI-013 · Iconos sociales
YouTube y LinkedIn de unos 33 px en blanco. En hover bajan su opacidad a 0.6.

#### ADVP-UI-014 · Banner de consentimiento de cookies (WebToffee)
- **Banner:** caja blanca flotante abajo a la izquierda (440×278 px en escritorio) con título, texto y tres botones: "Customize" (contorno, ancho completo), "Reject All" (contorno) y "Accept All" (relleno negro).
- **Tras elegir:** queda un botón flotante con icono de galleta (y la etiqueta "Consent Preferences" en móvil) para reabrir las preferencias **[V]**.

#### ADVP-UI-015 · Menú móvil off-canvas
- **Activación:** icono de hamburguesa de 35×35 px.
- **Panel:** fondo `#F1F1F1` a pantalla completa, con botón de cierre X arriba a la derecha.
- **Ítems:** fuente grande en negrita, separados por líneas negras y con chevron teal.
- **Submenús:** al tocar el chevron se despliega el submenú debajo en forma de **acordeón**; el chevron gira hacia arriba y el botón muestra un contorno redondeado **[V]**.

#### ADVP-UI-016 · Separador horizontal
`<hr>` gris `#929292` de 3 px que divide los bloques de producto.

#### ADVP-UI-017 · Breadcrumb
Texto blanco de 12 px sobre el hero, con separador "›".

---

## 09. Animaciones y Motion Design

La página tiene **muy poco movimiento**: solo transiciones de estado (hover y foco), el desplazamiento suave por anclas y el panel del menú móvil. No hay animaciones de entrada, scroll reveal, parallax, marquee, preloader ni cursor personalizado **[V]**. No se encontró ningún elemento con `animation-name` activo al cargar.

| ID | Animación | Ubicación | Activación | Descripción del movimiento |
|---|---|---|---|---|
| ADVP-ANI-001 | Transición de opacidad (fade on hover) | Barra superior, menú, iconos sociales y enlaces del footer | Hover | El enlace pasa a opacidad 0.6–0.7 en 0.2–0.3 s |
| ADVP-ANI-002 | Smooth scroll por ancla | Botones de anclaje → bloques de producto | Clic | La página se desplaza suavemente hasta la sección destino (`scroll-behavior: smooth`); verificado con la posición progresiva de scroll |
| ADVP-ANI-003 | Micro-desplazamiento (nudge) | Ítems del menú principal y enlaces del footer | Hover | El enlace sube 1 px (`translateY(-1px)`) y aparece un fondo translúcido azul marino |
| ADVP-ANI-004 | Micro-desplazamiento lateral | Subítems de los desplegables | Hover | El enlace se mueve 2 px a la derecha (`transform 0.15s`) y aparece un fondo gris |
| ADVP-ANI-005 | Transición de color de botón | Botones de anclaje, Submit, View Global Locations y View Details | Hover | Cambio de color de fondo, texto y borde en 0.3 s `ease-in-out` |
| ADVP-ANI-006 | Off-canvas slide | Menú móvil | Toque en la hamburguesa | El panel tiene `transition: transform 0.3s ease-in-out` desde `translateX(-220px)`. La dirección del deslizamiento se deduce del CSS; no se grabó cuadro a cuadro **[V/A]** |
| ADVP-ANI-007 | Acordeón de submenú móvil | Menú móvil | Toque en el chevron | El submenú se despliega debajo del ítem y el chevron se invierte |
| ADVP-ANI-008 | Aparición diferida de imagen | Imágenes de bloque | Carga diferida (lazy load) | El CSS de WordPress define la keyframe `show-content-image` (visibilidad oculta → visible en 0.4 s) para imágenes con clase `.show`. No se observó visualmente **[NV]** |

---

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

**Resoluciones inspeccionadas:** escritorio 1440×900, tablet 834×1112 (táctil) y móvil iPhone 13 (390×844).

| Elemento | Escritorio (1440) | Tablet (834) | Móvil (390) |
|---|---|---|---|
| Barra superior | Una línea: teléfonos a la izquierda, enlaces a la derecha (77 px) | Una línea compacta (47 px) | Apilada y centrada en 3 líneas (119 px) |
| Navegación | Menú horizontal con desplegables al pasar el cursor | Icono de hamburguesa + lupa | Hamburguesa + lupa |
| Menú | Paneles desplegables y submenús laterales | Panel a pantalla completa con acordeón | Panel a pantalla completa con acordeón |
| Buscador | Campo píldora visible | Oculto; se abre con la lupa | Oculto; se abre con la lupa |
| Logo | 239×52 px | 200×44 px | 130×28 px |
| Header fijo al hacer scroll | Sí | Sí | Sí |
| H1 del hero | 40 px / 50 px | 30 px / 33 px | 30 px / 33 px (dos líneas) |
| Hero | 407 px de alto; texto en la mitad izquierda | 407 px; texto a 645 px de ancho | 407 px; el texto ocupa todo el ancho sobre la imagen |
| Botones de anclaje | Fila de 3 | 2 + 1 (salto de línea) | Apilados a ancho completo (350 px), texto en dos líneas |
| Tarjetas de producto | 4 columnas (330 px) | 2 columnas (387 px) | 1 columna (350 px) |
| H2 de sección | 24 px / 30 px | 24 px / 26.4 px | 24 px / 26.4 px (varias líneas) |
| Footer de contacto | 2 columnas | 1 columna (apilado) | 1 columna (apilado); campos Nombre y Apellido apilados |
| Franja de marca del footer | 3 columnas en fila | Columna centrada | Columna centrada; enlaces en varias líneas |
| Franja legal | En fila | Apilada y centrada | Apilada y centrada |
| Banner de cookies | Caja abajo a la izquierda | Caja abajo a la izquierda | Caja a ancho casi completo |
| Animaciones | Hover activos | Sin hover; acordeón táctil | Sin hover; acordeón táctil |

Puntos de corte declarados en el CSS del tema (entre otros): 600 px, 900 px, 1200 px y 1440 px **[V]**. La página respeta `prefers-reduced-motion` en el CSS de bloques de WordPress **[V]**.

---

## 12. Recursos gráficos y multimedia

| Recurso | Estilo y apariencia | Ubicación | Proporción y tratamiento |
|---|---|---|---|
| Fotografía del hero (`APHP_14X24.jpg`) | Primer plano de tubos de silicona translúcidos sobre teal | Hero | Fondo `cover` a ancho completo, con degradado encima |
| Fotografías de producto | Tubo o manguera aislados sobre un fondo teal plano o degradado; luz suave y estilo de estudio | Tarjetas | 5:4 (330×264 px), recorte rectangular |
| Logotipos de submarca | Wordmarks con icono circular y dos tonos (teal + gris) | Encabezado de cada bloque | Unos 300×52 px, PNG y SVG |
| Logo AdvantaPure | Wordmark serif teal con detalle de puntos | Header, bloque Process Hoses, footer | SVG |
| Iconografía | Iconos de línea o sólidos monocromos (teléfono, pin, sobre, lupa, chevrons, flecha →) | Barra superior, menú, tarjetas, footer | Pequeños (unos 16–24 px); color heredado (blanco o teal) |
| Foto de fondo del footer (`footer-bg.jpg`) | Escena desenfocada | Footer de contacto | Desenfoque de 4 px + overlay teal al 90 % |
| Sellos de certificación | B Corp, ESOP, SBA, EcoVadis | Franja de marca del footer | 45×45 px cada uno |
| SVG | Logos, sellos B Corp/ESOP/SBA e iconos | Varios | — |
| Video, audio, 3D, ilustraciones, texturas | No existen | — | — |

Las imágenes se cargan de forma diferida (lazy load) con *lazysizes* y el lazyload de *WP Rocket* **[V]**.

---

## 13. Tecnologías relacionadas con el UX/UI

| Tecnología | Función visual o interactiva | Estado de verificación |
|---|---|---|
| WordPress + editor de bloques (Gutenberg) | Construye el layout: bloques `wp-block-cover`, `wp-block-group`, `wp-block-buttons` y `wp-block-separator` | Verificado (clases en el DOM) |
| Tema `ip_master` (tema a medida) | Header, menú, off-canvas, header fijo y footer | Verificado (ruta de scripts y CSS) |
| CSS Grid | Cuadrícula de tarjetas (`display: grid`, `gap: 20px`) | Verificado |
| Flexbox | Header, botones, footer y filas de contacto | Verificado |
| CSS Transitions | Hover, opacidad, `transform` y slide del off-canvas | Verificado |
| CSS `scroll-behavior: smooth` | Desplazamiento suave por anclas | Verificado |
| CSS `filter: blur()` | Desenfoque del fondo del footer | Verificado |
| Google Fonts (Montserrat, Roboto) | Tipografía | Verificado |
| Font Awesome (clases `fa fa-search`) | Icono de búsqueda | Verificado por clase; la carga de la fuente de iconos no se comprobó por separado |
| Gravity Forms | Formulario de contacto del footer | Verificado |
| HubSpot Forms (bloque Leadin) | Formulario del newsletter | Presente en el HTML; renderizado no verificado |
| WebToffee Cookie Consent | Banner y botón de preferencias de cookies | Verificado |
| lazysizes / WP Rocket LazyLoad | Carga diferida de imágenes y fondos | Verificado (scripts y clases `lazyload`) |
| jQuery | Base de los scripts del tema | Verificado (script cargado) |
| Slick Carousel 1.8.1 | Script cargado, pero **sin carrusel en esta página** (0 elementos `.slick-initialized`) | Verificado: cargado y no usado aquí |
| WooCommerce | Listado de productos presente pero oculto (`display: none`) | Verificado |

No se detectaron GSAP, ScrollTrigger, Lenis, Three.js, WebGL, Canvas, Lottie, Swiper, Barba.js, Framer Motion ni Tailwind **[V]**.

---

## 14. Propiedades visuales principales — Design tokens

| Propiedad | Valor identificado | Uso |
|---|---|---|
| `--color-primary` | `#337F84` | Color de marca y acciones |
| `--color-secondary` | `#244461` | Botones oscuros y hover |
| Color de texto | `#1D1D1D` | Cuerpo y títulos |
| Color de separador | `#929292` | `<hr>` |
| Borde de campo | `1px solid #D2D2D2` | Inputs |
| Borde de buscador | `1px solid rgba(29,29,29,.66)` | Píldora de búsqueda |
| Borde de botón | `2px solid #337F84` | Botones de anclaje |
| `--heading-font` / `--body-font` | `"Montserrat", sans-serif` | Toda la interfaz |
| Tamaño base | 16 px / 24 px, peso 500 | Párrafos |
| Tamaños de títulos | 40 / 24 / 18 px | H1 y H2 del footer / H2 / H3 |
| Tamaños pequeños | 14 px y 12 px | Subtítulos y legal / breadcrumb |
| Radio de botones y tarjetas | 10 px | Botones y tarjetas |
| Radio de campos | 5 px | Inputs y textarea |
| Radio del buscador | 40 px | Píldora de búsqueda |
| Sombra de tarjeta | `0 4px 8px rgba(0,0,0,.25)` | Tarjetas |
| Sombra de desplegable | `0 3px 3px rgba(0,0,0,.5)` | Submenús |
| Sombra del header fijo | `0 2px 10px rgba(0,0,0,.1)` | Header con `.is-sticky` |
| Padding de botón | 18 px | Botones de anclaje y CTA |
| Gap de la cuadrícula | 20 px | Tarjetas |
| Gap de los botones | 8 px | Fila de anclas |
| Ancho del contenedor | `max-width: 1400px` | Contenido general |
| Opacidad en hover | 0.6 – 0.7 | Enlaces |
| Opacidad del overlay del footer | 0.9 | Capa teal |
| Duración de las transiciones | 0.15 s – 0.3 s `ease-in-out` | Hover y off-canvas |

---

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

Todas las capturas son reales y están en `./evidencias/`.

### Escritorio (1440×900)

| Captura | IDs relacionados |
|---|---|
| ![Primera vista con banner de cookies](evidencias/00_escritorio_inicial_con_cookies.png) | ADVP-SEC-001, SEC-002, SEC-003, UI-014 |
| ![Página completa](evidencias/D00_escritorio_pagina_completa.png) | Vista general. El área del footer aparece vacía en la captura de página completa porque su fondo se carga de forma diferida; ver capturas D10–D12 |
| ![Hero](evidencias/D01_escritorio_hero.png) | ADVP-SEC-003, EFX-001 |
| ![Header](evidencias/D02_header.png) | ADVP-SEC-002, UI-003 |
| ![Hero aislado](evidencias/D03_hero_cover.png) | ADVP-SEC-003 |
| ![Botones de anclaje](evidencias/D04_botones_ancla.png) | ADVP-SEC-004, UI-006 |
| ![Bloque AdvantaSil](evidencias/D05_seccion_grupo_1.png) | ADVP-SEC-005, UI-004, LAY-003 |
| ![Bloque AdvantaBio](evidencias/D05_seccion_grupo_2.png) | ADVP-SEC-006 |
| ![Bloque AdvantaFlex](evidencias/D05_seccion_grupo_3.png) | ADVP-SEC-007 |
| ![Bloque Process Hoses](evidencias/D05_seccion_grupo_4.png) | ADVP-SEC-008 |
| ![Categorías](evidencias/D05_seccion_grupo_5.png) | ADVP-SEC-009, UI-005 |
| ![Footer de contacto](evidencias/D10_footer_contacto_formulario.png) | ADVP-SEC-011, UI-010, UI-011, EFX-003 |
| ![Franja de marca](evidencias/D11_footer_main.png) | ADVP-SEC-012, UI-012 |
| ![Franja legal](evidencias/D12_footer_bottom.png) | ADVP-SEC-013, UI-013 |
| ![Banner de cookies](evidencias/D15_banner_cookies.png) | ADVP-UI-014 |
| ![Botón de ancla normal](evidencias/D20_boton_ancla_normal.png) · ![Botón de ancla en hover](evidencias/D20_boton_ancla_hover.png) | ADVP-INT-007 |
| ![Tarjeta normal](evidencias/D21_tarjeta_producto_normal.png) · ![Tarjeta en hover](evidencias/D21_tarjeta_producto_hover.png) | ADVP-INT-016 |
| ![Desplegable Products](evidencias/D22_menu_desplegable_products.png) | ADVP-UI-002, INT-001 |
| ![Hover en subítem](evidencias/D23_submenu_hover.png) | ADVP-ANI-004 |
| ![Desplegable Our Company](evidencias/D24_menu_our_company.png) | ADVP-UI-002 |
| ![Submenú anidado](evidencias/D25_submenu_anidado.png) | ADVP-INT-002 |
| ![Resultado del clic en ancla](evidencias/D26_resultado_clic_ancla.png) | ADVP-INT-003, ANI-002 |
| ![Foco en formulario](evidencias/D27_formulario_focus.png) | ADVP-INT-010 |
| ![Header fijo al bajar](evidencias/D_07_scroll_abajo.png) · ![Header fijo al subir](evidencias/D_08_scroll_arriba.png) | ADVP-NAV-003, INT-014, EFX-004 |

### Tablet (834×1112)

| Captura | IDs relacionados |
|---|---|
| ![Tablet hero](evidencias/T_02_hero.png) | ADVP-RES-002 |
| ![Tablet página completa](evidencias/T_00_pagina_completa.png) | ADVP-RES-001 |
| ![Tablet menú abierto](evidencias/T_03_menu_abierto.png) · ![Tablet submenú](evidencias/T_04_submenu_movil.png) | ADVP-UI-015, NAV-005 |
| ![Tablet con cookies](evidencias/T_01_inicial_con_cookies.png) | ADVP-UI-014 |

### Móvil (iPhone 13, 390×844)

| Captura | IDs relacionados |
|---|---|
| ![Móvil con cookies](evidencias/M_01_inicial_con_cookies.png) | ADVP-UI-014, RES-003 |
| ![Móvil hero](evidencias/M_02_hero.png) | ADVP-RES-003, RES-006 |
| ![Móvil página completa](evidencias/M_00_pagina_completa.png) | ADVP-RES-001, RES-004 |
| ![Móvil menú abierto](evidencias/M_03_menu_abierto.png) | ADVP-UI-015 |
| ![Móvil acordeón](evidencias/M_04_submenu_movil.png) | ADVP-ANI-007, INT-013 |
| ![Móvil búsqueda](evidencias/M_05_busqueda_movil.png) | ADVP-INT-011 |
| ![Móvil footer](evidencias/M_06_footer_movil.png) | ADVP-RES-005 |
| ![Móvil header fijo al bajar](evidencias/M_07_scroll_abajo.png) · ![Móvil header fijo al subir](evidencias/M_08_scroll_arriba.png) | ADVP-NAV-003 |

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
