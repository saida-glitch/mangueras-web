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
| Referencias de producto | 5 (601, 290, SR, SRA, SNA) |
| Acción principal | Contacte a un experto (lleva al formulario de presupuesto) |
| Tecnología | HTML + CSS + JavaScript sin dependencias. Fuentes de Google Fonts. |

**Nombre:** se eligió "Cauce" después de una búsqueda web previa: no apareció ninguna marca de mangueras con ese nombre. **Falta confirmarlo en SIPI (SIC), clases 17 y 35**, antes de registrarlo.

---

## 02. Contenido

1. Header fijo: logo Cauce, dos anclas (Referencias, Aplicaciones) y botón "Contacte a un experto".
2. Hero: antetítulo, título, una frase, dos botones y un plano técnico de la 290 con su cajetín, animado "del boceto al plano" (como el hero de Venair).
3. "Cinco referencias en corte" (banda azul marino): selector de las 5 referencias. Cada una muestra su corte numerado, nombre, uso, construcción, medidas y el botón "Ver más", que lleva a la página de la referencia.
4. "Dónde trabaja cada referencia": 4 industrias con enlaces a sus referencias.
5. "Solicitar un presupuesto" (banda azul profundo): formulario en forma de cajetín, con teléfono, WhatsApp, correo y horario.
6. Footer (banda azul marino): logo Cauce, respaldo RDV, sucursales de Bogotá, Cali y Medellín, horario, anclas y créditos.
7. Columna flotante de contacto (WhatsApp, llamar, correo, presupuesto) y botón para volver arriba.
8. Cookies: aviso en la primera visita, panel de preferencias y botón flotante de la galleta (abajo a la izquierda). Página aparte [`privacidad.html`](privacidad.html) con la política de cookies y el aviso de privacidad.

### Las 5 referencias (definidas por el usuario el 2026-11-25)

| Código | Nombre | Construcción (capas del corte) | Uso en la página |
|---|---|---|---|
| 601 | Silicona sin refuerzo | 1 tubo de silicona | Baja presión o gravedad |
| 290 | Silicona con refuerzo en nylon | Cubierta · refuerzo de nylon · tubo interior | Líneas con presión |
| SR | Silicona con doble refuerzo en nylon | Cubierta · nylon · capa intermedia de silicona · nylon · tubo interior | Mayor presión que la 290 |
| SRA | Silicona con refuerzo en alambre | Cubierta · alambre en espiral embebido · tubo interior | Succión y descarga |
| SNA | Silicona con refuerzo en nylon y alambre | Cubierta · nylon · alambre en espiral embebido · tubo interior | Succión y presión |

**Gráficos:** corte transversal con globos numerados, uno por capa. Convenciones: silicona = relleno claro; nylon = tramado cruzado celeste; alambre = puntos sobre línea oculta discontinua (espiral). El hero muestra la 290 en corte y vista lateral.

> **Por confirmar:** el orden de las capas (sobre todo en la SNA: nylon por fuera del alambre), si el alambre es en espiral, y los usos y la asignación por industria de la sección "Dónde trabaja cada referencia". Diámetros, presiones y longitudes van en la ficha técnica.

### Contacto (el mismo de RDV)

| Sede | Dirección | Teléfono | Correo |
|---|---|---|---|
| Bogotá · Oficina principal | Calle 17 #28-A-00 | (601) 360 7188 | ventas@rdv.com.co |
| Cali | Carrera 4 #21-56 | (602) 885 1111 | ventas2@rdv.com.co |
| Medellín | Carrera 66B #38-32, Laureles - Estadio | (604) 235 0080 | ventas3@rdv.com.co |

WhatsApp: (+57) 312 378 3525. Horario: lunes a viernes de 8:30 a. m. a 5:30 p. m., sábado de 9:00 a. m. a 12:00 m.

---

## 03. Enfoque

**Comercial y técnico (catálogo B2B).** Cada referencia se explica por su construcción en corte, no con adjetivos. "Contacte a un experto" aparece en el header, el hero, cada referencia y la columna flotante.

---

## 04. Público objetivo

