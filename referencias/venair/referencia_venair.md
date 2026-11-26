# Referencia UX/UI — Venair · Página de inicio en español

> Prefijo de identificadores: **VENAIR**
> Convención de verificación: **[V]** = verificado en el navegador, en el HTML/CSS de la página o con CSS calculado (`getComputedStyle`) · **[A]** = aproximación visual a partir de capturas · **[NV]** = no verificable en este análisis.

---

## 01. Información general

| Campo | Valor |
|---|---|
| Nombre de la página | Venair — "Venair: fabricante de mangueras y tubos de silicona" (título de la pestaña) **[V]** |
| URL de referencia | https://venair.com/es |
| Tipo de página web | Página de inicio (*home*) de un sitio corporativo B2B de un fabricante de mangueras de silicona. Maquetación propia con CSS a medida (clases `vn-*` con nombres en español), animaciones ligadas al scroll mediante variables CSS y JavaScript, y GSAP + ScrollTrigger cargados de forma diferida **[V]**. |
| Fecha de análisis | 26 de noviembre de 2026 |

---

## 02. Contenido

La página presenta a Venair, sus tres sectores de solución, sus cuatro servicios, la empresa (sede, cifras, clientes) y sus últimas noticias. Mide 11.676 px de alto en escritorio a 1440 px, 13.677 px en tablet a 820 px y 11.217 px en móvil a 390 px **[V]**.

Distribución del contenido, de arriba abajo:

1. **Preloader** (pantalla de carga) oscuro con el logotipo dibujado a lápiz; solo se muestra la primera vez en cada sesión del navegador **[V]**.
2. **Header** fijo semitransparente con logo, menú con megamenús, buscador, idioma, área de clientes y botón "Solicitar un presupuesto".
3. **Hero** con un video que transforma un boceto a lápiz de una manguera en U en un render fotorrealista; título "Fluid Solutions. / *Solid Performance.*", dos llamados a la acción y una cinta de noticias plegable.
4. **Soluciones**: texto introductorio y tres bloques de sector (High performance, Electric & Electronics, Life Science) con imagen mitad plano técnico, mitad fotografía.
5. **Escena de scroll** ("Creamos soluciones…"): sección anclada en la que un marco crece sobre una foto de las oficinas, se convierte en la letra "n" y luego en el logotipo completo.
6. **Experiencia**: título con palabra en cursiva serif y cuadrícula 2×2 de servicios con imagen, número, título, texto y enlace.
7. **Sobre nosotros**: collage de fotos de la sede que converge en una sola imagen a ancho completo, rótulo de dirección, título gigante en mayúsculas, texto, cita y tres cifras animadas.
8. **Logos de clientes** en una banda en movimiento continuo (*marquee*).
9. **Noticias**: cuatro tarjetas de artículo con esquinas muy redondeadas.
10. **Cierre** "Todo empieza *contigo*" con botón de contacto.
11. **Footer** oscuro con esquinas superiores redondeadas, que se descubre por debajo del contenido, y un logotipo gigante recortado en la parte inferior.
12. **Elemento persistente**: una línea vertical fina a la izquierda que se dibuja con el scroll y marca las secciones con pequeñas muescas.

**Tipos de contenido y recursos:** textos comerciales cortos (parte de la navegación y de los subsectores está en inglés dentro de la versión en español **[V]**), videos MP4 en bucle (hero, oficinas, despiece de manguera, capas de material, ensayo de presión) **[V]**, fotografías de producto, de aplicación industrial y de arquitectura, ilustraciones tipo plano técnico a lápiz, logotipos de clientes en SVG/PNG/WebP, iconos lineales en SVG y textura de grano de papel (ruido SVG) **[V]**.

---

## 03. Enfoque

**Enfoque principal: comercial‑corporativo con un fuerte componente editorial e inmersivo.** Secundarios: narrativo e interactivo.

Cómo se manifiesta en el diseño:

- **Editorial:** paleta de "papel y tinta" (fondos crema rosados, textos marrón casi negro, un único acento rojo ladrillo), combinación de una sans geométrica con palabras clave en serif cursiva, mucho espacio negativo, etiquetas pequeñas en mayúsculas espaciadas y filetes (líneas finas) como separadores.
- **Narrativo / storytelling visual:** un hilo conductor "del boceto al producto": el preloader dibuja el logotipo a lápiz, el video del hero pasa de boceto a render y las imágenes de sector mezclan plano técnico y fotografía. La sede se cuenta con una secuencia de scroll que va de collage a imagen única.
- **Inmersivo:** secciones ancladas al scroll (*scroll pinning*), expansiones de marco, zoom de imágenes y un footer que se descubre como una cortina.
- **Interactivo:** megamenús con contenido dinámico, tarjetas que revelan color al pasar el cursor, botón magnético, lente de vidrio sobre las noticias y contadores animados.
- **Comercial:** el header mantiene siempre visible "Solicitar un presupuesto"; el hero y el cierre llevan a reunión y contacto; los megamenús muestran producto nuevo, recursos y el número de productos relacionados.

---

## 04. Público objetivo

*(Inferencia basada en contenido, lenguaje y estructura.)*

Ingenieros, responsables de compras y directores técnicos de empresas industriales que necesitan mangueras y conductos de silicona a medida: automoción y alto rendimiento (refrigeración, turbo, aviación, ferroviario, naval, militar), electrónica y energía (pilas de combustible, electrolizadores, refrigeración de centros de datos) y ciencias de la vida (biotecnología, farmacia, alimentación, cosmética). Lo sugieren los subsectores listados, las normas citadas (ISO 9001, ISO 14001, IATF 16949, ISO 13485), los recursos técnicos (catálogos, certificados, validaciones, guías técnicas) y los logotipos de clientes (Audi, Coca‑Cola, Airbus, Novartis, Ballard, Nestlé). La oferta de 9 idiomas y la cifra de 104 países sugieren un público internacional.

---

## 05. Estructura de la página

### Árbol jerárquico

```
Página de inicio Venair (/es)
├── Preloader (VENAIR-SEC-001)
├── Header sticky (VENAIR-SEC-002)
│   ├── Logo
│   ├── Menú principal + megamenús (VENAIR-NAV-001 / VENAIR-UI-002)
│   ├── Buscador, idioma, área de clientes (VENAIR-UI-003/004/005)
│   └── CTA "Solicitar un presupuesto"
├── Línea lateral de progreso "spine" (VENAIR-UI-016) — persistente
├── #content
│   ├── Hero con video + cinta de noticias (VENAIR-SEC-003)
│   ├── Soluciones: intro + 3 sectores (VENAIR-SEC-004)
│   ├── Escena de scroll "Creamos soluciones…" (VENAIR-SEC-005)
│   ├── Experiencia: 4 servicios (VENAIR-SEC-006)
│   ├── Sobre nosotros: collage → imagen, cifras (VENAIR-SEC-007)
│   ├── Logos de clientes (VENAIR-SEC-008)
│   ├── Últimas noticias (VENAIR-SEC-009)
│   └── Cierre "Todo empieza contigo" (VENAIR-SEC-010)
└── Footer sticky revelado (VENAIR-SEC-011)
    ├── 4 columnas de enlaces y sede
    ├── Copyright + enlaces legales
    └── Logotipo gigante recortado
```

### VENAIR-SEC-001 · Preloader

- **Función:** pantalla de entrada de marca mientras carga la página.
- **Contenido:** fondo casi negro `#161011` con un halo radial suave, grano de papel y viñeta en los bordes; en el centro, el logotipo "venair" se dibuja con trazos de lápiz, rayado (*hatching*) y motas, entre dos líneas guía horizontales que cruzan la pantalla **[V]**.
- **Distribución:** capa fija a pantalla completa por encima de todo; el logotipo ocupa `min(62vw, 380px)` de ancho **[V]**.
- **Comportamiento:** los trazos se generan con JavaScript en cada visita (curvas "a pulso" con variación aleatoria); al final el logotipo pasa a tinta blanca sólida (`is-inking`), el dibujo se desvanece y la capa entera hace fundido de salida (`is-done`, 420 ms) **[V]**. Duró ≈2,5 s en la prueba **[A]**. Se guarda `vn-preloader=1` en `sessionStorage` para no repetirlo en la misma sesión, se omite con `prefers-reduced-motion` y tiene una retirada de seguridad a los 4 s **[V]**.
- Evidencias: `D03_preloader_*.png`.

### VENAIR-SEC-002 · Header

- **Función:** navegación global, búsqueda, idioma, acceso de clientes y conversión.
- **Contenido:** logo "venair"; enlaces Soluciones ▾, Servicios ▾, Productos, Recursos, Acerca de, Herramientas, Blog, Contacto; separador vertical; lupa; "ES ▾"; icono de usuario; botón oscuro "Solicitar un presupuesto" **[V]**.
- **Distribución:** barra de 68 px de alto **[V]** a todo el ancho, con relleno lateral de 40 px **[V]**. Logo y menú a la izquierda; utilidades y CTA a la derecha.
- **Características visuales:** fondo crema translúcido `rgba(247,243,242,.62)` con `backdrop-filter: blur(22px) saturate(1.8)` (efecto vidrio esmerilado) y sombra suave inferior **[V]**. Sobre fotografías el header toma el tono de lo que hay detrás (p. ej. azulado sobre el cielo de la sede) **[V en capturas]**.
- **Interacciones:** `position: sticky` **[V]**; tras empezar el scroll añade la clase `is-compact`, que reduce la altura a 54 px y escala el logo a 0,9 **[V]**. No se oculta al bajar ni reaparece al subir **[V]**. Bajo el ítem activo o con hover se desliza un indicador rojo de 2 px (VENAIR-ANI-005).

### VENAIR-SEC-003 · Hero

