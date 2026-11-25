# Referencia UX/UI — Röchling Industrial · Placas y bloques

> Prefijo de identificadores: **ROE**
> Convención de verificación: **[V]** = verificado en el navegador o con CSS calculado (`getComputedStyle`) · **[A]** = aproximación visual a partir de capturas · **[NV]** = no verificable en este análisis.

---

## 01. Información general

| Campo | Valor |
|---|---|
| Nombre de la página | Röchling Industrial — "Placas y bloques" |
| URL de referencia | https://www.roechling.com/es/industrial/productos/termoplasticos-productos-de-plastico-semiterminados/placas-y-bloques |
| Tipo de página web | Página de categoría de producto (subcategoría de catálogo) dentro del sitio corporativo B2B de un fabricante industrial de plásticos. Sitio construido en el gestor de contenidos TYPO3 con componentes propios (prefijo de clases `dd-`) sobre Bootstrap 4 **[V]**. |
| Fecha de análisis | 24 de noviembre de 2026 |

---

## 02. Contenido

La página presenta la oferta de **placas y bloques de termoplásticos** del fabricante. Es una página corta (3.462 px de alto en escritorio a 1440 px **[V]**) y organizada como una ficha de categoría.

Distribución del contenido, de arriba abajo:

1. Header fijo con selector de división, logo, menú principal con megamenú, nombre de la división ("Industrial"), buscador, idioma y acceso "Port Login".
2. Hero con fotografía de placas de colores y una caja translúcida con el título.
3. Breadcrumb (ruta de navegación).
4. Introducción: H1 "Placas y bloques" y un párrafo con enlace interno.
5. Tres bloques de color con listas de materiales: *Industrial plastics*, *Engineering plastics* y *High-performance plastics*.
6. Infografía SVG de la "pirámide de termoplásticos" con leyenda, ampliable.
7. Galería de 5 fotografías con texto descriptivo debajo, ampliables en un lightbox.
8. Franja gris con dos tarjetas de descarga de PDF.
9. Pestaña con icono de sobre que despliega un formulario de contacto completo.
10. Footer gris con mapa del sitio en 4 columnas, redes sociales y enlaces legales.
11. Elementos flotantes: pestaña "Contacto" y botón de newsletter en el borde derecho, y botón "volver arriba".

**Tipos de contenido y recursos:** texto técnico corto, listas de siglas de materiales y marcas registradas (®), una fotografía de hero, cinco fotografías de producto y planta con marca de agua, una infografía vectorial (SVG), dos miniaturas de catálogos PDF, iconos SVG de línea y un formulario. No hay video, audio, carruseles ni elementos 3D **[V]**.

---

## 03. Enfoque

**Enfoque principal: informativo y comercial (catálogo técnico B2B).** Secundario: corporativo.

Cómo se manifiesta en el diseño:

- **Informativo:** el contenido es una lista de materiales agrupados por nivel de rendimiento, una infografía que los ordena y textos breves de capacidades (dimensiones, procesos, stock).
- **Comercial:** las acciones son descargar catálogos en PDF, contactar (pestaña flotante "Contacto" y formulario desplegable al final) y suscribirse a la newsletter.
- **Corporativo:** el header muestra el selector de divisiones del grupo y el footer reúne enlaces institucionales, de empleo y legales.
- La estética es **funcional y modular**: bloques rectangulares sin redondeo, una familia tipográfica y una paleta de azules de marca. Las animaciones son mínimas y casi todas son respuestas a hover o clic.

---

## 04. Público objetivo

*(Inferencia basada en contenido, lenguaje y estructura.)*

Ingenieros, técnicos de diseño y compradores industriales que buscan **materiales plásticos semiterminados** para fabricar piezas. Lo sugieren las siglas técnicas sin explicar (PE, PEEK, PVDF, POM), las temperaturas de uso en la pirámide, los catálogos descargables y un formulario que pide organización, industria y dirección completa.

---

## 05. Estructura de la página

### Árbol jerárquico

```
Página "Placas y bloques"
├── Header fijo (ROE-SEC-001)
│   ├── Selector de división (ROE-UI-001)
│   ├── Logo
│   ├── Menú principal + megamenú (ROE-NAV-001 / ROE-UI-002)
│   ├── Nombre de la división "Industrial"
│   └── Utilidades: buscador (ROE-UI-003) · idioma (ROE-UI-004) · Port Login
├── Hero con caja de título translúcida (ROE-SEC-002)
├── Breadcrumb (ROE-SEC-003)
├── Introducción: H1 + párrafo (ROE-SEC-004)
├── Tres bloques de materiales por color (ROE-SEC-005)
├── Infografía "pirámide de termoplásticos" (ROE-SEC-006)
├── Galería de 5 imágenes con descripción (ROE-SEC-007)
├── Franja gris con 2 tarjetas de descarga (ROE-SEC-008)
├── Pestaña de sobre + formulario de contacto desplegable (ROE-SEC-009)
├── Footer (ROE-SEC-010)
│   ├── Mapa del sitio en 4 columnas
│   ├── "Stay informed" + redes sociales
│   └── Copyright + enlaces legales
└── Elementos flotantes
    ├── Menú de servicio lateral: Contacto + Newsletter (ROE-UI-009)
    └── Botón volver arriba (ROE-UI-010)
```

### ROE-SEC-001 · Header

- **Función:** navegación global del sitio y acceso a utilidades.
- **Contenido:** bloque azul con icono de fábrica y chevron (selector de división), logo "Röchling", 8 enlaces de menú (Industrias, Productos, Materiales, Propiedades, Calidad, Para acciones sostenibles y conscientes del valor, Empleo, Downloads), texto "Industrial", lupa, "ES" e icono de usuario con "Port / Login".
- **Distribución:** una sola fila de 68 px de alto **[V]** a todo el ancho. Izquierda: selector (54 px de ancho, fondo azul) + logo. Centro: menú. Derecha: "Industrial" en azul y negrita, separadores verticales grises, utilidades.
- **Características visuales:** fondo blanco, sombra inferior `0 2px 2px rgba(0,0,0,.2)` **[V]**. Las entradas con submenú llevan un chevron pequeño hacia abajo a su izquierda. La entrada de la sección actual ("Productos") aparece en azul **[V]**.
- **Interacciones:** `position: fixed` **[V]**; no cambia de altura, sombra ni color durante el scroll **[V]**. Hover en los enlaces del menú: el texto pasa de negro a azul **[V]**. Clic en una entrada con submenú: abre el megamenú y muestra una barra azul bajo la entrada **[V]**.

### ROE-SEC-002 · Hero