Ingenieros de proceso y de mantenimiento, jefes de planta y compradores industriales de alimentos y bebidas, farmacia y laboratorio, plantas con vapor y limpieza CIP, y mantenimiento automotriz e industrial.

---

## 05. Estructura de la página

```
Cauce · Mangueras de silicona
├── HEADER fijo: logo · Referencias · Aplicaciones · Contacte a un experto          MSIL-SEC-001
├── MAIN
│   ├── Hero blanco (texto 5 col + plano 290 7 col)               MSIL-SEC-002
│   ├── Cinco referencias en corte · banda azul marino            MSIL-SEC-003
│   ├── Dónde trabaja cada referencia · blanco (bento 7/5 + 5/7)  MSIL-SEC-004
│   └── Solicitar un presupuesto · banda azul profundo                 MSIL-SEC-005
├── FOOTER azul marino: marca, respaldo RDV, sucursales          MSIL-SEC-006
└── Columna flotante de contacto + botón para subir               MSIL-SEC-007
```

---

## 06. UX — Experiencia de usuario

- Header fijo: transparente arriba, blanco con sombra suave después de 100 px de scroll.
- Las secciones aparecen con un fundido hacia arriba (0,8 s) al entrar en pantalla, una sola vez. Sin JavaScript o con movimiento reducido, se ven de inmediato.
- Contacto en tres niveles: columna flotante (borde derecho en escritorio, barra inferior en móvil), bloque de contacto junto al formulario y sucursales en el footer.
- Botón para subir (celeste), visible después de bajar una pantalla.
- Caminos al presupuesto: header, hero, columna flotante y "Contacte a un experto" en la página de cada referencia (llega a `index.html?ref=290#cotizar` y preselecciona la referencia).
- Selector con teclado (flechas, Inicio, Fin). En móvil es una fila horizontal desplazable.
- Formulario "Contacte a un experto": empresa, nombre, correo, teléfono, ciudad, ¿Qué necesita? (recomendación técnica, presupuesto, muestra o visita), referencia, diámetro y longitud, fluido, temperatura, presión o vacío, comentarios y autorización de datos. El trato al cliente es de usted.
- Reglas de cada campo (marcados con * los obligatorios; los espacios de más se quitan al enviar):

  | Campo | Obligatorio | Largo | Caracteres permitidos |
  |---|---|---|---|
  | Empresa | Sí | 2 a 100 | Letras (con tildes y ñ), números, espacios y . , & ' ( ) / - |
  | Nombre | Sí | 2 a 80 | Letras, espacios, punto, apóstrofo y guion |
  | Correo | Sí | hasta 254 | nombre@dominio.ext, sin espacios |
  | Teléfono | Sí | hasta 20 | Números, +, espacios, ( ) y guion; 7 a 15 dígitos |
  | Ciudad | No | hasta 60 | Letras, espacios, punto, apóstrofo y guion |
  | ¿Qué necesita? | Sí (viene marcado) | lista | Recomendación técnica, Presupuesto, Muestra o visita |
  | Referencia | No | lista | Aún no lo sé, 601, 290, SR, SRA, SNA |
  | Diámetro y longitud, Fluido | No | hasta 100 | Texto libre sin < > { } \ |
  | Temperatura, Presión o vacío | No | hasta 40 | Texto libre sin < > { } \ |
  | Comentarios | No | hasta 1000 | Texto libre sin < > { } \ |
  | Autorización de datos | Sí | casilla | — |

  El servidor que reciba el formulario debe repetir estas mismas validaciones.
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
| Azul profundo | `#072A44` | Banda de presupuesto |
| Celeste | `#13A8DC` | Anillo interior del logo, línea del hero, iconos del footer, botón para subir |
| Verde | `#3E9E45` | Botón de WhatsApp en la columna flotante |
| Blanco | `#FFFFFF` | Fondo general |
| Gris azulado claro | `#F2F6F9` | Inicio del hero, fichas de texto |
| Texto | `#16283A` / `#3B4C5C` | Párrafos y texto secundario |
| Etiquetas | `#5A6B7A` | Etiquetas y textos menores |
| Líneas | `#8FA6BA` / `#D3DDE6` | Marcos y divisiones |

