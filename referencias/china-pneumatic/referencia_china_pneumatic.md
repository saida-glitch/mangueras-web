# Referencia UX/UI — China Pneumatic (XCPC) · Página de inicio en español

> Prefijo de identificadores: **CHP**
> Convención de verificación: **[V]** = verificado en el navegador, en el HTML/CSS de la página o con CSS calculado (`getComputedStyle`) · **[A]** = aproximación visual a partir de capturas · **[NV]** = no verificable en este análisis.

---

## 01. Información general

| Campo | Valor |
|---|---|
| Nombre de la página | XCPC Pneumatic (Ningbo Xinchao Automatization Component Co., Ltd.) — página de inicio en español |
| URL de referencia | https://www.china-pneumatic.com/es/ |
| Tipo de página web | Página de inicio (*home*) de un sitio corporativo B2B de un fabricante de componentes neumáticos. Maquetación propia en HTML + CSS con jQuery, Swiper, WOW.js y Animate.css **[V]**. |
| Fecha de análisis | 24 de noviembre de 2026 |

---

## 02. Contenido

La página presenta a la empresa XCPC y su catálogo de componentes neumáticos (cilindros, válvulas, unidades de tratamiento de aire, racores y tubos). Mide 5.145 px de alto en escritorio a 1440 px **[V]** y se organiza como una sucesión de bloques horizontales apilados, de ancho completo o centrados.

Distribución del contenido, de arriba abajo:

1. Header fijo transparente sobre el hero, con logo, menú con megamenús, selector de idioma y buscador.
2. Hero en carrusel (2 diapositivas) con imagen de fondo a ancho completo, título, subtítulo y botón.
3. "Siga nuestros productos": cuadrícula de 16 tarjetas de producto con video al pasar el cursor.
4. Un bloque vacío de 110 px (carrusel sin diapositivas) **[V]**.
5. "El producto es ampliamente utilizado en varios campos": carrusel de 6 tarjetas de sectores de aplicación.
6. Bloque de tres tarjetas: "descargar", "equipo" y "Servicios y apoyo".
7. "VIDEO DE LA EMPRESA": banda con imagen fija de fondo, botón de reproducción y modal de video.
8. "Las últimas noticias": 4 tarjetas de noticias y exposiciones.
9. Franja azul de contacto "Escríbenos" con botón "Contactar ahora".
10. Footer con 4 columnas (Productos, Acerca de XCPC, Aplicación, Encontrarnos), códigos QR, logo, copyright y redes sociales.
11. Elementos flotantes: columna lateral derecha con WeChat, WhatsApp, e‑mail y "TOP".

**Tipos de contenido y recursos:** textos cortos comerciales (parte de las descripciones de aplicaciones está en inglés dentro de la versión en español **[V]**), fotografías de producto recortadas sobre fondo blanco, videos MP4 cortos de producto, fotografías industriales y de equipo humano, una ilustración/render 3D en el hero (robot con un cilindro), un video corporativo de 3:00 min **[V]**, códigos QR, banderas de idioma e iconos de fuente tipográfica (*iconfont*).

---

## 03. Enfoque

**Enfoque principal: comercial (catálogo de producto B2B).** Secundarios: informativo y corporativo.

Cómo se manifiesta en el diseño:

- **Comercial:** la mayor parte de la altura la ocupa la cuadrícula de productos y el carrusel de aplicaciones; casi cada bloque termina en un botón "Tome más / Tomar más". Los canales de contacto (WeChat, WhatsApp, correo) están siempre visibles en una columna flotante y en una franja azul antes del footer.
- **Informativo:** megamenús con imágenes de cada familia de productos, sección de sectores de aplicación, catálogo descargable y noticias.
- **Corporativo:** sección de video de empresa, equipo, servicios y noticias de exposiciones.
- **Estética:** tecnológica en el hero (render azul con robot y partículas), y luego limpia y modular (fondos blancos y grises claros, tarjetas rectangulares y un único color de acento azul). El movimiento se limita a fundidos al entrar en pantalla, carruseles automáticos y cambios de color en hover.

---

## 04. Público objetivo

*(Inferencia basada en contenido, lenguaje y estructura.)*

Compradores, distribuidores e ingenieros de mantenimiento o automatización industrial que buscan componentes neumáticos estándar. Lo sugieren las referencias de serie (DNC, ADVU, 4V/3V, F.R.L), las normas citadas en el menú (ISO15552, ISO6431), los sectores de aplicación (automóvil, farmacéutica, electrónica, alimentos, hidrógeno, semiconductores), el catálogo y la base de datos CAD 2D/3D, y la oferta de 16 idiomas. Los canales WeChat y WhatsApp sugieren un público internacional que contacta directamente con ventas.

---

## 05. Estructura de la página

### Árbol jerárquico

```
Página de inicio XCPC (/es/)
├── Header fijo (CHP-SEC-001)
│   ├── Logo (blanco / color según estado)
│   ├── Menú principal + megamenús (CHP-NAV-001 / CHP-UI-001)
│   ├── Selector de idioma (CHP-UI-002)
│   └── Botón de búsqueda + panel (CHP-UI-003)
├── Hero en carrusel (CHP-SEC-002)
├── Siga nuestros productos: cuadrícula 4×4 (CHP-SEC-003)
├── Bloque vacío de carrusel sin diapositivas (CHP-SEC-004)
├── Sectores de aplicación: carrusel (CHP-SEC-005)
├── Descargar · Equipo · Servicios y apoyo (CHP-SEC-006)
├── Video de la empresa + modal (CHP-SEC-007)
├── Las últimas noticias (CHP-SEC-008)
├── Franja de contacto "Escríbenos" (CHP-SEC-009)
├── Footer (CHP-SEC-010)
│   ├── 4 columnas de enlaces y contacto + QR
│   └── Logo gris, copyright y redes sociales
└── Elementos flotantes
    └── Columna lateral de contacto + TOP (CHP-UI-008)
```

### CHP-SEC-001 · Header

- **Función:** navegación global, cambio de idioma y búsqueda.
- **Contenido:** logo "XC XCPC®", enlaces Inicio, Sobre XCPC, Productos, Aplicación, Descargar, Contacto (los cuatro centrales con chevron), selector "Spanish" con bandera y botón circular azul con lupa.
- **Distribución:** una fila de 110 px de alto **[V]** a todo el ancho. Logo a la izquierda (≈239×50 px) **[V]**; menú, idioma y búsqueda alineados a la derecha.
- **Características visuales:** sobre el hero el fondo es transparente, el logo y los enlaces son blancos y el selector de idioma es una píldora blanca (170×35 px, radio 80 px) **[V]**. No tiene sombra **[V]**.
- **Interacciones:** `position: fixed` **[V]**. Al bajar más de 100 px, recibe la clase `active` y pasa a fondo blanco con logo azul y enlaces gris oscuro `#353535` **[V]**, con `transition: 0.5s` **[V]** (CHP-ANI-002). Pasar el cursor sobre cualquier entrada del menú también pone el header en blanco (clase `activeed`) **[V]**. Ver capturas D02 y D03.

### CHP-SEC-002 · Hero en carrusel

- **Función:** presentación de marca con lema.
- **Contenido:** 2 diapositivas **[V]**, ambas con el mismo texto: H2 "La innovación crea el futuro", párrafo "Es el lema de XCPC para siempre, sin innovación, sin mercado." y botón "Tome más". Imagen de fondo: render de un robot azul y blanco que sostiene un cilindro neumático sobre un fondo de partículas y ondas de luz azul **[A]**.
- **Distribución:** ancho completo, 680 px de alto en escritorio (imagen 1920×907 escalada) **[V]**. Texto alineado a la izquierda en el tercio izquierdo, centrado en vertical **[A]**. Flechas de navegación cuadradas de 50×50 px en los extremos, centradas en vertical **[V]**.
- **Características visuales:** texto blanco directamente sobre la imagen, sin capa de oscurecimiento; título de 48 px en Montserrat Bold e interlineado 1 **[V]**; botón en píldora blanca con texto azul **[V]**. Las flechas tienen fondo blanco al 31 % (`#ffffff50`) e icono blanco **[V]**. La flecha derecha queda tapada por la columna flotante de contacto **[V]** (captura D01).
- **Interacciones:** avance automático cada 4 s, en bucle **[V]**; desplazamiento horizontal tipo *slide* (CHP-ANI-003); el texto entra con `fadeInLeft` (CHP-ANI-001). Clic en las flechas: cambia de diapositiva **[V]**. Gesto de arrastre: habilitado por Swiper (`swiper-pointer-events`) **[V]**. El botón "Tome más" no cambia en hover (blanco a blanco) **[V]**. Ver D01, D05, D06, D07.