- **Función:** presentar la categoría con una imagen y su nombre.
- **Contenido:** fotografía de estudio de placas de plástico de colores sobre fondo gris claro (imagen de fondo con `background-position: right`) **[V]**; caja con el título "Placas y bloques" y el subtítulo "Placas y bloques".
- **Distribución:** ancho completo, 532 px de alto en escritorio **[V]**. La caja del título queda a la izquierda, centrada en vertical, y la composición del producto a la derecha.
- **Características visuales:** caja de fondo blanco al 70 % de opacidad (`rgba(255,255,255,.7)`) **[V]** sin bordes ni sombra. Título de 40 px en negrita y subtítulo de 22 px, los dos en azul **[V]**.
- **Interacciones:** el CSS define `transition: opacity 1.5s` en el contenido del hero **[V]**, pero en las pruebas el contenido ya tenía opacidad 1 a los 300 ms; no se observó un fundido visible **[NV]**.

### ROE-SEC-003 · Breadcrumb

- **Función:** indicar la ubicación dentro del sitio.
- **Contenido:** Grupo Röchling › Industrial › Productos › Termoplásticos - Productos de plástico semiterminados › Placas y bloques.
- **Visual:** texto de 12 px gris (`#4E575E`) con separadores de chevron; el último elemento en azul y sin enlace **[V]**.
- **Interacción:** hover en un enlace: aparece el subrayado **[V]**.

### ROE-SEC-004 · Introducción

- **Contenido:** H1 "Placas y bloques" (38 px, negrita, azul) y un párrafo de 16 px con un enlace azul **[V]**.
- **Distribución:** columna central de 8/12 desplazada 2 columnas (`col-md-8 offset-md-2`), unos 800 px de ancho, texto alineado a la izquierda **[V]**.

### ROE-SEC-005 · Tres bloques de materiales

- **Función:** listar los materiales disponibles por nivel de rendimiento.
- **Contenido:** título H4 + lista con viñetas. Algunas siglas y marcas son enlaces blancos.
- **Distribución:** 3 columnas iguales (`col-md-4`) de igual altura (`h-100`) **[V]**.
- **Visual:** cada bloque tiene un tono distinto de la misma gama, de oscuro a claro, que refleja el orden de la pirámide: azul marino `#034067`, azul `#0064B3` y celeste `#04BBEE` **[V]**. Texto blanco, sin bordes ni redondeo.
- **Interacción:** hover en los enlaces: aparece el subrayado **[V]**.

### ROE-SEC-006 · Infografía "pirámide de termoplásticos"

- **Función:** ordenar las marcas de material por rendimiento y temperatura de uso.
- **Contenido:** SVG con una pirámide en tres franjas (los mismos tres azules), etiquetas laterales con líneas guía, temperaturas (100 °C / 212 °F, 150 °C / 302 °F) y los ejes "amorphous" / "semi-crystalline". Leyenda debajo: "Our Brands sorted at the Thermoplastic pyramid" **[V]**.
- **Distribución:** columna central de 8/12 (unos 800 px) **[V]**.
- **Interacción:** icono circular azul "+" en la esquina inferior derecha. Al hacer clic, la imagen se abre en el lightbox (ROE-UI-006) **[V]**.

### ROE-SEC-007 · Galería de imágenes

- **Función:** mostrar las capacidades del producto y de la producción.
- **Contenido:** 5 fotografías (placas, pila de láminas, extrusión, almacén, maquinaria), cada una con un texto descriptivo debajo **[V]**.
- **Distribución:** cuadrícula de 4 columnas (`col-md-3`); la quinta imagen pasa sola a una segunda fila alineada a la izquierda **[V]**.
- **Visual:** fotos en proporción 3:2 aproximada (1200×800 en origen) **[V]**, sin bordes ni redondeo, con una marca de agua translúcida del escudo de la empresa en el centro **[A]**. Botón circular "+" azul (30 px) en la esquina inferior derecha **[V]**.
- **Interacción:** clic: se abre el lightbox (ROE-UI-006).

### ROE-SEC-008 · Tarjetas de descarga

- **Función:** ofrecer documentos PDF.
- **Contenido:** dos tarjetas: "Nuestra oferta de un vistazo" y "Propiedades materiales". Cada una tiene la miniatura del documento, un título H4 azul de 22 px, un texto breve y un botón "Download" **[V]**.
- **Distribución:** franja de fondo gris `#F1F1F1` con 2 columnas (`col-md-6`). Dentro de cada tarjeta, la imagen ocupa 4/12 y el texto 8/12; el botón va abajo a la derecha **[V]**.
- **Visual:** tarjeta blanca con borde de 1 px `rgba(0,0,0,.1)` y sombra suave `0 2px 2px rgba(0,0,0,.2)` **[V]**.
- **Interacciones:** hover en la tarjeta: la sombra crece a `0 4px 20px rgba(0,0,0,.2)` (efecto de elevación) **[V]**. Hover en el botón: pasa de contorno azul a relleno azul con texto blanco **[V]**. El PDF se abre en una pestaña nueva (`target="_blank"`) **[V]**.

### ROE-SEC-009 · Formulario de contacto desplegable

- **Función:** contacto directo sin salir de la página.
- **Contenido:** pestaña azul de 70×50 px con un icono de sobre y un chevron, centrada sobre el borde superior del footer **[V]**. Al hacer clic se despliega un formulario sobre fondo azul `#0064B3` con: Asunto (precargado y de solo lectura), Saludo, Nombre, Apellido, Organización, Departamento, URL, Su Industria (lista de selección múltiple), Email, Teléfono, Dirección, Código postal, Ciudad, País, Estado, Mensaje, casilla de newsletter, 6 campos para subir archivos, captcha y botón "Submit" **[V]**.
- **Distribución:** filas de 2 o 3 campos con etiquetas blancas encima (16 px) **[V]**.
- **Visual:** campos blancos de 38 px de alto, con borde gris `#A2AAAD` y radio de 4 px **[V]**. Botón "Submit" blanco con texto azul **[V]**.
- **Interacciones:** el formulario se carga después del clic (primero se ve un spinner circular de Bootstrap) **[V]**. El chevron de la pestaña gira hacia arriba al abrirse **[V]**. Al enfocar un campo, el borde cambia a azul claro `#34A5FF` y aparece un halo `0 0 0 3.2px rgba(0,100,179,.25)` **[V]**.

### ROE-SEC-010 · Footer

- **Contenido:** 4 columnas de mapa del sitio (Grupo Röchling, Divisiones, Empleo, Servicio) con encabezado de 18 px seminegrita; una línea divisoria; "Stay informed" con iconos de YouTube y LinkedIn; una fila final con "© 2026 Röchling" y 6 enlaces legales de 12 px **[V]**.
- **Visual:** fondo gris medio semitransparente (`rgba(78,87,94,.7)`, que se ve como `#83898E` aprox. **[A]**) con texto claro `#F1F1F1` **[V]**.
- **Interacciones:** hover en los enlaces: el texto pasa de claro a azul grisáceo oscuro `#253746` **[V]**.

---

## 06. UX — Experiencia de usuario