Dentro de las bandas oscuras (`.band-dark`), el texto y las líneas pasan a blanco y el botón principal se vuelve blanco con texto azul marino.

### 7.3. Tipografía
Chakra Petch 600 (títulos; H1 y H2 en mayúsculas) · IBM Plex Sans 400/500 (texto y controles) · IBM Plex Mono 500 (códigos de referencia y antetítulos).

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
**Hero "del boceto al plano"** (inspirado en el video del hero de Venair, VENAIR-ANI-002 y ANI-003), en bucle de unos 9,5 s mientras el hero está en pantalla. Por decisión del usuario (02-12-2026) ya no muestra el producto terminado:
1. Boceto (0-2,7 s): líneas de construcción a lápiz (gris, trazo con leve temblor por filtro SVG) se dibujan escalonadas: cuadro y diagonales del corte, circunferencias, guías de la vista lateral.
2. Entintado (2,7 s): el plano azul (rellenos, tramado de nylon, rótulos) aparece encima y el lápiz queda tenue debajo. El plano se mantiene unos 6 s.
3. Reinicio (9 s): fundido de salida y vuelve a empezar.
El cajetín dice siempre "Corte A-A y vista lateral".
Se pausa fuera de pantalla o con la pestaña oculta. Con movimiento reducido se ve el plano fijo, sin foto. El texto del hero entra con fundido, subida y desenfoque (8 px a 0), escalonado.

Línea celeste sobre el H1 que se dibuja una vez, fundido de las secciones al entrar, header que cambia de color, botón para subir que aparece y desaparece. Hover en 220 ms. Se respeta `prefers-reduced-motion`.

## 10. Interacciones
Pestañas (clic y teclado), "Así se ve" alterna las dos fotos de la referencia (hover, clic, toque o Enter), hover por capa del corte (la capa del dibujo y su fila en "Construcción" se iluminan juntas en celeste; las demás se atenúan), enlaces de código hacia la ficha, "Ver más" hacia la página de la referencia, validación del formulario, enlaces `tel:`, `mailto:` y WhatsApp, y foco visible en todo.

### Cookies y datos personales
- [`cookies.js`](cookies.js): aviso con "Aceptar todas", "Rechazar" y "Configurar"; panel con tres categorías (necesarias, siempre activas; analítica; marketing); botón flotante "Preferencias de cookies". También se abre desde el footer con `[data-cookie-prefs]`.
- La elección se guarda 180 días en la cookie propia `cauce_consent`. Si cambian las categorías, se sube `VERSION` en `cookies.js` y el aviso vuelve a salir.
- Los scripts opcionales se declaran como `<script type="text/plain" data-consent="analitica" data-src="...">` y solo se cargan con permiso. Se envía Consent Mode v2 si hay `gtag`. Al retirar el permiso se borran sus cookies (`_ga`, `_fbp`, etc.).
- Hoy el sitio no usa analítica ni marketing. Al agregar una herramienta, se añade su cookie a la tabla de `privacidad.html`.
- Formulario: casilla obligatoria de autorización de tratamiento de datos (Ley 1581 de 2012), enlazada a la política de RDV: https://rdv.com.co/politica-manejo-datos-personales/. La misma política se enlaza en `privacidad.html` y en el footer ("Protección de datos").

## 11. Responsive
En móvil: header con logo y "Contacte a un experto", hero apilado, selector en fila desplazable, bento, formulario y sucursales en una columna, y columna flotante convertida en barra inferior con cuatro botones.

## 12. Recursos
Logos Cauce (SVG), logo RDV blanco (respaldo, `img/logo-rdv-blanco.png`) y planos SVG.