### CHP-SEC-003 · Siga nuestros productos

- **Función:** escaparate de productos destacados.
- **Contenido:** encabezado centrado (H2 azul "Siga nuestros productos" + subtítulo) y 16 tarjetas de producto **[V]**.
- **Distribución:** encabezado sobre fondo blanco (137 px); la cuadrícula va sobre un fondo gris `#F6F5F5` en un contenedor de 1040 px, con `display: flex; flex-wrap: wrap` y 4 columnas de 249 px de ancho, separadas por 2‑4 px **[V]**. Altura total del bloque: 1.312 px **[V]**.
- **Componentes:** tarjeta de producto con video (CHP-UI-004).
- **Características visuales:** las tarjetas casi se tocan; la separación mínima deja ver líneas grises de fondo entre ellas, por lo que la cuadrícula parece una sola placa dividida en celdas **[A]**. Cada tarjeta lleva en la esquina inferior derecha un triángulo azul con un icono de reproducción (imagen de 48×48 px) **[V]**.
- **Interacciones:** hover en la imagen: se reemplaza por un video MP4 que se reproduce en bucle y sin sonido; al salir, el video se pausa y vuelve la foto **[V]** (CHP-INT-007). Entrada con `fadeInUp` (CHP-ANI-001). Ver D30, D31, D32.

### CHP-SEC-004 · Bloque vacío

- **Función:** contenedor de un carrusel (`.index-three`) que no contiene diapositivas **[V]**.
- **Visual:** se ve como un espacio en blanco de 110 px entre productos y aplicaciones **[V]**. Se documenta porque forma parte de la estructura visible.

### CHP-SEC-005 · Sectores de aplicación

- **Función:** mostrar en qué industrias se usan los productos.
- **Contenido:** título H2 centrado "El producto es ampliamente utilizado en varios campos" y 6 tarjetas: automóvil, farmacéutica, electrónica, proceso alimentario, hidrógeno y semiconductores **[V]**.
- **Distribución:** título en franja blanca; carrusel en una banda gris `#F4F4F4` con 60 px de relleno vertical **[V]**. En escritorio se ven 4 tarjetas de ≈317 px con 20 px de separación **[V]**. Flechas blancas cuadradas de 50×50 px en los bordes izquierdo y derecho **[V]**.
- **Componentes:** tarjeta de aplicación (CHP-UI-005), botón píldora azul (CHP-UI-006).
- **Características visuales:** fotos con estética de render industrial en tonos grises y azul (848×494 en origen, mostradas a 317×185) **[V]**; bloque de texto blanco debajo con título, descripción cortada a 2 líneas con puntos suspensivos y botón **[V]**.
- **Interacciones:** autoavance cada 4 s en bucle **[V]**; flechas con hover azul `#0081CC` e icono blanco **[V]**; arrastre/deslizamiento **[V]**; hover en la tarjeta: zoom de la foto al 110 % **[V]** (CHP-ANI-005). Ver D33‑D36.

### CHP-SEC-006 · Descargar · Equipo · Servicios y apoyo

- **Función:** accesos a catálogo, equipo comercial y red de ventas.
- **Contenido:** a la izquierda, dos tarjetas horizontales (imagen + título + texto + botón): "descargar" (catálogo impreso) y "equipo" (foto de una reunión). A la derecha, una tarjeta vertical "Servicios y apoyo" con foto de técnicos y texto.
- **Distribución:** dos columnas iguales de ≈659 px separadas 35 px **[V]**; en la columna izquierda cada tarjeta se divide 50/50 entre imagen y texto **[V]**. Relleno vertical de la sección: 65 px **[V]**.
- **Características visuales:** fondos gris `#F4F4F4`, sombra suave `0 0 4px rgba(53,53,53,.31)` alrededor de cada columna **[V]**, fotos en blanco y negro con acentos azules (uniformes de la empresa) **[A]**. Títulos en minúscula inicial ("descargar", "equipo") tal como aparecen **[V]**.
- **Interacciones:** botones "Tomar más" con inversión de color en hover (CHP-INT-008). La sección entra con `fadeInUp` **[V]**. Ver D37.

### CHP-SEC-007 · Video de la empresa

- **Función:** acceso al video corporativo.
- **Contenido:** H2 "VIDEO DE LA EMPRESA" (36 px, peso ligero), subtítulo, icono circular de reproducción (61×61 px) y botón blanco "Tome más" **[V]**.
- **Distribución:** banda de ancho completo de 560 px de alto con contenido centrado **[V]**.
- **Características visuales:** imagen de fondo con piezas de aluminio y una mano que mide una pieza, con una veladura azul degradada desde la izquierda incorporada en la propia imagen **[A]**. `background-attachment: fixed` **[V]**: la imagen queda quieta mientras el contenido se desplaza (CHP-ANI-006).
- **Interacciones:** clic en el icono de reproducción: se abre un modal de pantalla completa con fondo negro al 56 % (`#00000090`) y un reproductor HTML5 nativo de 1040×585 px con controles **[V]** (CHP-UI-007). Se cierra con la "X" blanca de la esquina o con un clic fuera **[V]**. Ver D38 y D39.

### CHP-SEC-008 · Las últimas noticias

- **Función:** mostrar actividad reciente (eventos internos y ferias).
- **Contenido:** título H2 "Las últimas noticias" y 4 tarjetas con foto, categoría ("Noticias" / "Exposición exposición"), extracto y botón **[V]**.
- **Distribución:** banda gris `#F4F4F4` con 40 px de relleno; 4 columnas de ≈323 px con 20 px de separación **[V]**.
- **Componentes:** reutiliza la tarjeta de aplicación (CHP-UI-005) **[V]**.
- **Interacciones:** zoom de imagen en hover y botón con inversión de color **[V]**. Las fotos abren el enlace en una pestaña nueva (`target="_blank"`) **[V]**. Ver D40 y D41.

### CHP-SEC-009 · Franja de contacto "Escríbenos"

- **Función:** CTA (llamado a la acción) de contacto antes del footer.
- **Contenido:** foto recortada en círculo de una representante de ventas con etiqueta "Fiona – Sales Manager" (imagen 195×107) **[V]**, título "Escríbenos", texto y botón "Contactar ahora".
- **Distribución:** franja azul `#0085C7` de 167 px, contenedor de 1040 px; imagen + texto a la izquierda y botón a la derecha **[V]**.
- **Interacciones:** botón píldora blanco con texto azul que en hover pasa a azul con borde y texto blancos **[V]**. Ver D42 y D43.

### CHP-SEC-010 · Footer

- **Función:** mapa del sitio y datos de contacto.
- **Contenido:** 4 columnas: Productos (6 enlaces), Acerca de XCPC (6), Aplicación (6) y Encontrarnos (teléfono, tel., e‑mail y dos códigos QR) **[V]**. Barra inferior con logo gris, "© 2026 XCPC Pneumatic. All rights reserved." e iconos grises de Facebook, Twitter, Google+ y LinkedIn **[V]**.
- **Distribución:** contenedor de 1040 px; títulos de columna con una línea divisoria `#E2E2E2` debajo, a todo el ancho del contenedor **[V]**; barra inferior separada por otra línea de 1 px **[V]**.
- **Características visuales:** fondo blanco, texto gris oscuro de 14 px; etiquetas "Phone:", "Tel:", "E-mail:" en azul **[V]**. El copyright se muestra con una fuente serif de reserva porque la familia declarada (`Montserral`) no existe **[V]**.
- **Interacciones:** hover en enlaces: texto azul `#0081CC` **[V]**; en táctil se observó además un subrayado **[A]** (M_14). Los iconos sociales tienen `href` vacío **[V]**. Ver D44 y D45.