**Recorrido:** el usuario entra al hero, que confirma la categoría. El breadcrumb sitúa la página dentro de Productos. Después lee la introducción, recorre los tres bloques de materiales (de estándar a alto rendimiento), ve la pirámide que ordena esos mismos materiales, revisa la galería de capacidades y llega a las descargas. Al final encuentra la pestaña del formulario y el footer.

**Sistema de navegación:**
- **Global:** menú horizontal con megamenú desplegable por clic (ROE-NAV-001).
- **Entre divisiones del grupo:** botón azul del extremo izquierdo que abre un modal "Select Website" (ROE-UI-001).
- **Local:** breadcrumb y enlaces dentro de las listas de materiales.
- **Persistente:** pestaña "Contacto" y botón de newsletter fijos en el borde derecho, y botón "volver arriba" a partir de cierto scroll.

**Comportamiento de los menús:**
- En escritorio, clic en "Productos": se abre debajo del header un panel blanco a todo el ancho con 3 columnas de nivel 2 y una X azul a la derecha **[V]**.
- Clic en la flecha de un elemento de nivel 2: el panel crece (532 px) y muestra el nivel 3 en columna, con iconos de línea por producto, flecha "‹" para volver y una línea vertical azul como separador **[V]**.
- En móvil el menú funciona como **drill-down** (navegación por niveles): cada nivel sustituye al anterior y ofrece un enlace "‹ Back" **[V]**.

**Jerarquía de contenidos:** H1 azul grande → H4 de bloques y tarjetas → texto de párrafo. Los bloques de color son el elemento de mayor peso visual después del hero.

**Organización de las acciones:** las acciones principales (descargar, contactar) están al final del contenido y en los elementos flotantes. Los botones son de contorno; ninguno tiene relleno en reposo.

**Scroll:** el desplazamiento es nativo (`scroll-behavior: auto`) **[V]**. El header permanece fijo y sin cambios. El botón "volver arriba" aparece por opacidad (0 → 1) al avanzar el scroll: seguía oculto a 700 px y era visible a 1.900 px **[V]**; al pulsarlo, la página sube hasta arriba con un desplazamiento animado por JavaScript **[V]**.

**Retroalimentación visual:** cambios de color y subrayado en enlaces, relleno en botones, elevación de sombra en tarjetas, desplazamiento lateral de las pestañas flotantes, barra azul bajo la entrada activa del menú y halo en los campos enfocados.

**Transiciones entre páginas:** navegación tradicional con recarga completa; no hay transiciones animadas **[V]**.

**Storytelling visual:** no hay una narrativa animada. La secuencia bloques de color → pirámide en los mismos colores funciona como explicación visual de la clasificación de materiales **[A]**.

---

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual

- **Estética:** corporativa industrial, limpia y modular.
- **Lenguaje gráfico:** rectángulos con esquinas rectas (radio 0 en tarjetas, bloques, botones y pestañas **[V]**). Los únicos elementos circulares son los botones "+" de ampliar imagen.
- **Composición:** el contenido se centra en un contenedor de 1200 px; el texto corrido se estrecha a 800 px y las cuadrículas usan el ancho completo del contenedor.
- **Jerarquía visual:** por color (azul para títulos y enlaces) y por tamaño; los bloques de color sólido rompen el fondo blanco.
- **Contraste:** alto: texto blanco sobre azules saturados y texto azul o casi negro sobre blanco.
- **Espacio negativo:** amplio, con 50 a 80 px de padding vertical entre secciones **[V]**.
- **Simetría:** la mayoría de las secciones son simétricas y centradas. El hero es asimétrico (texto a la izquierda, producto a la derecha).
- **Profundidad:** sombras ligeras en el header y las tarjetas, caja translúcida del hero sobre la foto, overlays oscuros en el buscador, el modal y el lightbox.
- **Elementos decorativos:** casi inexistentes; la decoración viene del color de los bloques y de la fotografía.
- **Tratamiento de imágenes:** fotografía real de producto y de planta, bien iluminada, con marca de agua del escudo corporativo; sin filtros ni duotonos **[A]**.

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

- **Familia única:** `EuclidSquare` (geométrica sans-serif), pesos 300, 400, 500, 600 y 700 cargados **[V]**.
- **Títulos:** H1 de 38 px / 53,2 px en peso 700. Título del hero de 40 px / 48 px en peso 700. Subtítulo del hero de 22 px en peso 500. H4 de bloques de 20 px en peso 700. H4 de tarjetas de 22 px en peso 700 **[V]**.
- **Párrafos:** 16 px / 24 px en peso 400 **[V]**.
- **Menú:** 15,3 px en peso 400; "Industrial" del header en 19,4 px y peso 600 **[V]**.
- **Botones:** 14 px / 21 px en peso 400, con `letter-spacing: 0.2px` **[V]**.
- **Pequeños:** breadcrumb y enlaces legales de 12 px **[V]**. Encabezados del footer de 18 px en peso 600 **[V]**.
- **Alineación:** a la izquierda en todo el contenido **[V]**.
- **Espaciado entre caracteres:** normal, salvo en los botones **[V]**.
- **Mayúsculas:** sin transformación (`text-transform: none`); se usa la capitalización de frase **[V]**. Las etiquetas del pie de la pirámide van en minúsculas dentro del SVG.
- **Móvil:** el H1 baja a 28 px y el título del hero a 28 px **[V]**.

### 7.4. Layout y composición

- **Cuadrícula:** Bootstrap de 12 columnas con gutter de 30 px (padding de 15 px por columna) **[V]**.
- **Contenedor:** `container-fluid` con ancho máximo de 1200 px y márgenes automáticos **[V]**; el hero usa `container-fullwidth`.
- **Columnas por sección (escritorio):** introducción y pirámide en 8 columnas con offset 2; materiales en 3 × 4 columnas; galería en 4 × 3 columnas; descargas en 2 × 6 columnas; footer en 4 × 3 columnas **[V]**.
- **Espaciados de sección:** `padding-top` de 50 px en la introducción, 80 px arriba y abajo en la pirámide, 40 px en la franja gris y 40 px arriba en el footer **[V]**. Padding de 24 / 16 px en los bloques de color y de 20 px en las tarjetas **[V]**.
- **Altura del header:** 68 px; el `body` tiene `padding-top: 68px` para compensar el header fijo **[V]**.
- **Secciones a pantalla completa:** solo el hero y las franjas de fondo (gris, footer).
- **Elementos superpuestos:** caja del hero sobre la imagen; pestaña de sobre montada sobre el borde entre la franja gris y el footer; botones "+" sobre las fotos.
- **Elementos fijos:** header, menú de servicio lateral derecho y botón "volver arriba" (`position: fixed`) **[V]**.

### 7.5. Tratamientos y efectos visuales