**Fotos de producto (propias de Cauce, carpeta `imagenes/` del proyecto).** Recortadas y convertidas a WebP en dos tamaños:
- `img/ref/{601,290,sr,sra,sna}-640.webp` y su versión grande: foto "Así se ve" en cada referencia del selector, en 3:2. Fuentes: `601 (2)`, `290 (2)`, `SR (2)`, `290 (3)` (foto nueva de la SRA), `SNA 2`.
- `img/ref/{601,290,sr,sra,sna}-b-640.webp` y su versión grande: segunda foto de cada referencia, que aparece al pasar el cursor (o al tocar en móvil) sobre "Así se ve". Fuentes: `601`, `290.png`, `SR.png`, `SRA (3)`, `SNA.png`. Dos cuadritos en el rótulo indican cuál de las dos fotos se ve.
- `img/app/alimentos-*.webp` y `img/app/farmacia-*.webp`: fotos de "Dónde trabaja cada referencia". Por decisión del usuario (27-11-2026) son las fotos anteriores de Wikimedia Commons (tanques de una cervecería, de Czeva, y tubos de ensayo, de J.N. Eskra, ambas CC BY-SA 4.0), guardadas en el sitio y en duotono azul. Los créditos están en el footer.

---

### 12.1. Páginas de referencia y fichas (04-12-2026)
- [`referencias.js`](referencias.js): datos de las 5 referencias, tomados de las fichas en PDF de la carpeta `FT/` (no se publican; son de RDV). Lo usan las dos páginas de abajo.
- `manguera-silicona-601|290|sr|sra|sna.html` (antes `referencia.html?ref=…`, que ahora solo redirige): página fija de cada referencia, generada con `herramientas/generar-sitio.cjs` desde `referencias.js`, al estilo de la página de producto de referencia (AdvantaPure): datos clave, Aplicaciones y Características en dos columnas, descripción, construcción en corte, condiciones de servicio, certificaciones, tabla de medidas, presentación, advertencias y otras referencias. Botones "Folleto de este producto" y "Solicitar un presupuesto".
- [`fichas.html`](fichas.html)`?ref=…`: folleto imprimible en hojas carta (2 por referencia; 3 en la 601 por su tabla de 34 medidas), con botón "Guardar PDF o imprimir".
- Capas según los PDF: la SR pasa a 3 capas (cubierta blanca, doble trenzado, tubo interior) y en la SNA el alambre va por fuera de la malla de nylon. El selector de `index.html` se ajustó igual.
- Códigos de la 601: se usan "601-DI-DE" (p. ej. 601-0030-0160) en lugar de los "SSR-…" del PDF (confirmado 04-12-2026).
- Por confirmar: la ficha de la 290 dice "hasta 200 psi" pero su tabla llega a 175 psi; la de la SNA dice "hasta 380 psi" en exterior liso pero su tabla llega a 315 psi (en la página se usaron los valores de las tablas); los certificados de la SRA están marcados por confirmar por lote, como dice su PDF.

## 17. Pendientes para publicar

1. Confirmar "Cauce" en SIPI (SIC), clases 17 y 35, y radicar la solicitud de registro.
2. Confirmar capas y usos de las 5 referencias.
3. Fichas técnicas: cargadas desde los PDF de `FT/` (04-12-2026). Falta confirmar los puntos de la sección 12.1.
4. Destino del formulario (`data-endpoint`). Mientras falte, el formulario abre el correo del visitante con la solicitud escrita para ventas@rdv.com.co.
5. Publicar en manguerasdesilicona.com.
6. Revisión jurídica de `privacidad.html` (ya enlaza la política de datos de RDV).

## 13. Producción (07-12-2026)

- Páginas fijas por referencia (`manguera-silicona-*.html`) con el contenido en el HTML, título y descripción propios, dirección canónica, vista previa para compartir (`img/og/*.jpg`, 1200 × 630) y datos estructurados (Product y BreadcrumbList).
- `index.html`: dirección canónica, vista previa para compartir y datos estructurados de la empresa (Organization con las tres sedes y el horario) y del sitio (WebSite).
- `robots.txt`, `sitemap.xml` (generado), `site.webmanifest`, íconos PNG (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) y `404.html`.
- `fichas.html` y `referencia.html` no se indexan (`noindex`): el folleto repite el contenido de las páginas de referencia.
- Formulario: campo trampa `sitio_web` contra robots y envío por correo mientras no haya `data-endpoint`.
- Publicación: `.github/workflows/pages.yml` genera las páginas y publica `sitio/` sin los `.md`. Pasos de GitHub y DNS en `herramientas/LEAME.md`.