---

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

---

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual

- **Estética general:** corporativa industrial, con un hero de estética "alta tecnología" (render 3D, partículas, luces azules) y el resto de la página plano y limpio.
- **Lenguaje gráfico:** fotografía de producto sobre blanco, fotografía industrial desaturada con acentos azules, iconos lineales.
- **Formas predominantes:** rectángulos de esquinas rectas en tarjetas, imágenes y flechas; píldoras (radio 50‑80 px) en botones, selector de idioma y buscador; círculos en el botón de búsqueda, hamburguesa móvil, icono de reproducción y foto de contacto.
- **Composición:** bloques horizontales apilados, alternando fondos blancos y grises claros; contenido centrado en un contenedor de 1040 px salvo el hero, el header y la sección "descargar/equipo/servicios" (≈1354 px).
- **Jerarquía visual:** títulos centrados en negrita; color azul solo en el primer título, botones, enlaces activos y franja de contacto.
- **Contraste:** alto en el hero (texto blanco sobre azul oscuro) y en la franja de contacto; bajo y suave en el resto (gris `#353535` sobre blanco o `#F4F4F4`).
- **Espacio negativo:** moderado; márgenes verticales de 40‑65 px entre bloques **[V]**. La cuadrícula de productos es densa (2‑4 px entre tarjetas).
- **Simetría:** composiciones simétricas y centradas, salvo el hero (texto a la izquierda, figura a la derecha) y la sección de 3 tarjetas (dos apiladas frente a una vertical).
- **Profundidad y superposición:** header transparente sobre el hero, megamenús y paneles sobre el contenido, columna flotante sobre todo, modal de video con capa oscura.
- **Elementos decorativos:** triángulo azul con icono de reproducción en la esquina de las tarjetas de producto; marcas de agua del logo en fotografías.
- **Tratamiento de imágenes:** recorte rectangular sin bordes ni redondeo; fotos industriales en escala de grises con azul de marca **[A]**.

### 7.2. Paleta de colores

| Color | Código HEX | Uso dentro de la interfaz |
|---|---|---|
| Azul de marca | `#0085C7` **[V]** | Título "Siga nuestros productos", botones píldora, botón de búsqueda, franja "Escríbenos", hover de "Inicio", enlaces del megamenú en hover, etiquetas del footer |
| Azul de hover | `#0081CC` **[V]** | Hover de flechas de carrusel, enlaces del footer, idioma resaltado |
| Azul flotante | `#0080CD` **[V]** | Botones flotantes WhatsApp y e‑mail |
| Verde WeChat | `#01CC01` **[V]** | Botón flotante de WeChat |
| Gris "TOP" | `#A4A4A4` **[V]** | Botón flotante volver arriba |
| Gris texto | `#353535` **[V]** | Títulos y textos generales, enlaces del header en estado blanco |
| Gris texto secundario | `#7D7D7D` **[V]** | Nombre del producto en tarjetas |
| Gris claro texto | `#AEAEAE` **[V]** | Nombres de idioma |
| Gris copyright | `#BDBDBD` **[V]** | Texto de copyright |
| Fondo gris 1 | `#F6F5F5` **[V]** | Fondo de la cuadrícula de productos, megamenú y panel de búsqueda |
| Fondo gris 2 | `#F4F4F4` **[V]** | Bandas de aplicaciones y noticias, tarjetas "descargar/equipo/servicios", selector de idioma en header blanco |
| Blanco | `#FFFFFF` **[V]** | Fondo general, tarjetas, header al hacer scroll, texto sobre hero y franja azul |
| Borde gris | `#E2E2E2` **[V]** | Líneas divisorias del footer |
| Borde selector | `#DCDCDC` **[V]** | Borde del selector de idioma en header blanco |
| Borde input | `#D1D1D1` **[V]** | Línea inferior del campo de búsqueda |
| Blanco translúcido | `rgba(255,255,255,.31)` (`#ffffff50`) **[V]** | Fondo de las flechas del hero |
| Negro translúcido | `rgba(0,0,0,.56)` (`#00000090`) **[V]** | Capa del modal de video |
| Azul oscuro del hero | ≈`#0A1F5C` → `#00A8E8` **[A]** | Degradado incluido en la imagen del hero (no es CSS) |

### 7.3. Tipografía

- **Familias:** Montserrat en tres archivos OTF declarados como familias separadas: `Montserrat` (Regular), `Montserratb` (Bold) y `Montserratl` (Light) **[V]**. Iconos con fuentes de iconos `iconfont` / `iconfontb` / `iconfonta` (Iconfont de Alibaba) **[V]**.
- **Nota:** el `body` declara `Montserral` (familia inexistente), por lo que los textos que no tienen familia propia, como el copyright, se ven con la fuente serif por defecto del navegador **[V]**.
- **Títulos:** Montserratb (negrita).
- **Párrafos:** Montserratl (ligera).
- **Botones:** Montserratl, 14 px.

| Elemento | Familia | Tamaño | Peso | Otros |
|---|---|---|---|---|
| Título del hero | Montserratb | 48 px | 700 | `line-height: 1` **[V]** |
| Texto del hero | Montserratl | 18 px | 100 | **[V]** |
| Títulos de sección | Montserratb | 28 px (primero) / 24 px (resto) | 700 | centrados **[V]** |
| Subtítulos de sección | Montserratl | 14 px | 400 | **[V]** |
| Título "VIDEO DE LA EMPRESA" | Montserrat | 36 px | 100 | mayúsculas escritas en el texto **[V]** |
| Títulos de tarjeta de aplicación | Montserrat | 18 px | 700 | **[V]** |
| Títulos de tarjetas "descargar/equipo" y "Escríbenos" | Montserratl | 24 px | 700 | **[V]** |
| Textos de tarjeta | Montserratl | 14 px | 400 | `line-height: 1.75` en "descargar/equipo" **[V]** |
| Nombre de producto | Montserratl | 12 px | 100 | gris `#7D7D7D` **[V]** |
| Menú del header | Montserratl | 14 px | 400 | `text-transform: capitalize`, relleno horizontal 16 px **[V]** |
| Footer (títulos y enlaces) | Montserratl | 14 px | 700 / 400 | **[V]** |
| Copyright | serif de reserva | 12 px | 700 | **[V]** |

- **Alineación:** centrada en títulos de sección, tarjetas de producto y banda de video; a la izquierda en hero, tarjetas de aplicación, noticias y footer.
- **Espaciado entre caracteres:** `normal` en todos los casos medidos **[V]**.
- **Mayúsculas/minúsculas:** el menú usa `capitalize` (primera letra de cada palabra) **[V]**; los elementos de los megamenús y del menú móvil se ven con mayúscula inicial en cada palabra **[V]**.

### 7.4. Layout y composición

- **Contenedores:** `.mwid` de 1040 px máx. (94 %) para productos, contacto y footer **[V]**; `.wid` de hasta 1698/1674 px (94 %) para hero, aplicaciones, noticias y la sección de 3 tarjetas (≈1354 px a 1440) **[V]**.
- **Sistema de cuadrícula:** Flexbox con anchos calculados (`calc((100% - 45px) / 4)`, `calc((100% - 60px) / 4)`, `calc((100% - 35px) / 2)`) **[V]**; no se usa CSS Grid **[V]**.
- **Columnas:** 4 en productos, aplicaciones, noticias y footer; 2 en la sección "descargar/equipo/servicios"; 3 dentro de los megamenús.
- **Espaciados:** 20 px entre tarjetas de carrusel y noticias; 35 px entre columnas de la sección de 3 tarjetas; secciones con 40‑65 px de relleno vertical **[V]**.
- **Pantalla completa:** hero (1440×680) y banda de video (1440×560) **[V]**.
- **Elementos superpuestos:** texto del hero sobre la imagen; triángulo de reproducción sobre la tarjeta de producto; flechas sobre los carruseles.
- **Fijos:** header (110 px) **[V]**; columna flotante a la derecha (62 px de ancho, desde y=110) **[V]**; en móvil, barra inferior **[V]**.
- **Proporciones:** hero ≈2,1:1; fotos de aplicación ≈1,7:1; noticias 5:3; producto 6:5 **[V]**.