- **Función:** presentación de marca y llamados a la acción principales.
- **Contenido:** título en dos líneas, "Fluid Solutions." (sans, peso 500) y "*Solid Performance.*" (serif cursiva); botón oscuro "SOLICITAR UNA REUNIÓN →"; enlace subrayado "CONTACTO"; a la derecha, un video en bucle de una manguera en U **[V]**.
- **Distribución:** ocupa el primer viewport; texto alineado a la izquierda y centrado verticalmente (≈ x 63 px), video a sangre como fondo con la pieza en la mitad derecha **[V/A]**. En la esquina inferior izquierda, la cinta de noticias (VENAIR-UI-008).
- **Características visuales:** fondo gris claro neutro del propio video (tokens `--vn-campo-*` de `#a9a9a7` a `#d3d1cd`) **[V]**. El video `video-hero-transform-720.mp4` (1280×720, silenciado, en bucle) muestra un boceto de líneas que se rellena hasta un render blanco con terminales de acero grabados con "venair" **[V]**; tiene póster e imagen fija de respaldo **[V]**.
- **Interacciones:** entrada del texto con opacidad y desplazamiento **[V por transición CSS]**; la sección hero + soluciones está envuelta en un contenedor `vn-tide` con una variable de progreso de scroll `--vn-tide` **[V]** (su efecto visual concreto no se pudo aislar **[NV]**).

### VENAIR-SEC-004 · Soluciones

- **Función:** presentar los tres sectores de negocio.
- **Contenido:** etiqueta "● SOLUCIONES", párrafo grande introductorio y tres bloques numerados "01 / 02 / 03" con título (High performance, Electric & Electronics, Life Science), descripción truncada con "…", subsectores como enlaces (p. ej. Cooling systems, Railway, Marine) e imagen **[V]**.
- **Distribución:** bloques apilados a ancho de contenedor, separados por filetes horizontales; dentro de cada bloque, texto a la izquierda (~40 %) e imagen a la derecha (~60 %) que se funde hacia el fondo crema por su borde izquierdo **[A]**.
- **Características visuales:** la imagen es un montaje "plano + realidad": una versión en dibujo técnico a lápiz y otra fotográfica (`vn-sector__img--plan` y `--real`) **[V]**. Cada sector tiene su par de colores propio (`--sec-high-performance-*`, etc.) **[V]**.
- **Interacciones:** al pasar el cursor (o enfocar con teclado) el bloque activa `--vn-rev: 1`: la fotografía en color aparece sobre el plano, el fondo toma un tinte suave del color del sector y aparece un subrayado bajo el título **[V]**. Los textos entran con *scroll reveal*.

### VENAIR-SEC-005 · Escena de scroll "Creamos soluciones…" (`#about_home`, `vn-scrollmedia`)

- **Función:** transición narrativa de marca entre soluciones y servicios.
- **Contenido:** foto en escala de grises de la fachada de las oficinas, un marco oscuro central con guías tipo plano (círculo, líneas de corte), la letra "n" del logotipo, el logotipo completo "venair" en blanco sobre negro, un video de oficinas (`oficinas.mp4`, póster WebP) y la frase "Creamos soluciones de transferencia de fluidos que ayudan a las empresas líderes a realizar todas sus operaciones con precisión y fiabilidad." **[V]**
- **Distribución:** sección de ≈2.580 px de alto **[V]** con un escenario anclado al viewport mientras se recorre (*scroll pinning*); el texto aparece abajo a la izquierda con un punto rojo y un filete encima **[V en capturas]**.
- **Interacciones:** una variable `--vn-p` pasa de 0 a 1 entre ≈2.690 y ≈3.590 px de scroll **[V]**: el marco crece desde un rectángulo pequeño hasta casi todo el viewport, su contenido hace zoom y pasa por la "n" hasta mostrar el logotipo completo; después el panel se aclara y se encoge, y entra el texto. Ver VENAIR-ANI-010.

### VENAIR-SEC-006 · Experiencia (`#expertise_home`)

- **Función:** presentar los cuatro servicios.
- **Contenido:** etiqueta "● EXPERIENCIA"; título "La seguridad y la fiabilidad son la base de la *innovación*"; texto breve a la derecha; cuatro celdas: 01 Investigación y desarrollo de productos, 02 Fabricación personalizada, 03 Diseño y asistencia técnica, 04 Garantía de control de calidad; cada una con imagen, número, título, texto truncado y enlace "MÁS INFORMACIÓN →" **[V]**.
- **Distribución:** cabecera en dos columnas (título a la izquierda, texto a la derecha) y cuadrícula 2×2 separada por filetes verticales y horizontales **[V/A]**.
- **Características visuales:** imágenes rectangulares de producto (manguera con malla, pieza moldeada, render CAD sobre fondo oscuro, manguera "FLEXIP‑X" en banco de ensayo). Cada celda contiene además dos videos (`despiece-flexpure.mp4`, `material-capas-agua-bucle.mp4`, `ensayo-presion-flexip-bucle.mp4`) en un componente "banda" **[V]**; no se observó su reproducción **[NV]**.
- **Interacciones:** al pasar el cursor, el número y el enlace cambian al rojo de acento, el subrayado del enlace se vuelve rojo y la flecha se desplaza 4 px a la derecha **[V]**.

### VENAIR-SEC-007 · Sobre nosotros (`#about_us_home`)

- **Función:** presentar la empresa, la sede y las cifras.
- **Contenido:** seis fotos de la sede (entrada, vidrio curvo, fachada al anochecer, techo perforado, vestíbulo, pasillo) **[V]**; rótulo oscuro "CARRER DE LA CERDANYA, 26 / TERRASSA, SPAIN"; título "SOBRE NOSOTROS"; párrafo ("Respaldados por 40 años…"); cita en serif cursiva; enlace "SOBRE NOSOTROS →"; tres cifras: Empleados 450, Oficinas corporativas 30, Países 104 **[V]**.
- **Distribución:** primero una composición dispersa de fotos de distintos tamaños sobre fondo crema (asimétrica); después una sola foto a ancho completo; luego título gigante a la izquierda, texto desplazado a la columna central y fila de tres cifras alineadas a la derecha dentro de columnas con filete superior **[V en capturas]**.
- **Interacciones:** collage que converge y crece hasta una imagen única (VENAIR-ANI-011); contadores que suben desde 0 al entrar en pantalla (VENAIR-ANI-013).

### VENAIR-SEC-008 · Logos de clientes (`#tested_certified`)

- **Función:** prueba social.
- **Contenido:** frase "PROBADO, CERTIFICADO Y, SOBRE TODO, CON LA CONFIANZA DE LOS MEJORES" y seis logotipos (Audi, Coca‑Cola, Airbus, Novartis, Ballard, Nestlé), duplicados para el bucle **[V]**.
- **Distribución:** frase centrada; una fila de logos a sangre que sobrepasa el viewport **[V]**.
- **Interacciones:** desplazamiento horizontal infinito por animación CSS (`vn-logos-desfile`, 36,5 s, lineal) **[V]**; se pausa al pasar el cursor o al enfocar; el logo bajo el cursor pasa de gris atenuado a color completo **[V]**.

### VENAIR-SEC-009 · Últimas noticias (`#news_home_module`)

- **Función:** acceso al blog.
- **Contenido:** etiqueta "NUESTRAS ÚLTIMAS NOTICIAS", enlace "VER TODOS →", cuatro tarjetas con foto, pastilla "Artículos", título y extracto truncados **[V]**.
- **Distribución:** cabecera con filete inferior; cuatro columnas iguales en escritorio **[V]**.
- **Interacciones:** hover con zoom de imagen, título en rojo y una lente circular de vidrio con flecha (VENAIR-UI-015).

### VENAIR-SEC-010 · Cierre "Todo empieza contigo" (`#banner_contacto`)

- **Función:** CTA final antes del footer.
- **Contenido:** título "Todo empieza *contigo*", texto "Cuéntenos sus necesidades y crearemos la solución óptima para su empresa." y botón "CONTACTO →" **[V]**.
- **Distribución:** dos columnas: texto a la izquierda, botón a la derecha con un filete corto debajo **[V en capturas]**.
- **Interacciones:** el título entra con fundido, desenfoque y desplazamiento **[V]**; el botón es magnético (VENAIR-ANI-016) y en hover pasa de relleno oscuro a contorno **[V]**.

### VENAIR-SEC-011 · Footer (`#footer_venair`)

- **Función:** navegación secundaria, datos de la sede y avisos legales.
- **Contenido:** columnas SOLUCIONES (3 enlaces), ENLACES DE INTERÉS (Recursos, Acerca de, Carreras, Blog, FAQs, Contacto), RECURSOS (Casos de estudio, Catálogos, Certificados, Validaciones, Folletos, Guías Técnicas), SEDE CENTRAL, EUROPA (Venair Ibérica, SA, dirección, teléfono) y SÍGUENOS (LinkedIn); fila inferior con copyright y Política de privacidad, Aviso Legal, Política Cookies, Política Venair, Canal de denuncias; logotipo "venair" gigante cortado por el borde inferior **[V]**.
- **Distribución:** "caja" oscura `#1d1718` separada 13 px de los bordes laterales, con esquinas superiores de ≈32 px y relleno 108 px / 72 px **[V]**; cuatro columnas; logotipo a todo el ancho interior (≈1.270×155 px visibles) **[V]**.
- **Interacciones:** el footer es `position: sticky; bottom: 0; z-index: -1` **[V]**: queda fijo debajo y el contenido se desliza hacia arriba descubriéndolo (*footer reveal*). Enlaces grandes (20 px) en blanco cálido **[V]**.

---

## 06. UX — Experiencia de usuario

**Recorrido.** En la primera visita de la sesión aparece el preloader con el logotipo dibujado; luego el hero muestra la promesa de marca y un video que "construye" una manguera. Al bajar, la persona recorre: sectores (qué fabrican y para quién) → una escena de transición anclada con el logotipo → servicios → la sede contada como secuencia visual → cifras → clientes → noticias → invitación a contactar → footer que se descubre. Cada sección tiene una etiqueta pequeña con punto rojo que anuncia el tema.