| Efecto | Apariencia y ubicación |
|---|---|
| Sombra corta | `0 2px 2px rgba(0,0,0,.2)` en el header y las tarjetas de descarga **[V]** |
| Sombra de elevación | `0 4px 20px rgba(0,0,0,.2)` en las tarjetas al hacer hover **[V]** |
| Transparencia | Caja del hero blanca al 70 %; fondo del footer al 70 % **[V]** |
| Overlay oscuro | Negro al 80 % tras el buscador; negro al 90 % en el lightbox; capa negra semitransparente tras el modal de divisiones **[V]** |
| Bordes redondeados | Solo el 50 % de los botones "+" y 4 px en los inputs del formulario **[V]** |
| Marca de agua | Escudo corporativo translúcido en el centro de las fotos de la galería **[A]** |
| Línea divisoria | Línea vertical azul en el megamenú de nivel 3; línea horizontal clara en el footer **[A]** |

No hay degradados, desenfoques, glassmorphism, texturas, grain, perspectiva ni elementos 3D **[V]**.

---

## 08. Componentes UI

### ROE-UI-001 · Selector de división
- **Ubicación:** extremo izquierdo del header.
- **Apariencia:** cuadrado azul `#0064B3` de 54 × 68 px con un icono de fábrica blanco y un chevron **[V]**.
- **Comportamiento:** al hacer clic abre un modal centrado "Select Website" (576 px de ancho) con un borde azul, una foto de la división actual con una banda azul ("Plásticos para aplicaciones técnicas / Industrial") y una lista de divisiones con iconos de línea (Grupo Röchling, Automotive, Industrial, Medical, Empleo). El fondo se oscurece y una X azul lo cierra **[V]**.

### ROE-UI-002 · Megamenú
- **Ubicación:** debajo del header.
- **Apariencia:** panel blanco a todo el ancho, enlaces de 16 px en columnas con una flecha "›" negra, una X azul de cierre y el enlace activo en azul **[V]**.
- **Estados:** hover en un enlace: pasa a azul **[V]**. Nivel 3: columna con iconos de línea azules por producto, flecha "‹" para volver y una línea vertical azul **[V]**.

### ROE-UI-003 · Buscador en overlay
- **Activación:** clic en la lupa del header.
- **Apariencia:** caja blanca centrada (1140 px aprox. **[A]**) sobre un fondo negro al 80 %, con el título "Search" azul en negrita, un input con borde gris, un botón cuadrado azul con lupa y una X azul **[V]**.

### ROE-UI-004 · Selector de idioma
- **Activación:** clic en "ES".
- **Comportamiento:** se despliega bajo el header un panel gris `#F1F1F1` de 250 px que empuja el contenido hacia abajo (transición de `height`) **[V]**. Contiene la etiqueta "Seleccione un idioma", un select con chevron celeste y un botón "Aplicar" celeste **[V]**.

### ROE-UI-005 · Bloque de color con lista
- Ver ROE-SEC-005. Es un rectángulo de color sólido con un H4 y una lista blanca, sin interacción propia aparte de los enlaces.

### ROE-UI-006 · Imagen ampliable + lightbox
- **Ubicación:** pirámide y galería.
- **Apariencia:** imagen con un círculo azul de 30 px con "+" blanco, a 12 px de la esquina inferior derecha **[V]**.
- **Comportamiento:** clic: se abre **PhotoSwipe**, un visor a pantalla completa con fondo negro al 90 %, la imagen centrada y botones de pantalla completa y cerrar arriba a la derecha **[V]**. Cada imagen se abre sola (contador "1 / 1"; las flechas del teclado no pasan a otra imagen) **[V]**. Se cierra con Esc **[V]**.

### ROE-UI-007 · Tarjeta de descarga
- Ver ROE-SEC-008. Tarjeta blanca horizontal con miniatura, título, texto y botón de contorno. Estados: reposo y hover (elevación).

### ROE-UI-008 · Botón de contorno ("Download")
- **Apariencia:** borde de 1 px azul, texto azul de 14 px, padding de 9,2 × 13,6 px, sin radio **[V]**.
- **Hover:** fondo azul y texto blanco, con transición de 0,15 s **[V]**.

### ROE-UI-009 · Menú de servicio lateral
- **Ubicación:** fijo en el borde derecho, centrado en vertical **[V]**.
- **Elementos:** pestaña verde vertical "Contacto" (50 × 103 px, texto rotado 90°) y un botón celeste de 40 × 40 px con icono de libro **[V]**.
- **Comportamiento en hover:** la pestaña "Contacto" sale 10 px hacia la izquierda **[V]**. El botón celeste se desliza hacia la izquierda unos 197 px y muestra el texto "Newsletter Registration" **[V]**. Ambos usan una transición de 0,3 s `ease-in-out` **[V]**. Son enlaces a otras páginas (formulario de contacto y registro de newsletter) **[V]**.

### ROE-UI-010 · Botón "volver arriba"
- **Apariencia:** cuadrado celeste de 40 × 40 px con un chevron blanco hacia arriba, fijo abajo a la derecha (`bottom: 30px`) **[V]**.
- **Comportamiento:** aparece por opacidad al hacer scroll y lleva al inicio con desplazamiento animado **[V]**. Oculto en móvil **[V]**.

### ROE-UI-011 · Pestaña del formulario de contacto
- Ver ROE-SEC-009. Pestaña azul con sobre y chevron que despliega el formulario completo.

### ROE-UI-012 · Breadcrumb
- Ver ROE-SEC-003.

### ROE-UI-013 · Port Login
- Icono de usuario de línea gris con el texto en dos líneas "Port / Login" (pequeño, gris), separado por una línea vertical **[V]**. Enlaza a una página de acceso **[V]**. No se observó ningún cambio en hover **[V]**.

### ROE-UI-014 · Iconografía
- Iconos SVG de línea fina en un sprite (`Icons.svg`): fábrica, lupa, usuario, libro, sobre, chevrones, X e iconos de producto en el megamenú **[V]**.

---

## 09. Animaciones y Motion Design

La página tiene muy poco movimiento: no hay scroll reveal, parallax, marquee ni animaciones de entrada perceptibles. Todo el movimiento responde a acciones del usuario.