### 7.5. Tratamientos y efectos visuales

- **Sombras:** `0 0 4px rgba(53,53,53,.31)` en las columnas "descargar/equipo/servicios" y otras tarjetas del sitio **[V]**; las tarjetas del megamenú se ven con un borde/sombra gris suave **[A]**.
- **Bordes redondeados:** píldoras en botones (`border-radius` 18 px en la regla base y 80 px en una regla posterior; computado a 1440: 18 px en `.ahover`, 80 px en el botón del hero, 50 px en "Contactar ahora") **[V]**; selector de idioma 80 px cerrado y 15 px abierto **[V]**.
- **Transparencias:** flechas del hero (blanco al 31 %), capa del modal (negro al 56 %), header transparente sobre el hero **[V]**.
- **Degradados:** solo dentro de las imágenes (hero y banda de video) **[A]**; no hay degradados CSS **[V]**.
- **Máscaras:** foto circular en la franja de contacto (incluida en la imagen PNG) **[V]**.
- **Elementos tridimensionales:** el robot del hero es una imagen renderizada, no 3D interactivo **[V]**.
- No se encontraron desenfoques, glassmorphism, ruido ni texturas CSS **[V]**.

---

## 08. Componentes UI

### CHP-UI-001 · Megamenú de escritorio
- **Ubicación:** bajo el header, en Sobre XCPC, Productos, Aplicación y Descargar.
- **Función:** acceso a subsecciones con apoyo visual.
- **Apariencia:** panel gris `#F6F5F5` de ancho completo (máx. 1698 px), 265 px de alto, 25 px de relleno vertical **[V]**. Izquierda: imagen grande (fábrica, gama de cilindros, etc.). Derecha: tarjetas blancas de ≈299×90 px en 3 columnas con miniatura (144×100 en origen) o icono lineal y nombre **[V]**.
- **Comportamiento:** aparece en hover sin transición; el header se vuelve blanco a la vez **[V]**.
- **Estados:** hover en tarjeta → texto azul `#0085C7`, fondo blanco **[V]**.
- Capturas D10‑D14.

### CHP-UI-002 · Selector de idioma
- **Ubicación:** header, a la derecha del menú.
- **Apariencia:** píldora de 170×35 px con bandera, nombre del idioma y chevron; blanca sobre el hero y gris `#F4F4F4` con borde `#DCDCDC` en el header blanco **[V]**.
- **Comportamiento:** clic → se expande hacia abajo (562 px de alto, radio 15 px) con 16 idiomas **[V]**. Hover en un idioma → fila azul `#0081CC` con texto blanco **[V]**. Clic fuera → se cierra **[V]**. Observado: tras pasar el cursor por la lista, el selector cerrado puede mostrar otro idioma en lugar de "Spanish" (D17, D18) **[V]**.
- En tablet y móvil solo aparece una bandera junto al logo cuando el menú está abierto **[V]** (M_03).

### CHP-UI-003 · Buscador desplegable
- **Ubicación:** botón circular azul de 40 px con lupa blanca, al final del header **[V]**.
- **Comportamiento:** clic → el header pasa a blanco y aparece, pegado a la derecha bajo el header, un panel gris de ≈893×120 px con un campo de línea inferior gris y un botón cuadrado azul con lupa **[V]**. Clic fuera → se cierra **[V]**. Placeholder en inglés: "Put in product keywords" **[V]**.
- **Estados:** foco del campo sin contorno visible (outline transparente) **[V]**.
- En móvil el buscador aparece como primer elemento del menú desplegado **[V]**. Captura D18.

### CHP-UI-004 · Tarjeta de producto con video
- **Ubicación:** CHP-SEC-003.
- **Elementos:** foto de producto (300×250 en origen), video MP4 superpuesto oculto, nombre del producto, triángulo azul con icono de reproducción en la esquina inferior derecha **[V]**.
- **Apariencia:** fondo blanco, sin borde ni sombra, 249×277 px en escritorio **[V]**.
- **Comportamiento:** hover → el video (que ocupa toda la tarjeta) se muestra y se reproduce en bucle sin sonido; al salir se pausa y se oculta **[V]**. Toda la tarjeta es un enlace a la ficha **[V]**.
- Capturas D31 y D32.

### CHP-UI-005 · Tarjeta de aplicación / noticia
- **Ubicación:** CHP-SEC-005 y CHP-SEC-008.
- **Elementos:** imagen superior, bloque blanco con título, extracto de 2 líneas (`-webkit-line-clamp: 2`) y botón píldora **[V]**.
- **Comportamiento:** hover en la tarjeta → la imagen escala a 1,1 dentro de un marco con `overflow: hidden`, transición 0,5 s **[V]**.

### CHP-UI-006 · Botones píldora
- **Variante azul (`.ahover`):** fondo `#0085C7`, texto blanco 14 px, borde 1 px azul, relleno 5×18 px, radio 18 px; hover → fondo blanco y texto azul, transición 0,5 s **[V]** (D35).
- **Variante blanca (`.bhover`):** fondo blanco, texto azul, relleno 10×25 px; hover → fondo azul y texto blanco **[V]**. Usada en la banda de video.
- **Botón del hero:** píldora blanca de 42 px de alto, texto azul en negrita; sin cambio en hover **[V]**.
- **"Contactar ahora":** píldora blanca, texto azul, relleno 8×25 px; hover → fondo azul, borde y texto blancos **[V]**.

### CHP-UI-007 · Modal de video
- **Ubicación:** sobre toda la página.
- **Apariencia:** capa negra al 56 %, reproductor HTML5 nativo con controles centrado (1040 px de ancho), icono "X" blanco en la esquina superior derecha **[V]**.
- **Comportamiento:** se abre con el icono de reproducción de CHP-SEC-007; se cierra con la X o con clic fuera **[V]**. No tiene animación de apertura **[V]**.

### CHP-UI-008 · Columna flotante de contacto
- **Ubicación:** borde derecho, fija bajo el header (escritorio); barra inferior de ancho completo en móvil (≤768 px) **[V]**.
- **Elementos:** 4 cuadrados de 62×63 px: WeChat (verde), WhatsApp (azul), e‑mail (azul) y "TOP" (gris), con iconos blancos de 32 px y separadores blancos de 1 px **[V]**.
- **Comportamiento:** clic en WeChat o WhatsApp → aparece a la izquierda un panel blanco con el código QR; clic en e‑mail → aparece un panel con la dirección de correo; un nuevo clic cierra el panel **[V]**. "TOP" lleva al inicio con desplazamiento animado **[V]**. En móvil, el panel aparece encima de la barra y "TOP" se oculta **[V]**.
- Capturas D19‑D22, M_08, M_09.

### CHP-UI-009 · Flechas de carrusel
- **Hero:** cuadradas de 50 px, fondo blanco al 31 %, chevron blanco **[V]**; ocultas por debajo de 1150 px **[V]**.
- **Aplicaciones:** cuadradas de 50 px, fondo blanco, chevron gris oscuro; hover → fondo `#0081CC` y chevron blanco **[V]**.

### CHP-UI-010 · Botón de menú móvil
- **Apariencia:** círculo azul de 70 px con icono de tres líneas blancas **[V]**.
- **Comportamiento:** clic → el icono cambia a "X" (`icon-cross`), el header pasa a blanco y el menú se despliega con deslizamiento vertical **[V]**.