**Sistema de navegación.**
- Escritorio: menú horizontal con dos megamenús (Soluciones y Servicios) y seis enlaces directos; buscador, idioma y área de clientes como iconos; CTA de presupuesto siempre visible **[V]**.
- Tablet y móvil: barra flotante con hamburguesa a la izquierda y logo centrado; el menú se abre como una hoja (*sheet*) con enlaces grandes, teléfono, "Resultados de búsqueda", "Área de clientes" y lista de idiomas **[V]**.
- Línea lateral ("spine") como indicador de progreso de lectura con muescas en cada sección **[V]**.

**Comportamiento de los menús.** Los megamenús se abren al pasar el cursor por "Soluciones" o "Servicios" (`aria-expanded` pasa a `true`) y se despliegan animando la altura (0,4 s) **[V]**. Panel a todo el ancho con cuatro zonas: columna lateral con las categorías (fondo rosado claro, la activa marcada con "›"), zona central que cambia según la categoría bajo el cursor (subsectores + "Nuevo producto" con imagen en Soluciones; imagen y descripción del servicio en Servicios), "Nuestras últimas noticias" con dos miniaturas, y columna "Recursos" con enlace rojo "Solicitar una reunión →" y el recuento "63 Productos relacionados · 13 Subsectores" **[V]**.

**Jerarquía de contenidos.** Etiqueta (mayúsculas pequeñas, gris) → título grande (sans 500 con una palabra en serif cursiva) → texto corto → enlace o botón. Las cifras y el título "SOBRE NOSOTROS" rompen la escala con tamaños muy grandes.

**Organización de las acciones.** Acción primaria: botón rectangular oscuro con texto en mayúsculas y flecha. Secundaria: enlace en mayúsculas con subrayado fino. Terciaria: enlaces "MÁS INFORMACIÓN →" y "VER TODOS →".

**Scroll.** Scroll nativo del navegador (no se detectó librería de *smooth scroll*) **[V]**. Hay dos tramos anclados (escena del logotipo y collage de la sede), revelados progresivos en casi todos los bloques, contadores, marquee y footer revelado.

**Interacciones de clic, hover y gestos.** Hover con cambio a rojo de acento y desplazamiento de flecha en enlaces; revelado de fotografía en sectores; lente de vidrio en noticias; botón magnético en el cierre. En móvil, deslizamiento horizontal de las tarjetas de servicios y de noticias (con *scroll snap* en noticias) **[V]**.

**Retroalimentación visual.** Indicador rojo bajo el ítem del menú, color rojo en el ítem activo del selector de idioma, cambios de relleno en botones, subrayados que se vuelven rojos, títulos de tarjeta que cambian de color.

**Transiciones entre páginas.** No se observaron transiciones animadas entre páginas **[NV]**; los enlaces navegan de forma convencional.

**Storytelling visual.** "Del plano al producto real": boceto → render en el hero; plano técnico → fotografía en los sectores; logotipo dibujado a lápiz en el preloader; guías de plano (círculo, cotas, marcas de registro) en la escena del logotipo y en el collage.

---

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual

- **Estética:** editorial‑técnica, cálida y sobria: "papel y tinta" con acento rojo ladrillo, con recursos de dibujo técnico (líneas de construcción, cotas, marcas de esquina) **[V/A]**.
- **Lenguaje gráfico:** filetes finos de 1 px, puntos rojos como marcadores, flechas lineales, números de sección "01 / 02 / 03" pequeños, marcas de esquina en marcos (en la escena del logotipo) **[V en capturas]**.
- **Formas:** predominan rectángulos de esquina recta (botones, imágenes, marcos); contrastan las tarjetas de noticias con radio ≈30 px, las pastillas totalmente redondeadas, la barra móvil con radio 16 px y la caja del footer con esquinas superiores redondeadas **[V]**.
- **Composición:** mayoritariamente asimétrica: texto a la izquierda e imagen a la derecha; título gigante desplazado respecto del texto; collage disperso.
- **Contraste:** alto en textos (marrón casi negro sobre crema) y en bloques oscuros (logotipo blanco sobre negro, footer). Tonos de gris cálidos en imágenes.
- **Espacio negativo:** abundante, sobre todo alrededor de títulos y cifras.
- **Profundidad:** vidrio esmerilado en el header, sombras suaves en tarjetas, lente de vidrio, footer por debajo del contenido.
- **Tratamiento de imágenes:** fotos de arquitectura y sectores desaturadas o en escala de grises que recuperan color en hover; fundidos de imagen hacia el fondo; fotos de producto sobre fondo blanco o gris.

### 7.2. Paleta de colores

Los valores de token proceden de las variables CSS (`:root`) **[V]**. Algunos colores calculados se expresan en OKLCH; su equivalente HEX se indica como aproximado.

| Color | Código HEX | Uso dentro de la interfaz |
|---|---|---|
| Papel (`--vn-papel`) | `#F7F3F2` (exacto); calculado `oklch(0.966 0.005 30.7)` | Fondo general de la página, header translúcido, texto de botones oscuros |
| Papel 2 (`--vn-papel-2`) | `#FDFBFB` (exacto) | Fondos más claros, campo de fotos |
| Rail (`--vn-rail`) | `#EDE5E4` (exacto) | Columna lateral del megamenú, fondos de tinte suave |
| Filete (`--vn-filete`) | `#E0D7D5` (exacto) | Líneas divisorias |
| Filete 2 (`--vn-filete-2`) | `#C9BEBC` (exacto) | Bordes y líneas más marcadas |
| Filete UI (`--vn-filete-ui`) | `#948987` (exacto) | Bordes de controles |
| Tinta 0 (`--vn-tinta-0`) | `#231B19` (exacto) | Títulos, fondo de botones primarios |
| Tinta 1 (`--vn-tinta-1`) | `#453A38` (exacto) | Texto del menú, botón de cabecera en hover, serif cursiva |
| Tinta 2 (`--vn-tinta-2`) | `#695D5B` (exacto) | Etiquetas, textos secundarios |
| Acento (`--vn-acento`) | `#C63F2D` (exacto) | Puntos marcadores, indicador del menú, hover de títulos y enlaces, idioma activo |
| Acento noche | `#DF4632` / `#DB5A47` (exactos) | Acento sobre fondos oscuros |
| Chips de subsector | `#9E503A` (exacto, `rgb(158,80,58)`) | Texto de los subsectores de "High performance" |
| Noche (`--vn-noche`) | `#0B0A09` (exacto) | Fondos muy oscuros |
| Footer | `#1D1718` (exacto, `rgb(29,23,24)`) | Caja del footer |
| Preloader | `#161011` (exacto) | Fondo del preloader |
| Texto sobre oscuro | `#F5F4F3` (exacto) | Enlaces y textos del footer |
| Campo hero | `#A9A9A7` → `#D3D1CD` (exactos, 4 tokens) | Grises del fondo del hero y transición a soluciones |
| Sector High performance | `#C6BAA8` / `#B85833` (exactos) | Tinte claro / fuerte del sector |
| Sector Electric & Electronics | `#AFBDB8` / `#395076` (exactos) | Tinte claro / fuerte del sector |
| Sector Life Science | `#A8F9C2` / `#4BB696` (exactos) | Tinte claro / fuerte del sector |
| Tarjeta de noticia | ≈ `#FCFAF9` fondo, ≈ `#CEC6C4` borde (aprox., de OKLCH) | Fondo y borde de tarjetas |
| Header translúcido | `rgba(247,243,242,.62)` (exacto) | Fondo del header con blur |

**Degradados:** radial en el preloader (halo blanco al 5 % y viñeta negra al 30 %) **[V]**; fundidos lineales de las imágenes de sector hacia el fondo y máscara de degradado en el catálogo (`--vn-cat-fundido`) **[V/A]**.

### 7.3. Tipografía

| Rol | Familia | Peso | Tamaño (escritorio 1440) | Otros |
|---|---|---|---|---|
| Títulos y texto general | **Roobert** (sans geométrica, alojada en el sitio) | 400 y 500 (únicas cargadas) | — | `Roobert, system-ui, sans-serif` **[V]** |
| Palabras de énfasis | **Times New Roman** (serif del sistema, cursiva) | 400 | ≈ igual al título que acompaña | "Solid Performance.", "innovación", "contigo" y la cita **[V]** |
| H1 hero (línea sans) | Roobert | 500 | 75 px / interlineado 1.0 | tracking −1,5 px **[V]** |
| Título de sector (H3) | Roobert | 500 | 46 px | tracking −1,15 px **[V]** |
| H2 Experiencia | Roobert | 500 | 56 px; la palabra serif 58 px | tracking −1,8 px **[V]** |
| H2 "SOBRE NOSOTROS" | Roobert | 400 | 98 px, mayúsculas | interlineado 0,92, tracking −2,4 px **[V]** |
| H2 Cierre | Roobert | 500 | 50 px | **[V]** |
| H3 servicio | Roobert | 500 | 22 px | tracking −0,4 px **[V]** |
| H3 tarjeta noticia | Roobert | 500 | ≈16 px | **[V]** |
| Etiquetas / eyebrows | Roobert | 400–500 | 10–14 px, mayúsculas | tracking 0,06–0,16 em (0,84–1,92 px) **[V]** |
| Menú | Roobert | 400 | 16 px | **[V]** |
| Botones | Roobert | 400 | 13 px, mayúsculas | tracking 1,04 px (0,08 em) **[V]** |
| Botón de cabecera | Roobert | 500 | 13,5 px, minúsculas | **[V]** |
| Enlaces del footer | Roobert | 400 | 20 px | tracking −0,24 px **[V]** |
| Cifras | Roobert | 400 | ≈90 px escritorio **[A]**; 65,6 px tablet; 35 px móvil **[V]** | |