| ID | Animación | Ubicación | Activación | Descripción del movimiento |
|---|---|---|---|---|
| ROE-ANI-001 | Cambio de color en hover (*color transition*) | Menú, enlaces, footer | Hover | El texto cambia de color (negro → azul; claro → azul oscuro) con una transición de 0,3 s **[V]** |
| ROE-ANI-002 | Relleno de botón (*fill on hover*) | Botones "Download" | Hover | El fondo transparente pasa a azul y el texto a blanco en 0,15 s **[V]** |
| ROE-ANI-003 | Elevación de tarjeta (*shadow lift*) | Tarjetas de descarga | Hover | La sombra pasa de corta a difusa y grande en 0,3 s; la tarjeta no se mueve **[V]** |
| ROE-ANI-004 | Pestaña deslizante (*slide-out tab*) | Menú de servicio lateral | Hover | La pestaña "Contacto" sale 10 px; el botón de newsletter se desliza a la izquierda y revela su texto **[V]** |
| ROE-ANI-005 | Aparición del botón "volver arriba" (*fade in*) | Esquina inferior derecha | Scroll | La opacidad pasa de 0 a 1 en 0,3 s **[V]** |
| ROE-ANI-006 | Desplazamiento animado al inicio (*animated scroll to top*) | Toda la página | Clic en "volver arriba" | La página sube de forma progresiva por JavaScript (con jQuery) **[V]** **[A]** |
| ROE-ANI-007 | Despliegue del panel de idioma (*slide down / height transition*) | Debajo del header | Clic en "ES" | El panel crece en altura (0,3 s) y empuja el contenido **[V]** |
| ROE-ANI-008 | Apertura del lightbox (*zoom + fade*) | Imágenes ampliables | Clic | PhotoSwipe hace aparecer el fondo por opacidad y escala la imagen desde su miniatura (333 ms) **[V]** |
| ROE-ANI-009 | Overlay del buscador (*fade in*) | Pantalla completa | Clic en la lupa | Fondo oscuro y caja de búsqueda aparecen sobre la página **[V]** (transición de opacidad **[A]**) |
| ROE-ANI-010 | Spinner de carga (*loading spinner*) | Formulario de contacto | Clic en la pestaña de sobre | Círculo blanco giratorio (`spinner-border` de Bootstrap) mientras se carga el formulario **[V]** |
| ROE-ANI-011 | Barra de entrada activa | Menú principal | Clic en una entrada con submenú | Barra azul bajo la entrada abierta **[V]** (si se anima: **[NV]**) |
| ROE-ANI-012 | Fundido del contenido del hero | Hero | Carga de página | Hay un `transition: opacity 1.5s` declarado, pero no se observó ningún fundido **[NV]** |

---

## 10. Interacciones

| ID | Elemento | Acción del usuario | Respuesta de la interfaz |
|---|---|---|---|
| ROE-INT-001 | Entrada del menú con submenú | Clic | Abre el megamenú de nivel 2 bajo el header (funcional) **[V]** |
| ROE-INT-002 | Flecha "›" del megamenú | Clic | Muestra el nivel 3 con iconos y la flecha "‹" para volver (funcional) **[V]** |
| ROE-INT-003 | X del megamenú | Clic | Cierra el panel (funcional) **[V]** |
| ROE-INT-004 | Selector de división | Clic | Abre el modal "Select Website" (funcional) **[V]** |
| ROE-INT-005 | Lupa | Clic | Abre el overlay de búsqueda (funcional) **[V]** |
| ROE-INT-006 | "ES" | Clic | Despliega el panel de idioma con select y botón "Aplicar" (funcional) **[V]** |
| ROE-INT-007 | Enlaces de texto | Hover | Cambian de color y/o se subrayan (retroalimentación) **[V]** |
| ROE-INT-008 | Tarjeta de descarga | Hover | Aumenta la sombra (retroalimentación) **[V]** |
| ROE-INT-009 | Botón "Download" | Hover / clic | Se rellena de azul / abre el PDF en una pestaña nueva **[V]** |
| ROE-INT-010 | Imagen con "+" | Clic | Abre el lightbox PhotoSwipe (funcional) **[V]** |
| ROE-INT-011 | Lightbox | Esc / botón X / botón de pantalla completa | Cierra / cierra / activa la pantalla completa **[V]** |
| ROE-INT-012 | Pestaña de sobre | Clic | Carga y despliega el formulario; el chevron se invierte **[V]** |
| ROE-INT-013 | Campo del formulario | Foco | Borde azul claro y halo azul (retroalimentación) **[V]** |
| ROE-INT-014 | Pestañas laterales | Hover | Se deslizan hacia la izquierda y revelan el texto (retroalimentación) **[V]** |
| ROE-INT-015 | Pestañas laterales | Clic / toque | Navegan a la página de contacto o de newsletter **[V]** |
| ROE-INT-016 | Botón "volver arriba" | Clic | Vuelve al inicio de la página con desplazamiento animado **[V]** |
| ROE-INT-017 | Hamburguesa (móvil y tablet) | Toque | Abre el menú a pantalla completa; el icono cambia a X y el header muestra lupa, idioma y usuario **[V]** |
| ROE-INT-018 | Entrada del menú móvil | Toque | La entrada se resalta (fondo gris y texto azul) y se pasa al nivel siguiente con "‹ Back" (drill-down) **[V]** |
| ROE-INT-019 | Teclado | Esc en el lightbox | Cierra el visor **[V]**. La navegación completa con teclado no se verificó **[NV]** |

No hay interacciones de arrastrar, deslizar, movimiento del cursor ni gestos propios fuera de los que incluye PhotoSwipe **[V]**.

---

## 11. Diseño responsive

**Resoluciones inspeccionadas:** escritorio de 1440 × 900, tablet de 768 × 1024 (táctil) y móvil de 390 × 844 (iPhone 13).

| Elemento | Escritorio | Tablet | Móvil |
|---|---|---|---|
| Header | 68 px; menú horizontal completo y utilidades visibles | 68 px; selector, logo, "Industrial" y hamburguesa; el menú horizontal desaparece | Igual que tablet |
| Menú | Megamenú desplegable por clic | Panel a pantalla completa bajo el header **[V]** | Lista a pantalla completa con filas separadas por líneas grises y chevrones; drill-down con "‹ Back" **[V]** |
| Buscador / idioma / login | En el header | Dentro del header al abrir el menú **[A]** | Aparecen en el header solo con el menú abierto **[V]** |
| Hero | 532 px de alto con caja de título translúcida | 200 px; **sin caja de título** (el título y el texto se ocultan) **[V]** | 200 px; solo la imagen **[V]** |
| Breadcrumb | 1 línea | 1 línea | 3 líneas por salto de texto **[V]** |
| H1 | 38 px | 28 px **[V]** | 28 px **[V]** |
| Bloques de materiales | 3 columnas | 3 columnas más estrechas (226 px) **[V]** | 1 columna, apilados, cada uno con su propia altura **[V]** |
| Pirámide | 800 px | 482 px **[V]** | 360 px de ancho completo **[V]** |
| Galería | 4 columnas | 4 columnas (192 px) **[V]** | 1 columna; imagen a todo el ancho y texto debajo **[V]** |
| Tarjetas de descarga | 2 columnas; imagen a la izquierda | 2 columnas; texto más estrecho **[V]** | 1 columna; la imagen pasa arriba (348 × 170 px) **[V]** |
| Footer | 4 columnas | 2 columnas **[V]** | 1 columna (1.412 px de alto) **[V]** |
| Menú de servicio lateral | Visible | Visible | Visible **[V]** |
| Botón "volver arriba" | Visible tras el scroll | Visible | Oculto (`display: none`) **[V]** |
| Interacciones hover | Activas | Sin hover (táctil) | El toque en la pestaña de newsletter navega directamente **[V]** |
| Altura total | 3.462 px | 3.167 px | 5.544 px **[V]** |