### CHP-UI-011 · Paneles de submenú móvil
- **Apariencia:** panel blanco fijo que cubre el menú (desde y=120), botón gris en píldora "‹ Volver", título de la sección y lista con separadores de línea gris; en "Productos", cada fila lleva miniatura y chevron azul **[V]**.
- **Comportamiento:** el chevron de una fila abre el siguiente nivel; "Volver" regresa al nivel anterior **[V]**. El tercer nivel muestra los nombres con fuente serif de reserva **[V]** (M_05).

### CHP-UI-012 · Iconos
- Fuente de iconos (chevrons, lupa, menú, cruz, cierre) **[V]**; iconos PNG para la columna flotante, el triángulo de reproducción y las redes sociales **[V]**; iconos lineales azules en las tarjetas del megamenú "Sobre XCPC" **[A]**.

No hay preloader, cursor personalizado, acordeones ni formularios (salvo el buscador) en esta página **[V]**.

---

## 09. Animaciones y Motion Design

| ID | Animación | Ubicación | Activación | Descripción del movimiento |
|---|---|---|---|---|
| CHP-ANI-001 | Scroll reveal `fadeInUp` / `fadeInLeft` (WOW.js + Animate.css) | Texto del hero, títulos, cuadrícula de productos, carrusel de aplicaciones, sección de 3 tarjetas, banda de video, franja de contacto | Entrada del elemento en el viewport | El bloque aparece desde transparente y se desplaza hacia arriba (`fadeInUp`) o desde la izquierda (`fadeInLeft`) hasta su posición; 1 s con 0,1 s de retardo **[V]**. Se ejecuta una sola vez. |
| CHP-ANI-002 | Cambio de color del header | Header | Scroll > 100 px, hover en el menú o apertura del buscador | Transición de 0,5 s de transparente a blanco; el logo cambia de blanco a azul y los enlaces de blanco a gris **[V]**. |
| CHP-ANI-003 | Carrusel horizontal autoplay (*slide*) | Hero | Automático cada 4 s, flechas o arrastre | Las diapositivas se desplazan horizontalmente en bucle **[V]**. |
| CHP-ANI-004 | Carrusel horizontal autoplay (*slide*) | Sectores de aplicación | Automático cada 4 s, flechas o arrastre | La fila de tarjetas avanza una tarjeta por vez en bucle **[V]**. |
| CHP-ANI-005 | Zoom de imagen en hover (*image zoom*) | Tarjetas de aplicación y noticias | Hover sobre la tarjeta | La imagen escala a 1,1 dentro de su marco, 0,5 s **[V]**. |
| CHP-ANI-006 | Fondo fijo (*background-attachment: fixed*, efecto parallax) | Banda "VIDEO DE LA EMPRESA" | Scroll | La imagen de fondo permanece quieta mientras el contenido se desplaza sobre ella **[V]**. |
| CHP-ANI-007 | Video en hover (*hover video preview*) | Tarjetas de producto | Hover sobre la imagen | La foto fija se reemplaza por un video del producto en bucle **[V]**. |
| CHP-ANI-008 | Inversión de color de botones | Botones píldora, flechas, enlaces | Hover | Cambio de fondo, borde y texto en 0,5 s **[V]**. |
| CHP-ANI-009 | Despliegue vertical (*slideToggle*) | Menú móvil | Clic en hamburguesa | La lista del menú se despliega o recoge con altura animada (jQuery) **[V]**. |
| CHP-ANI-010 | Scroll animado al inicio | Botón "TOP" | Clic | La página sube con animación jQuery "slow" **[V]**. |

**Nota sobre anime.js:** el código del hero prepara una animación de trazo SVG circular (`strokeDashoffset`) para la paginación al cambiar de diapositiva, pero el contenedor de paginación está vacío y no se observó ninguna animación visible **[V]**.

---

## 10. Interacciones

| ID | Elemento | Acción del usuario | Respuesta de la interfaz |
|---|---|---|---|
| CHP-INT-001 | Entradas del menú (escritorio) | Hover | Header en blanco; "Inicio" se vuelve bloque azul con texto blanco; las demás pasan el texto a azul y abren su megamenú **[V]** |
| CHP-INT-002 | Tarjetas del megamenú | Hover / clic | Texto azul / navega (muchas en pestaña nueva) **[V]** |
| CHP-INT-003 | Selector de idioma | Clic | Se expande la lista de 16 idiomas; hover resalta en azul; clic fuera cierra **[V]** |
| CHP-INT-004 | Botón de búsqueda | Clic | Muestra u oculta el panel de búsqueda; clic fuera cierra **[V]** |
| CHP-INT-005 | Flechas del hero | Clic | Cambia de diapositiva **[V]** |
| CHP-INT-006 | Carruseles | Arrastrar / deslizar | Cambia de diapositiva (Swiper) **[V]** |
| CHP-INT-007 | Tarjeta de producto | Hover | Reproduce el video del producto; al salir lo pausa **[V]** |
| CHP-INT-008 | Botones píldora | Hover | Inversión de colores **[V]** |
| CHP-INT-009 | Flechas de aplicaciones | Hover / clic | Fondo azul / avanza o retrocede **[V]** |
| CHP-INT-010 | Icono de reproducción (banda de video) | Clic | Abre el modal de video **[V]** |
| CHP-INT-011 | Modal de video | Clic en X o fuera | Cierra el modal **[V]** |
| CHP-INT-012 | Botones flotantes WeChat / WhatsApp / e‑mail | Clic | Abre o cierra el panel con QR o correo **[V]** |
| CHP-INT-013 | Botón "TOP" | Clic | Scroll animado al inicio **[V]** |
| CHP-INT-014 | Scroll de la página | Scroll | Header blanco a partir de 100 px; revelado de secciones **[V]** |
| CHP-INT-015 | Botón hamburguesa (≤1150 px) | Toque | Abre/cierra el menú; icono a "X" **[V]** |
| CHP-INT-016 | Chevron de fila en menú móvil | Toque | Abre panel de submenú; "Volver" regresa **[V]** |
| CHP-INT-017 | Enlaces del footer | Hover | Texto azul `#0081CC` **[V]** |
| CHP-INT-018 | Clic derecho, arrastre y selección | Clic derecho / arrastrar / seleccionar | Bloqueados por atributos del `<body>` **[V]** |
| CHP-INT-019 | Teclado | Tab | Las flechas de Swiper tienen `tabindex="0"` y `role="button"` **[V]**; los enlaces no muestran un contorno de foco propio **[V]**. No se verificó el uso completo del menú con teclado **[NV]**. |

**Funcionales vs. decorativas:** CHP-INT-001 a 016 son funcionales. Son decorativas el zoom de imagen (CHP-ANI-005), el fondo fijo (CHP-ANI-006) y los fundidos de entrada (CHP-ANI-001). El video en hover (CHP-ANI-007) es informativo y decorativo a la vez.

---

## 11. Diseño responsive

Resoluciones inspeccionadas: **escritorio 1440×900**, **tablet 820×1180** (táctil) y **móvil 390×664** (perfil iPhone 13 de Playwright). Puntos de corte principales del CSS: 1150 px, 768 px y 682 px **[V]**.

| Elemento | Escritorio (1440) | Tablet (820) | Móvil (390) |
|---|---|---|---|
| Header | 110 px, transparente con menú horizontal **[V]** | 110 px, logo + botón hamburguesa circular **[V]** | Igual que tablet **[V]** |
| Menú | Megamenús en hover **[V]** | Lista a pantalla completa con buscador arriba y paneles "Volver" **[V]** | Igual que tablet **[V]** |
| Selector de idioma | Píldora desplegable **[V]** | Solo bandera, visible con el menú abierto **[V]** | Igual que tablet **[V]** |
| Hero | 680 px, imagen 1920×907, botón y flechas visibles **[V]** | 389 px, imagen específica para pantallas medianas (clase `md`, otra fotografía), sin botón ni flechas, título 32 px **[V]** | 184 px, título 32 px, texto 20 px **[V]** |
| Productos | 4 columnas de 249 px **[V]** | 2 columnas de 375 px **[V]** | 2 columnas de 173 px; nombre a 14 px **[V]** |
| Aplicaciones | 4 tarjetas visibles **[V]** | 2 tarjetas **[V]** | 1 tarjeta **[V]** |
| Descargar / equipo / servicios | 2 columnas **[V]** | 1 columna apilada **[V]** | 1 columna **[V]** |
| Banda de video | 560 px, fondo fijo **[V]** | Igual **[V]** | Igual; título 32 px **[V]** |
| Noticias | 4 columnas **[V]** | 2 columnas **[V]** | 1 columna **[V]** |
| Franja de contacto | 167 px, una fila **[V]** | Igual **[V]** | 337 px, contenido apilado **[V]** |
| Footer | 4 columnas **[V]** | 2 columnas **[V]** | 1 columna; títulos 24 px, enlaces 16 px **[V]** |
| Contacto flotante | Columna vertical derecha con "TOP" **[V]** | Igual que escritorio **[V]** | Barra inferior fija de 3 botones, sin "TOP" **[V]** |