- **Alineación:** izquierda en casi todo; frase de logos centrada; cifras alineadas a la derecha en su columna **[A]**.
- **Mayúsculas:** etiquetas, botones, enlaces secundarios y "SOBRE NOSOTROS"; el resto en tipo frase.
- **Jerarquía:** títulos grandes con tracking negativo frente a etiquetas diminutas con tracking positivo; contraste sans/serif dentro del mismo título.

### 7.4. Layout y composición

- **Relleno lateral global:** `--vn-pad: clamp(20px, 4.4vw, 64px)` → 63 px a 1440 **[V]**.
- **Contenedores:** ancho máximo 1400 px en varios módulos (`--vn-mp-medida`, `--vn-cf-marco`) **[V]**; el contenedor general es `container-fluid` (Bootstrap) **[V]**.
- **Columnas:** soluciones 2 columnas (texto/imagen); experiencia cabecera 2 columnas + cuadrícula 2×2; cifras 3 columnas; noticias 4 columnas; footer 4 columnas; megamenú 4 zonas (rail de 316 px) **[V]**.
- **Secciones a pantalla completa:** hero (primer viewport), escena del logotipo y foto de la sede a ancho completo.
- **Elementos fijos o sticky:** header sticky; escenario anclado en la escena del logotipo y en el collage; footer sticky por debajo; línea lateral absoluta a lo largo del contenido.
- **Superposiciones:** texto del hero sobre el video; rótulo de dirección sobre la foto; pastilla y lente sobre la imagen de la tarjeta; header translúcido sobre el contenido.
- **Espaciados recurrentes:** escala del header 4/8/12/16/20/24/32/36/40/48 px **[V]**; botones 15 × 26 px **[V]**.
- **Asimetría:** la mayoría de bloques son asimétricos; la cuadrícula de servicios y noticias es simétrica.

### 7.5. Tratamientos y efectos visuales

| Efecto | Dónde | Descripción |
|---|---|---|
| Glassmorphism (vidrio esmerilado) | Header | `blur(22px) saturate(1.8)` sobre crema al 62 % **[V]** |
| Vidrio líquido con refracción | Pastilla "Artículos" y lente de las noticias | Componente `vn-glass` con capas de refracción, tinte y bisel; filtros SVG `feTurbulence` + `feDisplacementMap` para deformar lo que hay detrás **[V]** |
| Grain / ruido | Preloader | Mosaico SVG de ruido fractal de 150 px al 7,5 % **[V]** |
| Viñeta y halo radial | Preloader | Degradados radiales **[V]** |
| Desenfoque de entrada | Títulos y bloques | `filter: blur(8px)` → 0 al revelarse (`--vn-desenfoque`) **[V]** |
| Máscara / recorte | Imágenes que se revelan | `clip-path: inset()` que se abre **[V]** |
| Escala de grises → color | Sectores, logos, foto de oficinas | Filtros e imágenes alternativas **[V]** |
| Sombras en capas | Tarjetas de noticias y recursos | p. ej. `0 2px 4px rgba(35,27,25,.07), 0 26px 52px -22px rgba(35,27,25,.22)` **[V]** |
| Bordes redondeados | Tarjetas noticia ≈30 px, footer ≈32 px, barra móvil 16 px, pastillas 9999 px **[V]** |
| Marcas de plano | Escena del logotipo | Marcas de esquina, círculo y líneas guía **[V en capturas]** |

---

## 08. Componentes UI

### VENAIR-UI-001 · Navbar de escritorio
- **Ubicación:** parte superior, sticky. **Función:** navegación global.
- **Apariencia:** barra crema translúcida con blur, logo, 8 enlaces, utilidades y CTA oscuro **[V]**.
- **Estados:** hover con indicador rojo deslizante; ítem con megamenú abierto con chevron invertido; modo compacto al hacer scroll (54 px) **[V]**.

### VENAIR-UI-002 · Megamenú
- **Ubicación:** bajo el header, a todo el ancho. **Función:** navegación por sectores y servicios.
- **Elementos:** rail lateral de categorías + enlace "All products →" / "Ver todos →"; zona dinámica (subsectores, nuevo producto con imagen, o servicio con imagen y texto); dos noticias; columna "Recursos" con enlaces separados por filetes, CTA rojo y recuento de productos **[V]**.
- **Comportamiento:** abre con hover; la zona central cambia según la categoría bajo el cursor; despliegue animando la altura; fondo de página oscurecido **[V/A]**.

### VENAIR-UI-003 · Buscador en línea
- **Ubicación:** header. **Función:** búsqueda.
- **Apariencia:** al pulsar la lupa, un campo con borde oscuro y lupa interior sustituye a la parte derecha del menú, con botón "×" **[V]**.
- **Comportamiento:** foco inmediato al abrir; cierra con "×" o Escape **[V]**. No se observaron sugerencias en vivo al escribir "silicona" **[V]**; la página de resultados no se inspeccionó **[NV]**.

### VENAIR-UI-004 · Selector de idioma
- **Ubicación:** header ("ES ▾"). **Apariencia:** lista desplegable blanca con sombra con 9 idiomas (Castellano, English, Deutsch, Italiano, Français, 中文, Català, Português, Türkçe); el activo en rojo **[V]**.

### VENAIR-UI-005 · Icono de área de clientes
- Icono lineal de usuario en el header; en móvil aparece como "Área de clientes" **[V]**. No se siguió el enlace **[NV]**.

### VENAIR-UI-006 · Botón primario
- **Apariencia:** rectángulo sin radio, fondo `#231B19`, texto crema 13 px en mayúsculas con tracking, flecha lineal a la derecha; relleno 15 × 26 px **[V]**.
- **Estados:** hover → fondo transparente con contorno oscuro y texto oscuro (de relleno a contorno) **[V]**. La versión del cierre es magnética.

### VENAIR-UI-007 · Enlace subrayado
- Texto en mayúsculas con línea fina debajo ("CONTACTO", "MÁS INFORMACIÓN →", "SOBRE NOSOTROS →"); en hover la línea y el texto pasan a rojo, y la flecha se desplaza 4 px **[V]**.

### VENAIR-UI-008 · Cinta de noticias plegable (ticker)
- **Ubicación:** esquina inferior izquierda del hero. **Apariencia:** barra crema de 42 px con etiqueta "NUESTRAS ÚLTIMAS NOTICIAS", separador vertical, titular truncado con "…", flecha y botón "‹" **[V]**.
- **Comportamiento:** el botón la pliega hasta una pestaña de 40 px con "›" (`is-collapsed`) **[V]**. En la prueba solo había una noticia en la cinta **[V]**.

### VENAIR-UI-009 · Bloque de sector
- Número, título, descripción, chips de subsectores e imagen plano/foto; hover revela la foto a color, tiñe el fondo y subraya el título **[V]**.

### VENAIR-UI-010 · Chips de subsector
- Enlaces de 13 px con color del sector, separados por filetes verticales finos, en dos líneas **[V]**.

### VENAIR-UI-011 · Celda de servicio
- Imagen rectangular, número pequeño, título 22 px, texto truncado, enlace con flecha; hover a rojo de acento **[V]**.

### VENAIR-UI-012 · Rótulo de dirección
- Etiqueta rectangular oscura con texto blanco en mayúsculas en dos líneas, con una pestaña superior más pequeña, sobre la foto de la sede **[V en capturas]**.

### VENAIR-UI-013 · Cifras animadas
- Etiqueta pequeña en mayúsculas arriba a la izquierda, número grande abajo a la derecha, columnas con filete superior y separadores verticales; los números cuentan hacia arriba (`data-vn-contar`) **[V]**.

### VENAIR-UI-014 · Marquee de logos
- Fila infinita de logotipos en gris; pausa y color completo en hover **[V]**.

### VENAIR-UI-015 · Tarjeta de noticia con vidrio
- **Apariencia:** tarjeta de esquinas ≈30 px, borde fino, sombra en capas; foto arriba con una pastilla de vidrio "Artículos"; título 16 px y extracto **[V]**.
- **Estados:** hover → foto con ligero zoom (escala 1,05), título en rojo y una lente circular de vidrio (≈47 px, filtro de distorsión SVG) con una flecha que aparece sobre la imagen y sigue al cursor **[V/A]**.

### VENAIR-UI-016 · Línea lateral de progreso ("spine")
- Línea vertical de 1 px a la izquierda del contenido (desde ≈832 px hasta el final), con raíl, trazo dibujado, cabeza y muescas en el inicio de cada sección; la variable `--vn-scroll` controla cuánto está dibujada **[V]**. Oculta en tablet y móvil **[V]**.

### VENAIR-UI-017 · Caja del footer con logotipo gigante
- Bloque oscuro de esquinas superiores redondeadas, cuatro columnas, fila legal y logotipo cortado por el borde inferior **[V]**.

### VENAIR-UI-018 · Hamburguesa y hoja de menú (tablet/móvil)
- **Barra:** tarjeta flotante a 12 px de los bordes, 68 px de alto, radio 16 px, sombra suave con brillo interior **[V]**; hamburguesa de 40×40 px a la izquierda y logo centrado.
- **Hoja:** al pulsar, la barra se convierte en un panel crema redondeado con "×", enlaces de 2 líneas de tamaño grande (All products, Soluciones, Servicios, Recursos, Acerca de, Herramientas, Blog, Contacto), filete, y dos columnas inferiores: teléfono / resultados de búsqueda / área de clientes, y la lista de idiomas **[V]**.

### VENAIR-UI-019 · Etiqueta con punto rojo (eyebrow)
- Punto rojo + texto pequeño en mayúsculas gris ("● SOLUCIONES", "● EXPERIENCIA") que abre cada sección **[V]**.

### VENAIR-UI-020 · Preloader de logotipo dibujado
- Ver VENAIR-SEC-001 **[V]**.

### VENAIR-UI-021 · Iconos
- Iconos lineales finos en SVG: lupa, usuario, chevrons, flechas "→", "‹ ›", "×" **[V]**.

---

