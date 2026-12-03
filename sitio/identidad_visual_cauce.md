# Identidad visual · CAUCE

> Mangueras de silicona para la industria. Una línea de Representaciones Industriales R.D.V. Ltda.
> Dominio: manguerasdesilicona.com · Versión 1 · 03-12-2026
> Fuente de verdad en código: [`tokens.css`](tokens.css) y [`styles.css`](styles.css)

---

## 1. Idea de marca

**Cauce** es el camino por donde corre un fluido. La marca habla como un catálogo técnico: muestra cada manguera **por su construcción en corte**, no con adjetivos.

El lenguaje gráfico sale del **plano de ingeniería**:
- línea azul sobre papel blanco y cuadrícula tenue;
- cajetín de datos;
- cortes numerados;
- esquinas rectas.

| Rasgo | Sí | No |
|---|---|---|
| Tono | Técnico, directo, preciso | Publicitario, superlativos |
| Forma | Esquinas rectas, chaflanes, líneas finas | Bordes redondeados, sombras, degradados |
| Imagen | Planos, cortes, fotos reales del producto | Ilustraciones genéricas, fotos de banco decorativas |

---

## 2. Logotipo

El logo tiene dos partes:
- **Símbolo:** dos anillos concéntricos, que son una manguera vista en corte con sus capas. El anillo exterior es la cubierta y el interior es el tubo.
- **Palabra:** CAUCE, en trazos rectos de grosor constante, con esquinas en chaflán. Es de la misma familia que la tipografía Chakra Petch.

### Versiones

| Archivo | Uso | Colores |
|---|---|---|
| `img/cauce-logo.svg` | Fondo claro | Anillo exterior Azul Cauce, anillo interior Celeste, palabra Azul marino |
| `img/cauce-logo-blanco.svg` | Fondo oscuro (azul marino o profundo) | Anillo exterior y palabra Blanco, anillo interior Celeste |
| `img/cauce-icono.svg` | Favicon, avatar, ícono de app | Cuadro Azul marino, anillo exterior Blanco, anillo interior Celeste |

### Reglas
- **Proporción:** el logo horizontal mide 230 × 48. No se deforma.
- **Área de protección:** alrededor del logo se deja libre, como mínimo, la altura del anillo interior.
- **Tamaño mínimo:**
  - logo horizontal: 120 px de ancho en pantalla o 30 mm en impresión;
  - símbolo solo: 16 px.
- **Usos permitidos:** el símbolo solo sirve como ícono. La palabra sola no se usa.
- **No hacer:**
  - cambiar los colores;
  - agregar sombras, contornos o degradados;
  - rotar el logo;
  - escribir "Cauce" con otra fuente como si fuera el logo;
  - poner el logo de color sobre fondos oscuros.

### Respaldo RDV
RDV aparece solo como respaldo: el texto "Una línea de" y el logo RDV, en el pie de página o en la contraportada. El logo RDV nunca va al mismo tamaño que Cauce ni a su lado en la cabecera.

---

## 3. Color

### Paleta principal

| Nombre | HEX | RGB | Uso |
|---|---|---|---|
| **Azul Cauce** | `#0B5CAD` | 11 92 173 | Color de marca. Títulos, enlaces, botón principal, líneas de los planos |
| **Azul marino** | `#0A3756` | 10 55 86 | Palabra del logo, bandas oscuras, pie de página |
| **Azul profundo** | `#072A44` | 7 42 68 | Banda más oscura (presupuesto) |
| **Celeste** | `#13A8DC` | 19 168 220 | Acento. Anillo interior del logo, líneas de señal, detalles. Uso escaso |
| **Blanco** | `#FFFFFF` | 255 255 255 | Fondo principal |

### Paleta de apoyo

| Nombre | HEX | Uso |
|---|---|---|
| Azul Cauce oscuro | `#084A8C` | Estado hover del azul |
| Gris azulado claro | `#F2F6F9` | Fondos suaves, fichas |
| Gris azulado 2 | `#E4ECF3` | Fondos de tercer nivel |
| Texto | `#16283A` | Párrafos |
| Texto secundario | `#3B4C5C` | Texto de apoyo |
| Etiquetas | `#5A6B7A` | Rótulos y textos menores |
| Línea | `#8FA6BA` | Marcos |
| Línea suave | `#D3DDE6` | Divisiones |
| Verde | `#3E9E45` (hover `#2F7F36`) | Solo WhatsApp y confirmaciones |
| Error | `#B3261E` | Mensajes de error |

### Proporción aproximada
Las piezas son mayormente blancas: alrededor de 60 % blanco y gris claro, 25 % azul marino o profundo, 12 % Azul Cauce y 3 % Celeste.

### Sobre fondo oscuro
- El texto y las líneas pasan a blanco (`#F3F7FA`) y el texto secundario a `#D2DEE8`.
- El botón principal se vuelve blanco con texto azul marino.