---

## 12. Recursos gráficos y multimedia

| Recurso | Estilo y tratamiento | Ubicación y proporción |
|---|---|---|
| Fotografía del hero | Estudio, fondo gris claro, placas de colores en composición diagonal; foto limpia sin filtros **[A]** | Hero, imagen de fondo alineada a la derecha **[V]** |
| Fotos de galería (5) | Producto en estudio y fotos de planta industrial; marca de agua del escudo **[A]** | Galería, 3:2 aprox. (1200 × 800) **[V]** |
| Infografía SVG | Pirámide vectorial plana en tres azules, texto técnico pequeño y líneas guía **[V]** | Bajo los bloques, 2173 × 1284 en origen **[V]** |
| Miniaturas de PDF | Portadas de los catálogos (tabla técnica; portada azul con hexágonos) **[V]** | Tarjetas de descarga, formato vertical **[V]** |
| Foto del modal de división | Instalación industrial con tuberías sobre cielo azul **[V]** | Modal "Select Website" |
| Iconografía | SVG de línea fina en sprite, azul, gris o blanco **[V]** | Header, megamenú, menú de servicio, pestaña de sobre, redes sociales |
| Logotipo | Palabra "Röchling" en azul con la diéresis como puntos **[V]** | Header |

No hay videos, modelos 3D, texturas ni ilustraciones **[V]**.

---

## 13. Tecnologías relacionadas con el UX/UI

| Tecnología | Función visual o interactiva | Estado de verificación |
|---|---|---|
| Bootstrap 4 (CSS + JS) | Cuadrícula de 12 columnas, utilidades (`p-3`, `h-100`, `text-white`), botones `btn-outline-primary`, formularios y spinner | Verificado (clases y objeto global `bootstrap`) |
| jQuery 3.7.1 | Manejo de menús, overlays, toplink y pestañas | Verificado (`jQuery.fn.jquery`) |
| PhotoSwipe | Lightbox de imágenes | Verificado (objetos `PhotoSwipe`, `PhotoSwipeUI_Default` y clases `.pswp`) |
| CSS Transitions | Hover, sombras, paneles, pestañas laterales | Verificado (reglas `transition` en el CSS) |
| CSS `position: fixed` | Header, menú de servicio y toplink | Verificado |
| SVG (sprite de iconos + infografía) | Iconos e infografía de la pirámide | Verificado |
| Webfont EuclidSquare | Tipografía única | Verificado (`document.fonts`) |
| Slick (carrusel) | La fuente `slick` y las reglas `.slick-*` están en el CSS global, pero no hay ningún carrusel en esta página | Presente en el CSS global, sin uso en esta página |
| TYPO3 | Gestor de contenidos que genera la estructura de secciones (`ce-textpic`, `typo3temp`) | Verificado (rutas de archivos) |

No se detectaron GSAP, Lenis, Swiper, Three.js, WebGL, Lottie ni Barba.js **[V]**.

---

## 14. Propiedades visuales principales — Design tokens

| Propiedad | Valor identificado | Uso |
|---|---|---|
| Color primario | `#0064B3` | Títulos, enlaces, botones, formulario |
| Color primario oscuro | `#034067` | Bloque de materiales estándar |
| Color secundario | `#04BBEE` | Bloque de alto rendimiento, toplink, newsletter |
| Color de acento | `#6CC24A` | Pestaña "Contacto" |
| Hover de enlace | `#003967` | Enlaces azules en hover |
| Texto | `#212529` | Párrafos |
| Fondo | `#FDFDFD` | Página |
| Fondo de sección alterna | `#F1F1F1` | Franja de descargas |
| Familia tipográfica | `EuclidSquare`, sans-serif | Todo el sitio |
| Texto base | 16 px / 24 px, peso 400 | Párrafos y listas |
| H1 | 38 px / 53,2 px, peso 700 (28 px en móvil) | Título de página |
| Título del hero | 40 px / 48 px, peso 700 | Hero |
| H4 | 20 a 22 px, peso 700 | Bloques y tarjetas |
| Texto pequeño | 12 px / 18 px | Breadcrumb y legales |
| Botón | 14 px, `letter-spacing: 0.2px`, padding de 9,2 × 13,6 px | Botones de contorno |
| Altura del header | 68 px | Header fijo |
| Contenedor | 1200 px máx., padding lateral de 15 px | Contenido |
| Gutter | 30 px | Cuadrícula |
| Padding de sección | 40 / 50 / 80 px | Separación vertical |
| Border-radius | 0 (general); 4 px (inputs); 50 % (botón "+") | Componentes |
| Borde de tarjeta | 1 px `rgba(0,0,0,.1)` | Tarjetas de descarga |
| Borde de botón | 1 px `#0064B3` | Botones de contorno |
| Sombra base | `0 2px 2px rgba(0,0,0,.2)` | Header y tarjetas |
| Sombra en hover | `0 4px 20px rgba(0,0,0,.2)` | Tarjetas |
| Halo de foco | `0 0 0 3.2px rgba(0,100,179,.25)` | Inputs |
| Opacidad del hero | 0,7 sobre blanco | Caja de título |
| Opacidad del footer | 0,7 sobre `#4E575E` | Fondo del footer |
| Duración de transición | 0,15 s (botones) / 0,3 s (general) / 0,4 s (header) | Interacciones |

---

## 15. Catálogo de elementos de referencia