## 09. Animaciones y Motion Design

Tokens de movimiento declarados en CSS **[V]**: duraciones `.18s` (micro), `.26s` (UI), `.7s` (revelado), `1.05s` (texto), `1.2s` (escena); escalonado entre elementos de 80 ms; curvas de entrada `cubic-bezier(.16,1,.3,1)` y de UI `cubic-bezier(.4,0,.2,1)`.

| ID | Animación | Ubicación | Activación | Descripción del movimiento |
|---|---|---|---|---|
| VENAIR-ANI-001 | Preloader de dibujo a lápiz (*SVG line drawing* + fade out) | Pantalla completa | Carga (1.ª vez por sesión) | Trazos y rayado aparecen formando "venair"; se entinta en blanco, el dibujo se desvanece, el logo se asienta y la capa hace fundido **[V]** |
| VENAIR-ANI-002 | Video boceto → render | Hero | Automático, en bucle | Líneas de construcción de una manguera en U que se rellenan hasta un render fotorrealista **[V]** |
| VENAIR-ANI-003 | Entrada del título | Hero, cierre y títulos | Carga / entrada en pantalla | Opacidad 0→1, desplazamiento y desenfoque 8 px→0 (*fade + blur in*) **[V]** |
| VENAIR-ANI-004 | Header compacto | Header | Scroll | La barra pasa de 68 a 54 px y el logo escala a 0,9 **[V]** |
| VENAIR-ANI-005 | Indicador deslizante | Menú | Hover | Barra roja de 2 px se desliza bajo el ítem (transición de `transform` 0,34 s) **[V]** |
| VENAIR-ANI-006 | Despliegue del megamenú | Header | Hover | El panel crece en altura (0,4 s) y el contenido aparece **[V]** |
| VENAIR-ANI-007 | Línea de progreso dibujada (*scroll progress*) | Lateral izquierdo | Scroll | La línea se dibuja hacia abajo según el avance de la página **[V]** |
| VENAIR-ANI-008 | Revelado plano → foto | Sectores | Hover / foco | La fotografía a color aparece sobre el plano técnico y el fondo se tiñe **[V]** |
| VENAIR-ANI-009 | Galería de sectores escalonada | Soluciones | Entrada en pantalla | Bloques con revelado progresivo (`data-vn-revelado`, `data-vn-grupo`) **[V]**; detalle visual **[A]** |
| VENAIR-ANI-010 | Expansión de marco anclada (*scroll pinning* + *scroll‑driven zoom*) | Escena "Creamos soluciones…" | Scroll | Ver párrafo abajo **[V]** |
| VENAIR-ANI-011 | Collage que converge (*scroll‑driven zoom / montage*) | Sobre nosotros | Scroll | Seis fotos dispersas en planos de distinta escala (`data-vn-escala` 4–5,5) se desplazan y una crece hasta ocupar el ancho **[V]** |
| VENAIR-ANI-012 | Scroll reveal general | Casi todas las secciones | Entrada en pantalla (IntersectionObserver) | Clase `vn-in`: opacidad, desenfoque y desplazamiento a su estado final; en imágenes, `clip-path` que se abre y escala que vuelve a 1; filetes que crecen con `scaleX` **[V]** |
| VENAIR-ANI-013 | Contadores (*count up*) | Cifras | Entrada en pantalla | Los números suben hasta 450, 30 y 104 **[V]** |
| VENAIR-ANI-014 | Marquee | Logos | Continuo | Desplazamiento horizontal lineal infinito (36,5 s por ciclo) **[V]** |
| VENAIR-ANI-015 | Hover de tarjeta con lente | Noticias | Hover | Zoom de foto, título en rojo y lente de vidrio con flecha **[V]** |
| VENAIR-ANI-016 | Botón magnético (*magnetic button*) | Cierre | Movimiento del cursor cerca | El botón se desplaza hacia el cursor (p. ej. −16 px, −4,7 px) mediante variables `--vn-iman-x/y` y vuelve con una curva elástica **[V]** |
| VENAIR-ANI-017 | Flecha que avanza | Enlaces con flecha | Hover | La flecha se traslada 4 px a la derecha **[V]** |
| VENAIR-ANI-018 | Footer revelado (*footer reveal / curtain*) | Footer | Scroll final | El contenido se aparta hacia arriba y descubre el footer fijo debajo **[V]** |
| VENAIR-ANI-019 | Plegado de la cinta de noticias | Hero | Clic | La cinta se recoge hasta una pestaña **[V]** |
| VENAIR-ANI-020 | Planos con parallax | Escenas con `data-vn-velocidad`, `data-vn-plano` | Scroll | Capas que avanzan a distinta velocidad (`--vn-plano-*` de −80 a 840 px) **[V en código]**, efecto visual **[A]** |
| VENAIR-ANI-021 | Botón relleno → contorno | Botones primarios | Hover | El fondo oscuro se vuelve transparente y aparece el contorno (0,26 s) **[V]** |
| VENAIR-ANI-022 | Videos de servicio | Celdas de experiencia | NV | Hay videos de despiece y ensayo preparados para reproducirse; no se vio la reproducción **[NV]** |

**VENAIR-ANI-010 en detalle.** Al llegar a la sección, el escenario queda anclado. Sobre una foto en grises de la fachada aparece un rectángulo oscuro pequeño con un círculo punteado (como una vista de plano). Al seguir bajando el marco crece; dentro, el círculo y las guías se definen y aparece la letra "n" del logotipo a gran escala; el encuadre retrocede hasta mostrar "venair" completo en blanco sobre negro y el panel ocupa casi todo el viewport. Después el panel se vuelve claro, sube y se encoge mientras entra, abajo a la izquierda, la frase con punto rojo y filete, acompañada de un dibujo a lápiz de un tubo. El progreso lo marca `--vn-p` (0 → 1 entre ≈2.690 y ≈3.590 px).

**VENAIR-ANI-011 en detalle.** Tras los servicios aparecen varias fotos de la sede repartidas por la pantalla con distintos tamaños. Al bajar se desplazan y una de ellas (fachada al anochecer) crece mientras las demás salen de cuadro, con el rótulo de dirección fijo abajo a la izquierda. La foto termina a ancho completo y queda como cabecera de "SOBRE NOSOTROS".

---

## 10. Interacciones

| ID | Elemento | Acción del usuario | Respuesta de la interfaz |
|---|---|---|---|
| VENAIR-INT-001 | Ítem "Soluciones" / "Servicios" | Hover | Abre el megamenú, rota el chevron, indicador rojo bajo el ítem **[V]** (funcional) |
| VENAIR-INT-002 | Categoría del rail del megamenú | Hover | Cambia la zona central (subsectores y producto nuevo) y marca la categoría con "›" **[V]** (funcional) |
| VENAIR-INT-003 | Resto de ítems del menú | Hover | Indicador rojo deslizante **[V]** (decorativa) |
| VENAIR-INT-004 | Lupa | Clic | Abre el campo de búsqueda en el header; "×" o Escape cierran **[V]** (funcional) |
| VENAIR-INT-005 | "ES ▾" | Clic | Abre la lista de 9 idiomas **[V]** (funcional) |
| VENAIR-INT-006 | Botones primarios | Hover | Relleno → contorno **[V]** (funcional) |
| VENAIR-INT-007 | Enlaces subrayados con flecha | Hover | Subrayado y texto en rojo; flecha avanza **[V]** |
| VENAIR-INT-008 | Botón "‹" de la cinta | Clic | Pliega la cinta a una pestaña; "›" la despliega **[V]** (funcional) |
| VENAIR-INT-009 | Bloque de sector | Hover / foco | Revela la foto a color y tiñe el fondo **[V]** |
| VENAIR-INT-010 | Celda de servicio | Hover / foco | Número y enlace en rojo, flecha avanza **[V]** |
| VENAIR-INT-011 | Página | Scroll | Header compacto, línea lateral, revelados, escenas ancladas, contadores, footer revelado **[V]** |
| VENAIR-INT-012 | Fila de logos | Hover / foco | Pausa el marquee y colorea el logo **[V]** |
| VENAIR-INT-013 | Tarjeta de noticia | Hover / movimiento del cursor | Zoom, título rojo, lente que sigue el cursor **[V/A]** |
| VENAIR-INT-014 | Botón "CONTACTO" del cierre | Movimiento del cursor cerca | Atracción magnética hacia el cursor **[V]** (decorativa) |
| VENAIR-INT-015 | Hamburguesa (tablet/móvil) | Toque | Abre la hoja de menú; "×" la cierra **[V]** (funcional) |
| VENAIR-INT-016 | Servicios y noticias (móvil) | Deslizar horizontal | Desplaza las tarjetas; noticias con *scroll snap* obligatorio **[V]** |
| VENAIR-INT-017 | Teclado | Tab / foco | Los estados de hover de sectores, servicios y logos también se activan con `:focus-within` / `:focus-visible` **[V en CSS]** |

---

## 11. Diseño responsive

Resoluciones inspeccionadas: **escritorio 1440×900**, **tablet 820×1180** y **móvil 390×844** (emulación táctil en Chromium) **[V]**.