**Alturas totales:** 5.145 px (escritorio), 7.569 px (tablet), 8.240 px (móvil) **[V]**.
**Animaciones:** se conservan los revelados, carruseles y fondo fijo en todos los tamaños **[V]**. El efecto de fondo fijo depende del navegador móvil **[NV]**.
**Interacción táctil:** los carruseles se deslizan con el dedo (verificado con arrastre de puntero) **[V]**; el video en hover de las tarjetas de producto no tiene equivalente táctil comprobado **[NV]**.

---

## 12. Recursos gráficos y multimedia

| Recurso | Estilo y apariencia | Ubicación | Proporción / tamaño | Relación con la interfaz |
|---|---|---|---|---|
| Render del hero | Robot blanco y azul con un cilindro neumático, partículas y ondas de luz azules **[A]** | Hero | 1920×907 (escritorio) y versiones `md` para pantallas medianas **[V]** | Da el tono tecnológico y el azul de marca |
| Fotos de producto | Productos recortados sobre blanco, luz de estudio **[A]** | Tarjetas de producto | 300×250 **[V]** | Base de la cuadrícula |
| Videos de producto | MP4 cortos en bucle y sin sonido, producto sobre fondo neutro **[V]** | Tarjetas de producto (hover) | Ocupan toda la tarjeta **[V]** | Vista previa animada |
| Fotos de aplicación | Escenas industriales renderizadas en grises con detalles azules **[A]** | Carrusel de aplicaciones | 848×494 **[V]** | Mismo lenguaje cromático |
| Fotos corporativas | Equipo, catálogo, técnicos; con acentos azules **[A]** | Sección de 3 tarjetas | 410×269 y 816×269 **[V]** | Refuerzan la marca |
| Fondo de la banda de video | Piezas metálicas con veladura azul degradada **[A]** | CHP-SEC-007 | Fondo `cover` **[V]** | Fondo fijo |
| Video corporativo | MP4 de 3:00 min **[V]** | Modal | 16:9 **[V]** | Reproductor nativo |
| Fotos de noticias | Fotos de grupo y de stands de ferias **[A]** | Noticias | 850×510 **[V]** | — |
| Imagen de contacto | Foto circular de una representante con etiqueta azul **[V]** | Franja "Escríbenos" | 195×107 PNG **[V]** | Humaniza el CTA |
| Códigos QR | WhatsApp y WeChat **[V]** | Footer y paneles flotantes | 205×100 (pareja) **[V]** | Contacto directo |
| Banderas | 16 banderas pequeñas **[V]** | Selector de idioma | — | Identificación de idioma |
| Iconos | Fuente de iconos (Iconfont) y PNG blancos/grises **[V]** | Header, flotantes, footer, tarjetas | 32 px flotantes, 48 px triángulo **[V]** | Lenguaje lineal simple |
| Logo | "XC XCPC®" en blanco, azul y gris **[V]** | Header y footer | 234×49 / 160×33 **[V]** | Cambia según el estado del header |

No hay ilustraciones vectoriales, modelos 3D interactivos, Lottie ni audio **[V]**.

---

## 13. Tecnologías relacionadas con el UX/UI

| Tecnología | Función visual o interactiva | Estado de verificación |
|---|---|---|
| Swiper (swiper-bundle) | Carruseles del hero y de aplicaciones: autoplay, bucle, flechas, arrastre, puntos de corte | Verificado (archivo cargado y clases `swiper-initialized`) |
| WOW.js | Detecta la entrada en el viewport y dispara las animaciones | Verificado |
| Animate.css | Animaciones `fadeInUp` y `fadeInLeft` | Verificado |
| jQuery 1.9 | Header al hacer scroll, megamenús móviles, paneles flotantes, modal, buscador, `slideToggle`, scroll a "TOP", video en hover | Verificado (`other.js`) |
| anime.js | Preparada para animar el trazo de la paginación del hero; sin efecto visible | Verificado (cargada) / efecto no observado |
| Flexbox | Maquetación de cuadrículas, header y footer | Verificado |
| CSS Transitions | Cambios de color, zoom de imágenes, header | Verificado |
| HTML5 `<video>` | Videos de producto y video corporativo | Verificado |
| Iconfont (fuente de iconos) | Iconos de interfaz | Verificado |
| Fuentes OTF propias (Montserrat) | Tipografía | Verificado |

No se usan CSS Grid, GSAP, Lenis, Three.js, WebGL, Tailwind ni Lottie **[V]**.

---

## 14. Propiedades visuales principales — Design tokens

| Propiedad | Valor identificado | Uso |
|---|---|---|
| Color primario | `#0085C7` | Botones, acentos, franja de contacto |
| Color hover | `#0081CC` | Flechas, enlaces, idioma |
| Texto principal | `#353535` | Títulos y párrafos |
| Texto secundario | `#7D7D7D` | Nombres de producto |
| Fondos grises | `#F6F5F5`, `#F4F4F4` | Bandas, tarjetas, megamenú |
| Línea divisoria | `1px solid #E2E2E2` | Footer |
| Familias | `Montserratb` (títulos), `Montserratl` (texto), `Montserrat` (títulos ligeros) | Toda la página |
| Tamaños tipográficos | 48 / 36 / 28 / 24 / 18 / 16 / 14 / 12 px | Hero → nombres de producto |
| Alto del header | 110 px | Escritorio y móvil |
| Contenedor estrecho | 1040 px máx., 94 % | Productos, contacto, footer |
| Contenedor ancho | 1674‑1698 px máx., 94 % | Hero, aplicaciones, noticias |
| Separación de tarjetas | 20 px (carruseles y noticias), 2‑4 px (productos), 35 px (2 columnas) | Cuadrículas |
| Relleno de secciones | 40 px, 60 px, 65 px vertical | Bandas |
| Radio de píldora | 18 px, 50 px, 80 px | Botones y selector |
| Sombra de tarjeta | `0 0 4px rgba(53,53,53,.31)` | Tarjetas de la sección de 3 bloques |
| Transición | `0.5s` (botones, header, zoom), `0.1s` (enlaces del menú) | Hover y scroll |
| Escala de hover | `scale(1.1)` | Imágenes de tarjetas |
| Opacidades | 31 % blanco (flechas hero), 56 % negro (modal) | Superposiciones |
| Botón flotante | 62×63 px | Columna de contacto |
| Flechas de carrusel | 50×50 px | Hero y aplicaciones |

---

## 15. Catálogo de elementos de referencia