---

## 4. Tipografía

Las tres familias son gratuitas y están en Google Fonts.

| Rol | Familia | Peso | Reglas |
|---|---|---|---|
| Títulos | **Chakra Petch** | 600 (SemiBold) | H1 y H2 en MAYÚSCULAS, interlínea 1,02, tracking −0,012 em, color Azul Cauce |
| Texto y botones | **IBM Plex Sans** | 400 / 500 | Sentence case, interlínea cómoda (1,5) |
| Códigos y rótulos | **IBM Plex Mono** | 500 | Códigos de referencia (601, 290, SR, SRA, SNA), antetítulos y etiquetas; en mayúsculas con espaciado de 0,04 a 0,08 em |

### Escala (web)

| Elemento | Tamaño |
|---|---|
| H1 | 44–76 px |
| H2 | 32–56 px |
| H3 | 20–26 px |
| Entrada (lead) | 18–22 px |
| Texto | 16 px |
| Rótulos | 13–14 px |

**Ejemplo de jerarquía:**
```
CAUCE · MANGUERAS DE SILICONA          ← IBM Plex Mono 500, gris etiqueta
MANGUERAS DE SILICONA PARA LA INDUSTRIA ← Chakra Petch 600, Azul Cauce
Cinco referencias: sin refuerzo, con nylon, con alambre o con los dos. ← IBM Plex Sans 400
```

---

## 5. Elementos gráficos

- **Hoja de plano:**
  - doble línea de marco, con un margen interior de 20 px;
  - marcas de esquina de 14 px;
  - cuadrícula tenue en Azul Cauce al 5 % y al 12 %.
- **Cajetín:** el bloque de datos en la esquina del plano (referencia, vista, escala). Se reutiliza en formularios y fichas.
- **Corte con globos numerados:** cada capa de la manguera lleva un número en un círculo, y ese número coincide con la lista de construcción.
- **Tramados:** líneas diagonales para las capas de refuerzo (nylon). El alambre se dibuja como espiral.
- **Líneas:**
  - finas de 1 px;
  - de 2 px solo como acento, por ejemplo en el borde superior de las fichas;
  - celeste sobre el título principal.
- **Esquinas:** siempre rectas (radio 0). Sin sombras en el contenido.

---

## 6. Fotografía

- Se usan fotos reales del producto: la manguera enrollada, el detalle de la pared, el extremo con racor.
- El fondo es limpio y la luz es pareja. El producto ocupa el centro.
- Proporción 3:2 en fichas de referencia.
- Las fotos de ambiente (industria) van en **duotono de azul marino a blanco**, para que no compitan con el producto.
- El rótulo sobre la foto va en IBM Plex Mono, en mayúsculas, blanco sobre azul profundo al 75 %.

---

## 7. Componentes

| Componente | Estilo |
|---|---|
| Botón principal | Relleno Azul Cauce, texto blanco, alto 48 px, sin radio. Hover en `#084A8C` |
| Botón secundario | Contorno de 1 px en Azul Cauce, fondo transparente. Hover relleno |
| Enlace | Azul Cauce, subrayado al pasar el cursor |
| Foco (accesibilidad) | Contorno de 2 px en `#2F8FEA`, separado 2 px |
| Ficha | Fondo blanco o gris claro, línea superior azul de 2 px |
| Pestaña de referencia | Código en Plex Mono; la activa va en Azul Cauce |

---

## 8. Movimiento

- Los movimientos son sobrios y de ingeniería:
  - el hero pasa **del boceto a lápiz al plano azul**;
  - las secciones aparecen con un fundido y una subida corta (0,8 s);
  - los hover duran 220 ms.
- Curva de salida: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Siempre se respeta la preferencia de "movimiento reducido" del usuario.

---

## 9. Diagramación (web)

- Contenedor de 1440 px, 12 columnas, separación de 32 px y márgenes de 64 px.
- Espaciado entre secciones de 120 a 144 px.
- Ritmo de bandas: blanco, azul marino, blanco, azul profundo, azul marino (pie).
- Escala de espacios: 4 · 8 · 12 · 16 · 24 · 40 · 64 · 96 · 144 px.

---

## 10. Voz y textos

- Se nombra el producto por su referencia y su construcción, por ejemplo: "290: silicona con refuerzo de nylon".
- Frases cortas, en español neutro de Colombia, con trato de usted.
- La acción principal se escribe siempre igual: **"Solicitar un presupuesto"**.
- No se usan superlativos ("la mejor", "líder") ni promesas que no estén en la ficha técnica.

---

## 11. Pendientes de marca

1. Confirmar "Cauce" en SIPI (SIC), clases 17 y 35, y radicar el registro.
2. Definir los equivalentes de color para impresión (CMYK y Pantone), con prueba física.
3. Preparar el logo en formatos para impresión (PDF vectorial y EPS).