| Elemento | Escritorio | Tablet | Móvil |
|---|---|---|---|
| Header | Barra a todo el ancho, 68→54 px, menú completo y CTA | Tarjeta flotante a 12 px de los bordes con hamburguesa y logo centrado; menú y CTA ocultos **[V]** | Igual que tablet, 366 px de ancho, radio 16 px **[V]** |
| Menú | Megamenús por hover | Hoja desplegable con enlaces grandes e idiomas **[V]** | Igual **[V]** |
| Hero | Texto a la izquierda, video a la derecha; H1 75 px | Texto arriba, video debajo; línea serif 56 px **[V]** | Texto arriba, pieza abajo; H1 40 px, serif 39 px; CTA y "CONTACTO" apilados **[V]** |
| Cinta de noticias | 495 px | 677 px, titular completo **[V]** | A todo el ancho (370 px) **[V]** |
| Línea lateral | Visible | Oculta **[V]** | Oculta **[V]** |
| Sectores | Texto + imagen en fila | Texto + imagen en fila más compacta; título 28 px **[V]** | Apilado: texto arriba, imagen abajo; título 28 px **[V]** |
| Escena del logotipo | Anclada, marco grande | Anclada, marco proporcional **[V en capturas]** | Anclada, marco más pequeño **[V en capturas]** |
| Servicios | Cuadrícula 2×2 | Cuadrícula 2×2 (374 px por columna) **[V]** | Fila horizontal deslizable (1.188 px de ancho de desplazamiento) **[V]** |
| Collage sede | Disperso | Disperso, se reordena **[A]** | Fotos más pequeñas; rótulo abajo **[V en capturas]** |
| "SOBRE NOSOTROS" | 98 px | 56 px **[V]** | 42 px, en dos líneas **[V]** |
| Cifras | 3 columnas grandes | 3 columnas (65,6 px) **[V]** | 3 columnas estrechas (35 px) **[V]** |
| Noticias | 4 columnas | 2 columnas **[V]** | Carrusel horizontal con *scroll snap* **[V]** |
| Cierre | 2 columnas, H2 50 px | 2 columnas **[A]** | Apilado, H2 30 px **[V]** |
| Footer | 4 columnas | 2 columnas **[V en capturas]** | 2 columnas y legales en varias líneas **[V en capturas]** |
| Interacciones hover | Sí | Sustituidas por toque; la tablet emulada mostró los sectores con la foto a color **[A]** | Igual |

---

## 12. Recursos gráficos y multimedia

- **Videos MP4 (silenciados):** hero boceto→render (1280×720, bucle, póster JPG e imagen fija), oficinas (bucle, póster WebP), despiece de manguera Flexpure, capas de material con agua, ensayo de presión FLEXIP **[V]**.
- **Fotografía de producto:** mangueras con refuerzo y malla, pieza moldeada con varias salidas, manguera "vena® FLEXIP‑X" en banco de ensayo, mangueras de colores en el megamenú; sobre fondo blanco o gris neutro **[V]**.
- **Fotografía industrial de sector:** motor con conductos, módulos de electrolizador, maquinaria de proceso; combinadas con su versión dibujada (plano a lápiz) en formato horizontal ≈16:10 (979×612) **[V]**.
- **Fotografía de arquitectura:** sede en Terrassa (fachada con vidrio curvo, entrada, vestíbulo, techo perforado, pasillo), en varios tamaños (500–2000 px) **[V]**.
- **Ilustración técnica:** bocetos a lápiz de mangueras y tubos (fondos de la escena del logotipo y de la sección de experiencia), render CAD con cotas sobre fondo oscuro **[V en capturas]**.
- **Logotipos de clientes:** SVG, PNG y WebP, tratados en gris **[V]**.
- **SVG:** logotipo, iconos, preloader generado con JavaScript, filtros de vidrio y ruido **[V]**.
- **Texturas:** grano de papel en el preloader **[V]**.
- **Imágenes de noticias:** fotos cuadradas‑apaisadas con fundido inferior hacia el blanco de la tarjeta **[A]**.

---

## 13. Tecnologías relacionadas con el UX/UI

| Tecnología | Función visual o interactiva | Estado de verificación |
|---|---|---|
| CSS propio con variables (`--vn-*`) | Tokens de color, movimiento, espaciado; progreso de scroll expuesto como variables (`--vn-p`, `--vn-sp`, `--vn-scroll`, `--vn-tide`) | Verificado |
| GSAP + ScrollTrigger | Cargados de forma diferida desde el bundle principal y registrados juntos; probable motor de las escenas ancladas | Verificado (presencia); uso concreto en cada escena **NV** |
| IntersectionObserver | Revelados al entrar en pantalla, contadores, activación del marquee | Verificado (presencia en el bundle y clases `vn-in`, `is-armed`) |
| CSS Animations (`@keyframes`) | Marquee `vn-logos-desfile`, preloader `vn-in` / `vn-settle` | Verificado |
| CSS Transitions | Hover de botones, enlaces, indicador, megamenú | Verificado |
| CSS Grid y Flexbox | Cuadrículas de servicios, noticias, sectores; barras | Verificado |
| `position: sticky` | Header y footer revelado | Verificado |
| `backdrop-filter` | Vidrio del header | Verificado |
| Filtros SVG (`feTurbulence`, `feDisplacementMap`) | Distorsión del vidrio líquido y grano de papel | Verificado |
| SVG generado por JavaScript | Dibujo del preloader | Verificado |
| `clip-path` | Revelado de imágenes | Verificado |
| CSS Scroll Snap | Carrusel de noticias en móvil | Verificado |
| HTML5 `<video>` | Videos de hero, escena y servicios | Verificado |
| `sessionStorage` | Preloader una sola vez por sesión | Verificado |
| `prefers-reduced-motion` | Omite el preloader | Verificado |
| Colores OKLCH | Valores calculados de fondos y textos | Verificado |
| Bootstrap 4 (CSS) | `container-fluid`, `row`, variables `--breakpoint-*` | Verificado (presencia) |
| Tailwind CSS | Variables `--tw-*` en la hoja de estilos | Verificado (presencia); peso en la home **NV** |
| Swiper | Incluido en el bundle y CSS | Presente en el bundle; no usado en la home **[V]** |
| Video.js | CSS incluido | Presente en el CSS; no usado en la home **[V]** |
| Livewire (Laravel) | Componentes dinámicos del sitio | Presente en el bundle; efecto visual en la home **NV** |
| vanilla‑cookieconsent | Variables `--cc-*` para el banner de cookies | Presente en el CSS; el banner no apareció en la prueba **NV** |

No se detectaron Lenis, Locomotive, Three.js, WebGL, Lottie ni Barba.js **[V]**.

---

## 14. Propiedades visuales principales — Design tokens

| Propiedad | Valor identificado | Uso |
|---|---|---|
| Color fondo | `#F7F3F2` | Página |
| Color tinta | `#231B19` / `#453A38` / `#695D5B` | Títulos / texto / secundario |
| Color acento | `#C63F2D` | Marcadores, hover, indicador |
| Color filetes | `#E0D7D5`, `#C9BEBC`, `#948987` | Divisores, bordes |
| Fondo oscuro | `#1D1718`, `#161011`, `#0B0A09` | Footer, preloader, paneles |
| Familia sans | `Roobert, system-ui, sans-serif` | Todo el texto |
| Familia serif | `"Times New Roman", "Liberation Serif", "Nimbus Roman", Times, serif` | Énfasis en cursiva |
| Tamaños de título | 98 / 75 / 56 / 50 / 46 / 22 / 16 px | Escritorio |
| Tamaños de etiqueta | 10–14 px, mayúsculas, tracking 0,06–0,16 em | Eyebrows, botones |
| Relleno lateral | `clamp(20px, 4.4vw, 64px)` | Márgenes de página |
| Altura del header | 68 px / 54 px compacto | Header |
| Escala de espacio | 4, 8, 12, 16, 20, 24, 32, 36, 40, 48 px | Header y menús |
| Ancho máximo | 1400 px | Módulos |
| Relleno de botón | 15 px × 26 px | Botones primarios |
| Border-radius | 0 (botones, imágenes) · 16 px (barra móvil) · 18–22 px (tarjetas de recursos/catálogo) · ≈30 px (tarjetas de noticias) · ≈32 px (footer) · 9999 px (pastillas, lente) | Varios |
| Borde | 1 px sólido filete | Tarjetas, columnas |
| Sombra de tarjeta | `0 2px 4px rgba(35,27,25,.07), 0 26px 52px -22px rgba(35,27,25,.22)` | Noticias |
| Desenfoque | header `blur(22px) saturate(1.8)`; revelado `8px` | Vidrio y entradas |
| Opacidad del header | 0,62 | Fondo translúcido |
| Duraciones | .18s / .26s / .7s / 1.05s / 1.2s; escalonado 80 ms | Movimiento |
| Curvas | `cubic-bezier(.16,1,.3,1)` entrada · `cubic-bezier(.4,0,.2,1)` UI · `cubic-bezier(.175,.885,.32,2.2)` rebote del vidrio | Movimiento |

---

## 15. Catálogo de elementos de referencia