| ID | Elemento | Categoría | Ubicación | Descripción breve |
|---|---|---|---|---|
| CHP-SEC-001 | Header fijo transparente | SEC | Superior | Header de 110 px que pasa de transparente a blanco al hacer scroll |
| CHP-SEC-002 | Hero en carrusel | SEC | Inicio | Render a ancho completo con lema, botón y flechas, autoplay de 4 s |
| CHP-SEC-003 | Cuadrícula de productos | SEC | Tras el hero | 16 tarjetas en 4 columnas sobre fondo gris con video en hover |
| CHP-SEC-004 | Bloque vacío | SEC | Tras productos | Espacio de 110 px de un carrusel sin contenido |
| CHP-SEC-005 | Sectores de aplicación | SEC | Centro | Carrusel de 6 tarjetas de industrias sobre banda gris |
| CHP-SEC-006 | Descargar / equipo / servicios | SEC | Centro | Dos columnas: dos tarjetas horizontales + una vertical |
| CHP-SEC-007 | Banda de video de empresa | SEC | Centro | Fondo fijo de 560 px con botón de reproducción |
| CHP-SEC-008 | Últimas noticias | SEC | Inferior | 4 tarjetas con foto, extracto y botón |
| CHP-SEC-009 | Franja de contacto | SEC | Antes del footer | Banda azul con foto circular, texto y botón blanco |
| CHP-SEC-010 | Footer | SEC | Final | 4 columnas, QR, logo gris y redes |
| CHP-NAV-001 | Menú horizontal con megamenús | NAV | Header escritorio | Paneles de ancho completo en hover con imagen + cuadrícula de 3 columnas |
| CHP-NAV-002 | Menú móvil por paneles | NAV | Header ≤1150 px | Lista a pantalla completa con paneles "‹ Volver" y tercer nivel |
| CHP-NAV-003 | Hover "Inicio" en bloque azul | NAV | Header | El primer enlace se rellena de azul a toda altura en hover |
| CHP-UI-001 | Megamenú | UI | Header | Tarjetas blancas con miniatura o icono y nombre |
| CHP-UI-002 | Selector de idioma | UI | Header | Píldora con bandera que se expande con 16 idiomas |
| CHP-UI-003 | Buscador desplegable | UI | Header | Botón circular azul que abre un panel gris con campo de línea |
| CHP-UI-004 | Tarjeta de producto con video | UI | CHP-SEC-003 | Foto que se convierte en video en hover; triángulo azul en la esquina |
| CHP-UI-005 | Tarjeta de aplicación / noticia | UI | CHP-SEC-005, 008 | Imagen + título + extracto de 2 líneas + botón píldora |
| CHP-UI-006 | Botones píldora | UI | Toda la página | Azul o blanco con inversión de color en hover |
| CHP-UI-007 | Modal de video | UI | Superpuesto | Capa negra al 56 % con reproductor nativo y X |
| CHP-UI-008 | Columna flotante de contacto | UI | Borde derecho / barra inferior | WeChat, WhatsApp, e‑mail y TOP con paneles de QR/correo |
| CHP-UI-009 | Flechas de carrusel cuadradas | UI | Hero y aplicaciones | 50×50 px, translúcidas o blancas con hover azul |
| CHP-UI-010 | Botón hamburguesa circular | UI | Header móvil | Círculo azul de 70 px que cambia a X |
| CHP-UI-011 | Paneles de submenú móvil | UI | Menú móvil | Botón gris "Volver", lista con miniaturas y chevrons azules |
| CHP-UI-012 | Iconos de interfaz | UI | Global | Fuente de iconos y PNG lineales |
| CHP-ANI-001 | Scroll reveal fadeInUp/fadeInLeft | ANI | Secciones | Fundido con desplazamiento al entrar en pantalla |
| CHP-ANI-002 | Header transparente → blanco | ANI | Header | Transición de 0,5 s con cambio de logo |
| CHP-ANI-003 | Slide del hero | ANI | Hero | Carrusel horizontal automático |
| CHP-ANI-004 | Slide de aplicaciones | ANI | CHP-SEC-005 | Carrusel de 4/2/1 tarjetas automático |
| CHP-ANI-005 | Zoom de imagen | ANI | Tarjetas | `scale(1.1)` en hover |
| CHP-ANI-006 | Fondo fijo | ANI | CHP-SEC-007 | `background-attachment: fixed` |
| CHP-ANI-007 | Video en hover | ANI | Tarjetas de producto | Foto reemplazada por video en bucle |
| CHP-ANI-008 | Inversión de color | ANI | Botones y enlaces | Transición de 0,5 s |
| CHP-ANI-009 | slideToggle del menú | ANI | Menú móvil | Despliegue vertical |
| CHP-ANI-010 | Scroll animado a TOP | ANI | Botón TOP | Desplazamiento suave al inicio |
| CHP-INT-001 | Hover en menú | INT | Header | Header blanco + megamenú |
| CHP-INT-003 | Abrir idioma | INT | Header | Lista desplegable con hover azul |
| CHP-INT-004 | Abrir búsqueda | INT | Header | Panel de búsqueda |
| CHP-INT-006 | Arrastre de carrusel | INT | Carruseles | Cambio de diapositiva por gesto |
| CHP-INT-007 | Hover en producto | INT | Productos | Reproducción de video |
| CHP-INT-010 | Abrir video | INT | Banda de video | Modal |
| CHP-INT-012 | Paneles flotantes | INT | Columna de contacto | QR o correo al hacer clic |
| CHP-INT-016 | Navegación por paneles | INT | Menú móvil | Abrir nivel / Volver |
| CHP-INT-018 | Bloqueo de selección y clic derecho | INT | Global | Atributos del body |
| CHP-VIS-001 | Render tecnológico del hero | VIS | Hero | Robot, partículas y luz azul |
| CHP-VIS-002 | Triángulo de reproducción | VIS | Tarjetas de producto | Esquina azul con icono play |
| CHP-VIS-003 | Fotografía industrial gris + azul | VIS | Aplicaciones y corporativo | Escenas desaturadas con acento azul |
| CHP-VIS-004 | Foto circular de contacto | VIS | Franja de contacto | Persona con etiqueta de cargo |
| CHP-VIS-005 | Códigos QR | VIS | Footer y flotantes | WeChat y WhatsApp |
| CHP-LAY-001 | Contenedor de 1040 px | LAY | Productos, contacto, footer | Contenedor estrecho centrado |
| CHP-LAY-002 | Cuadrícula 4×4 casi sin separación | LAY | Productos | Tarjetas separadas 2‑4 px |
| CHP-LAY-003 | Bandas alternas blanco / gris | LAY | Global | Ritmo de secciones |
| CHP-LAY-004 | Dos columnas 2+1 tarjetas | LAY | CHP-SEC-006 | Dos apiladas frente a una vertical |
| CHP-LAY-005 | Megamenú 30/70 | LAY | Header | Imagen a la izquierda, cuadrícula de 3 a la derecha |
| CHP-EFX-001 | Sombra suave de tarjeta | EFX | CHP-SEC-006 | `0 0 4px rgba(53,53,53,.31)` |
| CHP-EFX-002 | Flechas translúcidas | EFX | Hero | Fondo blanco al 31 % |
| CHP-EFX-003 | Capa oscura del modal | EFX | Modal | Negro al 56 % |
| CHP-TYP-001 | Montserrat en 3 familias | TYP | Global | Bold para títulos, Light para texto |
| CHP-TYP-002 | Título del hero 48 px interlineado 1 | TYP | Hero | Bloque compacto en negrita |
| CHP-TYP-003 | Título ligero en mayúsculas 36 px | TYP | Banda de video | Montserrat de peso 100 |
| CHP-COL-001 | Azul `#0085C7` | COL | Global | Único color de acento |
| CHP-COL-002 | Grises `#F6F5F5` / `#F4F4F4` | COL | Fondos | Bandas y tarjetas |
| CHP-COL-003 | Verde WeChat `#01CC01` | COL | Flotantes | Color de canal |
| CHP-RES-001 | Header con hamburguesa ≤1150 px | RES | Header | Menú horizontal reemplazado por botón circular |
| CHP-RES-002 | Imágenes de hero por tamaño | RES | Hero | Imagen `pc` y `md` distintas |
| CHP-RES-003 | Productos 4 → 2 columnas | RES | Productos | En tablet y móvil |
| CHP-RES-004 | Carrusel 4 → 2 → 1 | RES | Aplicaciones | Puntos de corte de Swiper |
| CHP-RES-005 | Columna flotante → barra inferior | RES | Contacto flotante | ≤768 px, sin "TOP" |
| CHP-RES-006 | Footer 4 → 2 → 1 columnas | RES | Footer | Apilado progresivo |