| ID | Elemento | Categoría | Ubicación | Descripción breve |
|---|---|---|---|---|
| ROE-SEC-001 | Header fijo de una fila | SEC | Superior | Selector de división, logo, menú, división y utilidades en 68 px |
| ROE-SEC-002 | Hero con caja translúcida | SEC | Tras el header | Foto de producto y caja blanca al 70 % con el título |
| ROE-SEC-003 | Breadcrumb | SEC | Bajo el hero | Ruta de 12 px con chevrones y el último elemento en azul |
| ROE-SEC-004 | Introducción centrada | SEC | Inicio del contenido | H1 azul y párrafo a 8 columnas |
| ROE-SEC-005 | Tres bloques de materiales | SEC | Contenido | Tres rectángulos en una escala de azules con listas blancas |
| ROE-SEC-006 | Infografía en pirámide | SEC | Contenido | SVG que clasifica los materiales, ampliable |
| ROE-SEC-007 | Galería con descripciones | SEC | Contenido | 5 fotos en 4 columnas con texto y botón "+" |
| ROE-SEC-008 | Franja de descargas | SEC | Antes del footer | Fondo gris con 2 tarjetas de PDF |
| ROE-SEC-009 | Formulario de contacto desplegable | SEC | Entre descargas y footer | Pestaña con sobre que despliega un formulario azul |
| ROE-SEC-010 | Footer de 4 columnas | SEC | Inferior | Mapa del sitio, redes y legales sobre gris |
| ROE-UI-001 | Selector de división + modal | UI | Header izquierdo | Botón azul que abre "Select Website" |
| ROE-UI-002 | Megamenú multinivel | UI | Bajo el header | Panel blanco con columnas, flechas y una X de cierre |
| ROE-UI-003 | Buscador en overlay | UI | Pantalla completa | Caja blanca sobre negro al 80 % |
| ROE-UI-004 | Panel de idioma | UI | Bajo el header | Panel gris con select y botón "Aplicar" |
| ROE-UI-005 | Bloque de color con lista | UI | Contenido | H4 y viñetas blancas sobre color sólido |
| ROE-UI-006 | Imagen ampliable + lightbox | UI | Pirámide y galería | Círculo "+" y visor PhotoSwipe |
| ROE-UI-007 | Tarjeta de descarga horizontal | UI | Franja gris | Miniatura, título, texto y botón |
| ROE-UI-008 | Botón de contorno | UI | Tarjetas | Borde azul que se rellena en hover |
| ROE-UI-009 | Menú de servicio lateral | UI | Borde derecho fijo | Pestaña verde "Contacto" y botón de newsletter deslizables |
| ROE-UI-010 | Botón "volver arriba" | UI | Abajo a la derecha | Cuadrado celeste con chevron |
| ROE-UI-011 | Pestaña de sobre | UI | Borde superior del footer | Activa el formulario |
| ROE-UI-012 | Breadcrumb | UI | Bajo el hero | Ruta de navegación |
| ROE-UI-013 | Port Login | UI | Header derecho | Icono de usuario con texto en 2 líneas |
| ROE-UI-014 | Iconografía de línea | UI | Global | Sprite SVG de iconos finos |
| ROE-ANI-001 | Cambio de color en hover | ANI | Enlaces y menú | Transición de color de 0,3 s |
| ROE-ANI-002 | Relleno de botón | ANI | Botones | De contorno a relleno azul |
| ROE-ANI-003 | Elevación de tarjeta | ANI | Tarjetas | La sombra crece en hover |
| ROE-ANI-004 | Pestaña deslizante | ANI | Menú de servicio | Desplazamiento lateral que revela texto |
| ROE-ANI-005 | Aparición del toplink | ANI | Esquina inferior | Fade in según el scroll |
| ROE-ANI-006 | Scroll animado al inicio | ANI | Página | Subida progresiva al pulsar el toplink |
| ROE-ANI-007 | Despliegue del panel de idioma | ANI | Bajo el header | Transición de altura que empuja el contenido |
| ROE-ANI-008 | Apertura del lightbox | ANI | Imágenes | Zoom y fundido de PhotoSwipe |
| ROE-ANI-009 | Overlay del buscador | ANI | Pantalla completa | Aparición de fondo oscuro y caja |
| ROE-ANI-010 | Spinner de carga | ANI | Formulario | Círculo giratorio |
| ROE-ANI-011 | Barra de entrada activa | ANI | Menú | Subrayado azul grueso |
| ROE-ANI-012 | Fundido del hero (declarado) | ANI | Hero | Transición declarada sin efecto visible |
| ROE-INT-001 | Abrir el megamenú por clic | INT | Header | Clic en una entrada con submenú |
| ROE-INT-002 | Navegar niveles del megamenú | INT | Megamenú | Flechas "›" y "‹" |
| ROE-INT-004 | Cambiar de división | INT | Header | Modal de divisiones |
| ROE-INT-010 | Ampliar imagen | INT | Galería | Lightbox |
| ROE-INT-012 | Desplegar el formulario | INT | Pestaña de sobre | Carga diferida con spinner |
| ROE-INT-013 | Foco en un campo | INT | Formulario | Borde y halo azules |
| ROE-INT-014 | Hover en las pestañas laterales | INT | Borde derecho | Deslizamiento |
| ROE-INT-016 | Volver arriba | INT | Toplink | Scroll animado |
| ROE-INT-017 | Abrir el menú móvil | INT | Header móvil | Hamburguesa → X |
| ROE-INT-018 | Drill-down móvil | INT | Menú móvil | Niveles con "‹ Back" |
| ROE-NAV-001 | Navegación global con megamenú | NAV | Header | 8 entradas, 3 niveles |
| ROE-NAV-002 | Navegación entre divisiones | NAV | Header | Modal "Select Website" |
| ROE-NAV-003 | Navegación persistente lateral | NAV | Borde derecho | Contacto y newsletter siempre visibles |
| ROE-NAV-004 | Menú móvil drill-down | NAV | Móvil | Lista a pantalla completa por niveles |
| ROE-VIS-001 | Fotografía de estudio de producto | VIS | Hero | Placas de colores sobre gris claro |
| ROE-VIS-002 | Marca de agua en fotos | VIS | Galería | Escudo translúcido centrado |
| ROE-VIS-003 | Escala cromática por categoría | VIS | Bloques y pirámide | Tres azules que codifican el nivel de material |
| ROE-VIS-004 | Infografía técnica plana | VIS | Pirámide | SVG con líneas guía y temperaturas |
| ROE-LAY-001 | Texto a 8 columnas centrado | LAY | Introducción y pirámide | `col-md-8 offset-md-2` |
| ROE-LAY-002 | Tres columnas de igual altura | LAY | Bloques | `col-md-4` + `h-100` |
| ROE-LAY-003 | Cuadrícula de 4 columnas | LAY | Galería | `col-md-3` con texto debajo |
| ROE-LAY-004 | Tarjeta 4/8 horizontal | LAY | Descargas | Imagen a 4/12 y texto a 8/12 |
| ROE-LAY-005 | Elemento sobre el borde entre secciones | LAY | Pestaña de sobre | Montado entre la franja gris y el footer |
| ROE-EFX-001 | Caja translúcida | EFX | Hero | Blanco al 70 % |
| ROE-EFX-002 | Sombra corta + sombra de elevación | EFX | Header y tarjetas | De 2 px a 20 px de difuminado |
| ROE-EFX-003 | Overlay oscuro | EFX | Buscador, modal y lightbox | Negro al 80–90 % |
| ROE-EFX-004 | Esquinas rectas | EFX | Global | Radio 0 en casi todo |
| ROE-TYP-001 | Sans-serif geométrica única | TYP | Global | EuclidSquare, de 300 a 700 |
| ROE-TYP-002 | Títulos azules en negrita | TYP | H1, hero y tarjetas | 38–40 px, peso 700 |
| ROE-TYP-003 | Capitalización de frase | TYP | Global | Sin mayúsculas forzadas |
| ROE-COL-001 | Azul de marca `#0064B3` | COL | Global | Color principal |
| ROE-COL-002 | Escala azul marino / azul / celeste | COL | Bloques | `#034067` / `#0064B3` / `#04BBEE` |
| ROE-COL-003 | Verde de contacto `#6CC24A` | COL | Pestaña lateral | Acento para el contacto |
| ROE-COL-004 | Footer gris translúcido | COL | Footer | `rgba(78,87,94,.7)` |
| ROE-RES-001 | Hero sin texto en tablet y móvil | RES | Hero | Solo la imagen, 200 px |
| ROE-RES-002 | Bloques apilados en móvil | RES | Bloques | 1 columna |
| ROE-RES-003 | Galería a 1 columna en móvil | RES | Galería | Imagen a todo el ancho |
| ROE-RES-004 | Tarjeta con imagen arriba en móvil | RES | Descargas | Cambio de horizontal a vertical |
| ROE-RES-005 | Footer de 4 → 2 → 1 columnas | RES | Footer | Según el dispositivo |
| ROE-RES-006 | Toplink oculto en móvil | RES | Flotantes | `display: none` |
| ROE-RES-007 | Utilidades dentro del menú móvil | RES | Header | Lupa, idioma y login con el menú abierto |