| ID | Elemento | Categoría | Ubicación | Descripción breve |
|---|---|---|---|---|
| VENAIR-SEC-001 | Preloader | SEC | Pantalla completa | Logotipo dibujado a lápiz sobre fondo oscuro, una vez por sesión |
| VENAIR-SEC-002 | Header | SEC | Superior | Barra sticky translúcida con megamenús y CTA |
| VENAIR-SEC-003 | Hero con video | SEC | Inicio | Título sans + serif, 2 CTA, video boceto→render, cinta de noticias |
| VENAIR-SEC-004 | Soluciones | SEC | Tras hero | Intro + 3 sectores con imagen plano/foto |
| VENAIR-SEC-005 | Escena del logotipo | SEC | Tras soluciones | Sección anclada con marco que se expande hasta el logotipo |
| VENAIR-SEC-006 | Experiencia | SEC | Centro | Cabecera con serif + 4 servicios en 2×2 |
| VENAIR-SEC-007 | Sobre nosotros | SEC | Centro | Collage→imagen, título gigante, cita y cifras |
| VENAIR-SEC-008 | Logos de clientes | SEC | Tras cifras | Marquee de 6 logos |
| VENAIR-SEC-009 | Noticias | SEC | Final | 4 tarjetas de artículo |
| VENAIR-SEC-010 | Cierre | SEC | Antes del footer | "Todo empieza contigo" + CTA |
| VENAIR-SEC-011 | Footer | SEC | Final | Caja oscura revelada con logotipo gigante |
| VENAIR-UI-001 | Navbar escritorio | UI | Header | Logo, 8 enlaces, iconos y CTA |
| VENAIR-UI-002 | Megamenú | UI | Header | Rail + zona dinámica + noticias + recursos |
| VENAIR-UI-003 | Buscador en línea | UI | Header | Campo que sustituye al menú derecho |
| VENAIR-UI-004 | Selector de idioma | UI | Header | Lista de 9 idiomas, activo en rojo |
| VENAIR-UI-005 | Área de clientes | UI | Header | Icono de usuario |
| VENAIR-UI-006 | Botón primario | UI | Hero, cierre | Rectángulo oscuro, mayúsculas, flecha; hover a contorno |
| VENAIR-UI-007 | Enlace subrayado | UI | Varias | Mayúsculas con línea fina; hover rojo |
| VENAIR-UI-008 | Cinta de noticias plegable | UI | Hero | Barra con titular y botón para plegar |
| VENAIR-UI-009 | Bloque de sector | UI | Soluciones | Texto + imagen plano/foto con hover |
| VENAIR-UI-010 | Chips de subsector | UI | Soluciones | Enlaces pequeños con color de sector |
| VENAIR-UI-011 | Celda de servicio | UI | Experiencia | Imagen, número, título, texto, enlace |
| VENAIR-UI-012 | Rótulo de dirección | UI | Sobre nosotros | Etiqueta oscura sobre foto |
| VENAIR-UI-013 | Cifras animadas | UI | Sobre nosotros | 3 contadores con etiqueta |
| VENAIR-UI-014 | Marquee de logos | UI | Logos | Fila infinita, pausa en hover |
| VENAIR-UI-015 | Tarjeta de noticia con vidrio | UI | Noticias | Pastilla y lente de vidrio, radio ≈30 px |
| VENAIR-UI-016 | Línea lateral de progreso | UI | Lateral izquierdo | Spine con muescas por sección |
| VENAIR-UI-017 | Caja de footer con wordmark | UI | Footer | Bloque oscuro redondeado + logotipo gigante |
| VENAIR-UI-018 | Barra flotante y hoja móvil | UI | Tablet/móvil | Hamburguesa, logo centrado, panel con enlaces grandes |
| VENAIR-UI-019 | Eyebrow con punto rojo | UI | Inicio de secciones | Punto + mayúsculas pequeñas |
| VENAIR-UI-020 | Preloader de logotipo dibujado | UI | Pantalla completa | Componente SVG generativo |
| VENAIR-UI-021 | Iconos lineales | UI | Global | Lupa, usuario, flechas, chevrons |
| VENAIR-ANI-001 | Dibujo a lápiz del logotipo | ANI | Preloader | Trazos → tinta → fundido |
| VENAIR-ANI-002 | Video boceto → render | ANI | Hero | Construcción de la pieza en bucle |
| VENAIR-ANI-003 | Fade + blur in de títulos | ANI | Global | Opacidad, desenfoque y desplazamiento |
| VENAIR-ANI-004 | Header compacto | ANI | Header | 68→54 px, logo 0,9 |
| VENAIR-ANI-005 | Indicador deslizante | ANI | Menú | Barra roja bajo el ítem |
| VENAIR-ANI-006 | Despliegue del megamenú | ANI | Header | Animación de altura |
| VENAIR-ANI-007 | Línea de progreso | ANI | Lateral | Se dibuja con el scroll |
| VENAIR-ANI-008 | Revelado plano → foto | ANI | Sectores | Foto a color en hover |
| VENAIR-ANI-009 | Galería escalonada | ANI | Soluciones | Revelado en grupo |
| VENAIR-ANI-010 | Expansión de marco anclada | ANI | Escena del logotipo | Marco crece → "n" → logotipo |
| VENAIR-ANI-011 | Collage que converge | ANI | Sobre nosotros | Fotos dispersas → una a ancho completo |
| VENAIR-ANI-012 | Scroll reveal | ANI | Global | `vn-in`: opacidad, blur, clip-path, scaleX |
| VENAIR-ANI-013 | Count up | ANI | Cifras | Números que suben |
| VENAIR-ANI-014 | Marquee | ANI | Logos | Desplazamiento infinito |
| VENAIR-ANI-015 | Hover de tarjeta con lente | ANI | Noticias | Zoom + título rojo + lente |
| VENAIR-ANI-016 | Botón magnético | ANI | Cierre | Atracción hacia el cursor |
| VENAIR-ANI-017 | Flecha que avanza | ANI | Enlaces | +4 px en hover |
| VENAIR-ANI-018 | Footer reveal | ANI | Footer | Cortina que descubre el footer |
| VENAIR-ANI-019 | Plegado de la cinta | ANI | Hero | Cinta → pestaña |
| VENAIR-ANI-020 | Planos con parallax | ANI | Escenas | Capas a distinta velocidad |
| VENAIR-ANI-021 | Relleno → contorno | ANI | Botones | Cambio de fondo en hover |
| VENAIR-ANI-022 | Videos de servicio | ANI | Experiencia | Videos preparados, reproducción NV |
| VENAIR-INT-001 | Hover abre megamenú | INT | Header | Apertura por hover |
| VENAIR-INT-002 | Hover cambia contenido del megamenú | INT | Megamenú | Zona central dinámica |
| VENAIR-INT-003 | Hover de ítems | INT | Menú | Indicador rojo |
| VENAIR-INT-004 | Abrir/cerrar buscador | INT | Header | Clic, ×, Escape |
| VENAIR-INT-005 | Abrir idiomas | INT | Header | Lista desplegable |
| VENAIR-INT-006 | Hover de botones | INT | Global | Relleno → contorno |
| VENAIR-INT-007 | Hover de enlaces con flecha | INT | Global | Rojo + flecha |
| VENAIR-INT-008 | Plegar cinta | INT | Hero | Clic en ‹ / › |
| VENAIR-INT-009 | Hover/foco de sector | INT | Soluciones | Revela foto |
| VENAIR-INT-010 | Hover/foco de servicio | INT | Experiencia | Acento rojo |
| VENAIR-INT-011 | Scroll de página | INT | Global | Escenas y revelados |
| VENAIR-INT-012 | Hover en logos | INT | Logos | Pausa + color |
| VENAIR-INT-013 | Cursor sobre noticia | INT | Noticias | Lente que sigue al cursor |
| VENAIR-INT-014 | Cursor cerca del CTA | INT | Cierre | Efecto imán |
| VENAIR-INT-015 | Toque en hamburguesa | INT | Tablet/móvil | Abre hoja de menú |
| VENAIR-INT-016 | Deslizar tarjetas | INT | Móvil | Servicios y noticias horizontales |
| VENAIR-INT-017 | Foco por teclado | INT | Global | Mismos estados que el hover |
| VENAIR-NAV-001 | Menú horizontal con megamenús | NAV | Header | 2 megamenús + 6 enlaces |
| VENAIR-NAV-002 | Hoja de menú móvil | NAV | Tablet/móvil | Enlaces grandes + idiomas + contacto |
| VENAIR-NAV-003 | Línea de progreso como orientación | NAV | Lateral | Muescas por sección |
| VENAIR-NAV-004 | Footer de 4 columnas | NAV | Footer | Navegación secundaria y legal |
| VENAIR-VIS-001 | Narrativa boceto → producto | VIS | Global | Plano técnico y realidad combinados |
| VENAIR-VIS-002 | Imagen plano/foto de sector | VIS | Soluciones | Mitad dibujo, mitad foto |
| VENAIR-VIS-003 | Marcas de plano | VIS | Escena del logotipo | Esquinas, círculo, guías |
| VENAIR-VIS-004 | Logotipo gigante recortado | VIS | Footer | Wordmark cortado por el borde |
| VENAIR-VIS-005 | Fotos de arquitectura en grises | VIS | Escena y sede | Desaturación |
| VENAIR-VIS-006 | Bocetos a lápiz de tubos | VIS | Fondos de secciones | Ilustración técnica |
| VENAIR-LAY-001 | Texto izquierda / media derecha | LAY | Hero, sectores | Composición asimétrica |
| VENAIR-LAY-002 | Cuadrícula 2×2 con filetes | LAY | Experiencia | Celdas separadas por líneas |
| VENAIR-LAY-003 | Collage disperso | LAY | Sobre nosotros | Fotos de varios tamaños |
| VENAIR-LAY-004 | Título gigante + texto desplazado | LAY | Sobre nosotros | Ruptura de escala |
| VENAIR-LAY-005 | Fila de 3 cifras con filete superior | LAY | Sobre nosotros | Columnas de dato |
| VENAIR-LAY-006 | 4 tarjetas en fila | LAY | Noticias | Columnas iguales |
| VENAIR-LAY-007 | Footer en caja con margen lateral | LAY | Footer | Bloque inset con radio superior |
| VENAIR-EFX-001 | Glassmorphism del header | EFX | Header | blur 22 px + saturación |
| VENAIR-EFX-002 | Vidrio líquido con refracción | EFX | Noticias | Filtros SVG de distorsión |
| VENAIR-EFX-003 | Grano de papel | EFX | Preloader | Ruido fractal SVG |
| VENAIR-EFX-004 | Viñeta y halo radial | EFX | Preloader | Degradados radiales |
| VENAIR-EFX-005 | Desenfoque de entrada | EFX | Global | blur 8 px → 0 |
| VENAIR-EFX-006 | Máscara clip-path | EFX | Imágenes | Revelado por recorte |
| VENAIR-EFX-007 | Grises → color | EFX | Sectores, logos | Recuperación de color |
| VENAIR-EFX-008 | Sombra en capas | EFX | Tarjetas | Sombra suave cálida |
| VENAIR-TYP-001 | Sans geométrica Roobert 400/500 | TYP | Global | Familia principal |
| VENAIR-TYP-002 | Palabra en serif cursiva | TYP | Títulos | Times New Roman cursiva como énfasis |
| VENAIR-TYP-003 | Eyebrows en mayúsculas espaciadas | TYP | Secciones | 10–14 px, tracking positivo |
| VENAIR-TYP-004 | Títulos con tracking negativo | TYP | Títulos | −1 a −2,4 px |
| VENAIR-TYP-005 | Título gigante en mayúsculas | TYP | Sobre nosotros | 98 px peso 400 |
| VENAIR-TYP-006 | Cita en serif cursiva | TYP | Sobre nosotros | Bloque de cita |
| VENAIR-COL-001 | Paleta papel y tinta | COL | Global | Crema `#F7F3F2` + marrón `#231B19` |
| VENAIR-COL-002 | Acento rojo ladrillo | COL | Global | `#C63F2D` |
| VENAIR-COL-003 | Colores por sector | COL | Soluciones | Pares claro/fuerte por sector |
| VENAIR-COL-004 | Bloques oscuros cálidos | COL | Footer, preloader | `#1D1718`, `#161011` |
| VENAIR-RES-001 | Barra flotante redondeada | RES | Tablet/móvil | Header inset 12 px, radio 16 px |
| VENAIR-RES-002 | Hoja de menú | RES | Tablet/móvil | Sustituye a los megamenús |
| VENAIR-RES-003 | Servicios deslizables | RES | Móvil | Fila horizontal |
| VENAIR-RES-004 | Noticias con scroll snap | RES | Móvil | Carrusel nativo |
| VENAIR-RES-005 | Sectores apilados | RES | Móvil | Texto arriba, imagen abajo |
| VENAIR-RES-006 | Línea lateral oculta | RES | Tablet/móvil | Se elimina el spine |
| VENAIR-RES-007 | Escalado tipográfico | RES | Global | H1 75→56→40 px; "SOBRE NOSOTROS" 98→56→42 px |

