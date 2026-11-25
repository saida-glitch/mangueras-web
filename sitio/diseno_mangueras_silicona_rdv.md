# UX/UI — Mangueras de Silicona · RDV (página construida)

> Prefijo de identificadores: **MSIL**
> Página: [`index.html`](index.html) · Estilos: [`styles.css`](styles.css) · Tokens: [`tokens.css`](tokens.css)
> Base: estructura de `mangueras_silicona.md` (AdvantaPure), con aportes de Röchling y China Pneumatic.

---

## 01. Información general

| Campo | Valor |
|---|---|
| Nombre de la página | Mangueras de silicona para la industria |
| Empresa | Representaciones Industriales R.D.V. Ltda. ("Tecnología y productos para la industria") |
| Tipo de página | Página de apoyo (landing de línea de producto) del sitio principal de RDV. Una sola página con anclas. |
| Referencias de producto | 8 (SIL-01 a SIL-08) |
| Acción principal | Solicitar cotización |
| Tecnología | HTML + CSS + JavaScript sin dependencias. Fuentes de Google Fonts. |

---

## 02. Contenido

1. Header con logo RDV en blanco, dos anclas (Referencias, Aplicaciones) y botón "Cotizar".
2. Hero: título, una frase, dos botones y un plano técnico de la referencia SIL-02 (corte transversal y vista lateral) con su cajetín.
3. "Ocho referencias en corte": selector de las 8 referencias; cada una muestra su corte transversal numerado, nombre, uso, construcción capa por capa y botón "Pedir esta ficha".
4. "Dónde trabaja cada referencia": 4 industrias con enlaces a sus referencias.
5. "Pida su cotización": formulario en forma de cajetín de plano + datos de contacto.
6. Footer: logo, nombre de la empresa, anclas, créditos de fotos y copyright.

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

> Reemplazar por las referencias reales de RDV. Diámetros, presiones y longitudes van en la ficha técnica de cada una.

---

## 03. Enfoque

**Comercial y técnico (catálogo B2B de apoyo).** La página se presenta como un plano: cada referencia se explica por su construcción en corte, no con adjetivos. "Cotizar" está en el header, en el hero y en cada referencia.

---

## 04. Público objetivo

Ingenieros de proceso y de mantenimiento, jefes de planta y compradores industriales de alimentos y bebidas, farmacia y laboratorio, plantas con vapor y limpieza CIP, y mantenimiento automotriz/industrial. Comparan por construcción y condiciones de servicio y necesitan cotizar con datos concretos.

---

## 05. Estructura de la página

```
Página Mangueras de silicona
├── HEADER: logo blanco · Referencias · Aplicaciones · Cotizar   MSIL-SEC-001
├── MAIN
│   ├── Hero (texto 5 col + plano SIL-02 7 col)                MSIL-SEC-002
│   ├── Ocho referencias en corte (selector 4 + 8 col)         MSIL-SEC-003
│   ├── Dónde trabaja cada referencia (bento 7/5 + 5/7)        MSIL-SEC-004
│   └── Pida su cotización (formulario cajetín)                MSIL-SEC-005
└── FOOTER (bloque colofón)                                  MSIL-SEC-006
```

---

## 06. UX — Experiencia de usuario

- Tres caminos a la cotización: header, hero y "Pedir esta ficha" (preselecciona la referencia en el formulario).
- Los códigos SIL-0X de la sección de aplicaciones abren la ficha correspondiente.
- Selector con teclado (flechas, Inicio, Fin); en móvil, fila horizontal desplazable.
- El formulario valida los campos obligatorios y, mientras no tenga destino, dice que no se envió nada.
- Sin carruseles automáticos, parallax ni animaciones de entrada.

---

## 07. UI — Interfaz de usuario

### 7.1. Estilo visual
Hoja de plano en azul de Prusia, línea blanca, cuadrícula de dibujo solo bajo los planos, esquinas rectas, sin sombras. El blanco es el único color de señal; no se usan el rojo ni el verde del logo.

### 7.2. Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| `--color-paper` | `oklch(35% 0.105 256)` | Fondo general |
| `--color-paper-2` | `oklch(31% 0.10 257)` | Franja de referencias, campos |
| `--color-paper-3` | `oklch(26.5% 0.095 258)` | Franja de cotización, hover |
| `--color-ink` | `oklch(97% 0.012 240)` | Texto, líneas, botón principal, foco |
| `--color-ink-2` | `oklch(90% 0.025 242)` | Texto secundario |
| `--color-muted` | `oklch(80% 0.045 244)` | Etiquetas |
| `--color-accent-ink` | `oklch(33% 0.105 256)` | Texto sobre botones blancos |

### 7.3. Tipografía
Chakra Petch 600 (títulos; H1 y H2 en mayúsculas) · IBM Plex Sans 400/500 (texto y controles) · IBM Plex Mono 500 (solo códigos SIL y números de globos).

### 7.4. Layout
Contenedor de 1440 px, 12 columnas con separación de 32 px, márgenes de 64 px. Entre secciones, de 120 a 144 px. Dos franjas de color.

### 7.5. Tratamientos
Doble línea de marco en planos y fotos, tramado para las capas de refuerzo, fotos en cianotipo, línea gruesa de 2 px en las fichas y el footer.

---

## 08. Componentes UI

Botón principal (relleno blanco), botón secundario (contorno), plano con cajetín, pestaña de referencia, corte con globos numerados, ficha de especificación, ficha de aplicación con foto y de texto, formulario cajetín y dato pendiente (contorno discontinuo).

## 09. Animaciones
La línea sobre el H1 se dibuja una vez. Cambios de color en hover (220 ms). Se respeta `prefers-reduced-motion`.

## 10. Interacciones
Pestañas (clic y teclado), enlaces SIL-0X hacia la ficha, "Pedir esta ficha" hacia el formulario, validación del formulario y foco visible en todo.

## 11. Responsive
En móvil: header con logo + Cotizar, hero apilado, selector en fila desplazable, bento y formulario en una columna.

## 12. Recursos
Logo blanco/negro (`img/`), planos SVG, 2 fotos provisionales de Wikimedia Commons (acreditadas en el footer).

---

## 17. Pendientes para publicar

1. Referencias reales de RDV (códigos, nombres, usos, capas).
2. Fichas técnicas: diámetros, presión, temperatura y longitudes.
3. Teléfono y correo reales.
4. Destino del formulario (`data-endpoint`).
5. Dos fotos propias para reemplazar las provisionales: `hallmarkSlots({ 'app-alimentos': 'img/alimentos.jpg', 'app-farmacia': 'img/farmacia.jpg' })`.
6. Enlace al sitio principal de RDV.