---

## 16. Referencias visuales

Todas las capturas son reales, tomadas con Chromium (Playwright), y están en `evidencias/`.

### Escritorio (1440 × 900)

| Captura | IDs relacionados |
|---|---|
| ![](evidencias/D00_escritorio_pagina_completa.png) `D00_escritorio_pagina_completa.png` | Vista general |
| `evidencias/D01_escritorio_viewport_inicial.png` | ROE-SEC-001, ROE-SEC-002, ROE-UI-009 |
| `evidencias/D02_scroll_abajo.png` · `evidencias/D03_scroll_arriba.png` | ROE-SEC-001 (header sin cambios), ROE-ANI-005 |
| `evidencias/D04_header.png` | ROE-SEC-001, ROE-UI-001, ROE-UI-013 |
| `evidencias/D05_hero.png` | ROE-SEC-002, ROE-EFX-001, ROE-VIS-001 |
| `evidencias/D06_breadcrumb.png` | ROE-SEC-003 |
| `evidencias/D07_intro_h1.png` | ROE-SEC-004, ROE-LAY-001, ROE-TYP-002 |
| `evidencias/D08_tres_columnas_materiales.png` | ROE-SEC-005, ROE-COL-002, ROE-LAY-002 |
| `evidencias/D09_piramide.png` | ROE-SEC-006, ROE-VIS-004 |
| `evidencias/D10_galeria_imagenes.png` | ROE-SEC-007, ROE-LAY-003, ROE-VIS-002 |
| `evidencias/D11_cajas_descarga.png` | ROE-SEC-008, ROE-UI-007, ROE-LAY-004 |
| `evidencias/D12_footer.png` | ROE-SEC-010, ROE-COL-004 |
| `evidencias/D13_boton_download_hover.png` | ROE-UI-008, ROE-ANI-002, ROE-ANI-003 |
| `evidencias/D14_imagezoom_hover.png` | ROE-UI-006 |
| `evidencias/D15_footer_link_hover.png` | ROE-ANI-001 |
| `evidencias/D16_servicio_contacto_hover.png` | ROE-UI-009, ROE-ANI-004 |
| `evidencias/D17_servicio_catalogo_hover.png` | ROE-UI-009, ROE-ANI-004, ROE-LAY-005 |
| `evidencias/D20_menu_productos_clic.png` | ROE-UI-002, ROE-INT-001, ROE-ANI-011 |
| `evidencias/D21_megamenu_hover_item.png` | ROE-UI-002, ROE-ANI-001 |
| `evidencias/D22_megamenu_nivel2.png` | ROE-UI-002, ROE-INT-002 |
| `evidencias/D23_selector_division.png` | ROE-UI-001, ROE-NAV-002, ROE-EFX-003 |
| `evidencias/D24_busqueda_overlay.png` | ROE-UI-003, ROE-ANI-009 |
| `evidencias/D25_selector_idioma.png` | ROE-UI-004, ROE-ANI-007 |
| `evidencias/D26_menu_hover_materiales.png` | ROE-ANI-001 |
| `evidencias/D27_lightbox_photoswipe.png` | ROE-UI-006, ROE-ANI-008 |
| `evidencias/D28_formulario_contacto_desplegado.png` | ROE-SEC-009, ROE-UI-011 |
| `evidencias/D29_formulario_contacto.png` | ROE-SEC-009 |
| `evidencias/D30_formulario_focus.png` | ROE-INT-013 |

### Tablet (768 × 1024)

| Captura | IDs relacionados |
|---|---|
| ![](evidencias/T_00_pagina_completa.png) `T_00_pagina_completa.png` | Vista general |
| `evidencias/T_01_viewport_inicial.png` | ROE-RES-001 |
| `evidencias/T_02_footer.png` | ROE-RES-005 |
| `evidencias/T_03_columnas_materiales.png` | ROE-SEC-005 |
| `evidencias/T_04_galeria.png` | ROE-SEC-007 |

### Móvil (390 × 844, iPhone 13)

| Captura | IDs relacionados |
|---|---|
| ![](evidencias/M_00_pagina_completa.png) `M_00_pagina_completa.png` | Vista general |
| `evidencias/M_01_viewport_inicial.png` | ROE-RES-001, ROE-UI-009 |
| `evidencias/M_02_footer.png` | ROE-RES-005 |
| `evidencias/M_03_columnas_materiales.png` | ROE-RES-002 |
| `evidencias/M_04_galeria.png` | ROE-RES-003 |
| `evidencias/M_05_menu_abierto.png` | ROE-NAV-004, ROE-INT-017, ROE-RES-007 |
| `evidencias/M_06_submenu_movil.png` | ROE-INT-018 |
| `evidencias/M_07_caja_descarga.png` | ROE-RES-004 |

---

## 17. Alcance del análisis

- **Página inspeccionada:** solo la URL de referencia. Los menús, el modal, el buscador, el idioma, el lightbox y el formulario se abrieron sin salir de ella. No se analizaron las páginas enlazadas.
- **Resoluciones:** escritorio de 1440 × 900, tablet de 768 × 1024 (emulación táctil) y móvil de 390 × 844 (iPhone 13).
- **Herramientas:** Chromium sin interfaz controlado con Playwright (capturas, hover, clic, toques, scroll, teclado) y lectura de CSS calculado y de reglas de hojas de estilo con JavaScript; descarga del HTML con curl.
- **No verificado:**
  - El fundido del contenido del hero (declarado en el CSS, pero no observable).
  - Si la barra azul del menú activo y la apertura del megamenú tienen animación propia.
  - El banner de cookies: existe en el HTML, pero no se mostró en las sesiones de prueba.
  - El funcionamiento del buscador con resultados (no se hizo ninguna búsqueda).
  - El envío del formulario (no se envió).
  - La navegación completa con teclado (Tab) y los estados de foco del menú.
  - El menú abierto en tablet no se capturó por separado.
- **Comprobación:** toda la información corresponde exclusivamente a la URL indicada y no se mezcló con otras referencias del proyecto.