---

## 16. Referencias visuales

Capturas reales en `evidencias/` (Chromium headless). Las capturas de escena de scroll son fotogramas de una animación continua.

### Escritorio (1440×900)

| Captura | IDs relacionados |
|---|---|
| [D00_escritorio_pagina_completa.png](evidencias/D00_escritorio_pagina_completa.png) | Página completa (las escenas ancladas se ven en un estado intermedio) |
| [D01_escritorio_viewport_inicial.png](evidencias/D01_escritorio_viewport_inicial.png) | VENAIR-SEC-003 |
| [D02_header.png](evidencias/D02_header.png) | VENAIR-SEC-002, UI-001, EFX-001 |
| [D03_preloader_150ms.png](evidencias/D03_preloader_150ms.png) · [600ms](evidencias/D03_preloader_600ms.png) · [1100ms](evidencias/D03_preloader_1100ms.png) · [1700ms](evidencias/D03_preloader_1700ms.png) · [2400ms](evidencias/D03_preloader_2400ms.png) | VENAIR-SEC-001, ANI-001 |
| [D04_hero_video_0ms.png](evidencias/D04_hero_video_0ms.png) · [2000ms](evidencias/D04_hero_video_2000ms.png) · [4000ms](evidencias/D04_hero_video_4000ms.png) | VENAIR-ANI-002, VIS-001 |
| [D05_soluciones_intro.png](evidencias/D05_soluciones_intro.png) · [D06_soluciones_sector_1.png](evidencias/D06_soluciones_sector_1.png) | VENAIR-SEC-004, UI-009 |
| [D07_sector_hover.png](evidencias/D07_sector_hover.png) · [D07b_subsector_hover.png](evidencias/D07b_subsector_hover.png) | VENAIR-ANI-008, INT-009, UI-010 |
| [D08_scrollmedia_01…09](evidencias/D08_scrollmedia_01.png) | VENAIR-SEC-005, ANI-010 |
| [D09_experiencia_cabecera.png](evidencias/D09_experiencia_cabecera.png) · [D09_experiencia_tarjetas.png](evidencias/D09_experiencia_tarjetas.png) · [D09_experiencia_tarjeta_hover.png](evidencias/D09_experiencia_tarjeta_hover.png) | VENAIR-SEC-006, UI-011, INT-010 |
| [D10_menu_soluciones_hover.png](evidencias/D10_menu_soluciones_hover.png) · [D11_menu_soluciones_item_hover.png](evidencias/D11_menu_soluciones_item_hover.png) · [D12_menu_servicios.png](evidencias/D12_menu_servicios.png) | VENAIR-UI-002, INT-001, INT-002 |
| [D13_nav_item_hover.png](evidencias/D13_nav_item_hover.png) | VENAIR-ANI-005 |
| [D14_buscador_abierto.png](evidencias/D14_buscador_abierto.png) · [D15_buscador_escribiendo.png](evidencias/D15_buscador_escribiendo.png) | VENAIR-UI-003, INT-004 |
| [D16_selector_idioma.png](evidencias/D16_selector_idioma.png) | VENAIR-UI-004 |
| [D17_cta_header_hover.png](evidencias/D17_cta_header_hover.png) · [D18_hero_cta_hover.png](evidencias/D18_hero_cta_hover.png) · [D19_hero_link_hover.png](evidencias/D19_hero_link_hover.png) | VENAIR-UI-006, UI-007, ANI-021 |
| [D20_ticker_noticias.png](evidencias/D20_ticker_noticias.png) · [D21_ticker_toggle.png](evidencias/D21_ticker_toggle.png) | VENAIR-UI-008, ANI-019 |
| [D22_nosotros_01…10](evidencias/D22_nosotros_01.png) | VENAIR-SEC-007, ANI-011, UI-012, UI-013 |
| [D23_logos_a.png](evidencias/D23_logos_a.png) · [D23_logos_b.png](evidencias/D23_logos_b.png) · [D23_logos_hover.png](evidencias/D23_logos_hover.png) | VENAIR-SEC-008, ANI-014 |
| [D24_noticias.png](evidencias/D24_noticias.png) · [D24_noticia_hover.png](evidencias/D24_noticia_hover.png) · [D24_noticia_hover_zoom.png](evidencias/D24_noticia_hover_zoom.png) | VENAIR-UI-015, ANI-015, EFX-002 |
| [D25_cierre.png](evidencias/D25_cierre.png) · [D25_cierre_cta_iman.png](evidencias/D25_cierre_cta_iman.png) | VENAIR-SEC-010, ANI-016 |
| [D26_footer_revelado_a.png](evidencias/D26_footer_revelado_a.png) · [D26_footer_revelado_b.png](evidencias/D26_footer_revelado_b.png) · [D26_footer_final.png](evidencias/D26_footer_final.png) · [D27_footer_link_hover.png](evidencias/D27_footer_link_hover.png) | VENAIR-SEC-011, ANI-018, VIS-004 |
| [D30_scroll_soluciones.png](evidencias/D30_scroll_soluciones.png) · [D31_scroll_marco_expansion.png](evidencias/D31_scroll_marco_expansion.png) · [D32_scroll_logotipo_panel.png](evidencias/D32_scroll_logotipo_panel.png) · [D33_scroll_collage_oficinas.png](evidencias/D33_scroll_collage_oficinas.png) | Recorrido de scroll; UI-016 visible a la izquierda |

### Tablet (820×1180) y móvil (390×844)

| Captura | IDs relacionados |
|---|---|
| [T_00_pagina_completa.png](evidencias/T_00_pagina_completa.png) · [T_01_viewport_inicial.png](evidencias/T_01_viewport_inicial.png) | Tablet general, RES-001 |
| [T_02_menu_abierto.png](evidencias/T_02_menu_abierto.png) | VENAIR-UI-018, NAV-002 |
| [T_04 … T_15_scroll_*.png](evidencias/T_04_scroll_1062.png) | Recorrido tablet |
| [M_00_pagina_completa.png](evidencias/M_00_pagina_completa.png) · [M_01_viewport_inicial.png](evidencias/M_01_viewport_inicial.png) | Móvil general, RES-001 |
| [M_02_menu_abierto.png](evidencias/M_02_menu_abierto.png) | VENAIR-UI-018, RES-002 |
| [M_04 … M_17_scroll_*.png](evidencias/M_04_scroll_760.png) | Recorrido móvil, RES-005 |
| [M_18_experiencia_carrusel.png](evidencias/M_18_experiencia_carrusel.png) · [M_19_experiencia_tras_deslizar.png](evidencias/M_19_experiencia_tras_deslizar.png) | VENAIR-RES-003, INT-016 |
| [M_20_noticias_carrusel.png](evidencias/M_20_noticias_carrusel.png) | VENAIR-RES-004 |

---

## 17. Alcance del análisis

- **Página inspeccionada:** únicamente https://venair.com/es (página de inicio). Los megamenús, el buscador y el selector de idioma se abrieron sin navegar a otras páginas.
- **Resoluciones:** escritorio 1440×900; tablet 820×1180 y móvil 390×844 con emulación táctil.
- **Herramientas:** Playwright con Chromium headless en un entorno en la nube (capturas, scroll con rueda, hover, clic, teclado); lectura de `getComputedStyle`, variables CSS, atributos `data-vn-*` y del HTML, CSS y JavaScript públicos del sitio.
- **No verificado:**
  - Banner de cookies: el sitio incluye estilos de vanilla‑cookieconsent, pero no apareció (Google Tag Manager y otros scripts de terceros estaban bloqueados por la red del entorno).
  - Reproducción de los videos de las celdas de servicio y del video de oficinas.
  - Uso concreto de GSAP/ScrollTrigger en cada escena (solo se verificó que se cargan).
  - Efecto visual exacto de la variable `--vn-tide` en el paso del hero a soluciones.
  - Resultados del buscador, área de clientes, páginas internas y transiciones entre páginas.
  - Comportamiento en dispositivos táctiles reales (solo emulación).
- **Nota de captura:** el header aparece repetido en la captura de página completa porque es sticky; las escenas ancladas aparecen en su estado del momento de la captura.
- Toda la información corresponde exclusivamente a la URL indicada; no se ha mezclado con otras referencias del proyecto.