---

## 16. Referencias visuales

Capturas reales tomadas con Chromium (Playwright) y guardadas en `evidencias/`.

### Escritorio (1440×900)

| Captura | Contenido | IDs |
|---|---|---|
| [D00](evidencias/D00_escritorio_pagina_completa.png) | Página completa (la banda de video aparece en blanco por el fondo fijo en la captura de página completa) | Todas |
| [D01](evidencias/D01_escritorio_viewport_inicial.png) | Pantalla inicial | CHP-SEC-001, CHP-SEC-002, CHP-UI-008 |
| [D02](evidencias/D02_header_transparente.png) / [D03](evidencias/D03_header_scroll_blanco.png) | Header transparente y blanco | CHP-ANI-002 |
| [D04](evidencias/D04_scroll_abajo_viewport.png) | Viewport tras scroll | CHP-ANI-002 |
| [D05](evidencias/D05_hero_slide_2.png), [D06 100 ms](evidencias/D06_hero_transicion_100ms.png), [D06 300 ms](evidencias/D06_hero_transicion_300ms.png), [D07](evidencias/D07_hero_tras_flecha.png) | Carrusel del hero | CHP-ANI-003, CHP-UI-009 |
| [D10](evidencias/D10_megamenu_sobre_xcpc.png), [D11](evidencias/D11_megamenu_productos.png), [D12](evidencias/D12_megamenu_aplicacion.png), [D13](evidencias/D13_megamenu_descargar.png), [D14](evidencias/D14_megamenu_item_hover.png) | Megamenús | CHP-NAV-001, CHP-UI-001 |
| [D15](evidencias/D15_header_hover_nav.png) | Hover en "Inicio" | CHP-NAV-003 |
| [D16](evidencias/D16_selector_idioma_abierto.png), [D17](evidencias/D17_selector_idioma_hover.png) | Selector de idioma | CHP-UI-002 |
| [D18](evidencias/D18_buscador_desplegado.png) | Buscador | CHP-UI-003 |
| [D19](evidencias/D19_botones_flotantes.png), [D20](evidencias/D20_flotante_1_activo.png), [D21](evidencias/D21_flotante_2_activo.png), [D22](evidencias/D22_flotante_3_activo.png) | Columna flotante | CHP-UI-008 |
| [D30](evidencias/D30_seccion_productos.png), [D31](evidencias/D31_tarjeta_producto_normal.png), [D32](evidencias/D32_tarjeta_producto_hover.png) | Productos y video en hover | CHP-SEC-003, CHP-UI-004, CHP-ANI-007 |
| [D33](evidencias/D33_seccion_aplicaciones_carrusel.png), [D34](evidencias/D34_aplicaciones_hover_tarjeta.png), [D35](evidencias/D35_boton_ahover_hover.png), [D36](evidencias/D36_aplicaciones_tras_flecha.png) | Aplicaciones | CHP-SEC-005, CHP-UI-005, CHP-UI-006 |
| [D37](evidencias/D37_seccion_descargar_equipo_servicios.png) | Descargar / equipo / servicios | CHP-SEC-006, CHP-LAY-004 |
| [D38](evidencias/D38_seccion_video_empresa.png), [D39](evidencias/D39_modal_video_abierto.png) | Banda de video y modal | CHP-SEC-007, CHP-UI-007 |
| [D40](evidencias/D40_seccion_noticias.png), [D41](evidencias/D41_noticia_hover.png) | Noticias | CHP-SEC-008 |
| [D42](evidencias/D42_franja_contacto.png), [D43](evidencias/D43_franja_contacto_boton_hover.png) | Franja de contacto | CHP-SEC-009 |
| [D44](evidencias/D44_footer.png), [D45](evidencias/D45_footer_link_hover.png), [D46](evidencias/D46_final_viewport.png) | Footer | CHP-SEC-010 |

### Tablet (820×1180) y móvil (390×664)

| Captura tablet | Captura móvil | Contenido | IDs |
|---|---|---|---|
| [T_00](evidencias/T_00_pagina_completa.png) | [M_00](evidencias/M_00_pagina_completa.png) | Página completa | CHP-RES-* |
| [T_01](evidencias/T_01_viewport_inicial.png) | [M_01](evidencias/M_01_viewport_inicial.png) | Pantalla inicial | CHP-RES-001, CHP-RES-002 |
| [T_02](evidencias/T_02_scroll_header.png) | [M_02](evidencias/M_02_scroll_header.png) | Header tras scroll | CHP-ANI-002 |
| [T_03](evidencias/T_03_menu_abierto.png) | [M_03](evidencias/M_03_menu_abierto.png) | Menú abierto | CHP-NAV-002, CHP-UI-010 |
| [T_04](evidencias/T_04_submenu_productos.png) | [M_04](evidencias/M_04_submenu_productos.png) | Submenú Productos | CHP-UI-011 |
| [T_05](evidencias/T_05_submenu_nivel3.png) | [M_05](evidencias/M_05_submenu_nivel3.png) | Tercer nivel | CHP-UI-011 |
| [T_06](evidencias/T_06_menu_tras_volver.png) | [M_06](evidencias/M_06_menu_tras_volver.png) | Menú tras "Volver" | CHP-INT-016 |
| [T_07](evidencias/T_07_idioma_movil.png) | [M_07](evidencias/M_07_idioma_movil.png) | Intento de abrir idioma (no visible con el menú cerrado) | CHP-UI-002 |
| [T_08](evidencias/T_08_barra_flotante.png) | [M_08](evidencias/M_08_barra_flotante.png) | Contacto flotante | CHP-RES-005 |
| [T_09](evidencias/T_09_barra_flotante_qr.png) | [M_09](evidencias/M_09_barra_flotante_qr.png) | Panel QR | CHP-INT-012 |
| [T_10](evidencias/T_10_carrusel_aplicaciones.png) / [T_11](evidencias/T_11_carrusel_tras_deslizar.png) | [M_10](evidencias/M_10_carrusel_aplicaciones.png) / [M_11](evidencias/M_11_carrusel_tras_deslizar.png) | Carrusel antes y después de deslizar | CHP-RES-004, CHP-INT-006 |
| [T_12](evidencias/T_12_productos.png) | [M_12](evidencias/M_12_productos.png) | Productos | CHP-RES-003 |
| [T_13](evidencias/T_13_franja_contacto.png) | [M_13](evidencias/M_13_franja_contacto.png) | Franja de contacto | CHP-SEC-009 |
| [T_14](evidencias/T_14_footer.png) | [M_14](evidencias/M_14_footer.png) | Footer | CHP-RES-006 |

---

## 17. Alcance del análisis

- **Páginas inspeccionadas:** solo https://www.china-pneumatic.com/es/ (página de inicio). No se navegó a fichas de producto ni a otras secciones; los enlaces se documentan solo como destino.
- **Resoluciones:** escritorio 1440×900, tablet 820×1180 (táctil), móvil 390×664 (perfil iPhone 13).
- **Herramientas:** Chromium sin interfaz gráfica controlado con Playwright (capturas, hover, clic, arrastre, scroll y `getComputedStyle`), y lectura directa del HTML, de `css.css`, `font.css` y `other.js` del sitio. La extensión Claude in Chrome no se utilizó.
- **No verificado o con limitaciones:**
  - La reproducción completa del video corporativo: el modal se abrió con el reproductor (duración 3:00), pero el video quedó cargando en el navegador de pruebas **[NV]**.
  - El efecto de fondo fijo en navegadores móviles reales y el comportamiento del video en hover en pantallas táctiles **[NV]**.
  - La navegación completa con teclado **[NV]**.
  - En las capturas de página completa la banda de video aparece en blanco por cómo se captura el fondo fijo; su aspecto real se ve en D38.
  - Los tonos del degradado del hero y de las fotografías son aproximaciones visuales **[A]**.
- **Coherencia:** toda la información de este documento corresponde únicamente al enlace analizado; no se mezcló con las referencias de AdvantaPure ni de Röchling.
