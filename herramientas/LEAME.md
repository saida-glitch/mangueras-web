# Herramientas del sitio Cauce

## Páginas de cada referencia

Las páginas `sitio/manguera-silicona-601.html`, `-290`, `-sr`, `-sra` y `-sna` y el `sitio/sitemap.xml` se generan solas a partir de los datos de `sitio/referencias.js`:

```
node herramientas/generar-sitio.cjs
```

- Para cambiar un dato de una referencia (presión, medidas, certificados…), edite `sitio/referencias.js` y corra el comando.
- Para cambiar la cabecera, el pie o los scripts de esas páginas, edite `herramientas/plantilla-referencia.html`.
- No edite a mano los archivos `manguera-silicona-*.html`: el próximo `generar-sitio.cjs` los sobrescribe.
- Al publicar, GitHub Actions corre el mismo comando (`.github/workflows/pages.yml`). Si olvidó correrlo, la página publicada sale igual con los datos al día.
- La tarjeta de cada referencia en `sitio/index.html` (corte, construcción y medidas) no se genera: si cambia un rango, actualícela también allí.

## Imágenes para compartir (WhatsApp, LinkedIn…)

`sitio/img/og/cauce.jpg` y `sitio/img/og/<slug>.jpg` (1200 × 630) salen de `herramientas/og.html`. Para rehacerlas, abra con Chrome sin ventana y capture:

```
chrome --headless=new --allow-file-access-from-files --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=6000 --screenshot=og-290.png "file:///E:/Pagina%20Web/herramientas/og.html?ref=290"
```

Luego convierta el PNG a JPG (calidad 84) y guárdelo en `sitio/img/og/`.

## Publicación

- `.github/workflows/pages.yml` publica en GitHub Pages en cada push a `main`. Copia `sitio/` sin los archivos `.md`, así los documentos internos (diseño, identidad visual) no quedan públicos.
- En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. En **Custom domain** escriba `manguerasdesilicona.com` y active **Enforce HTTPS** cuando GitHub lo permita.
- DNS del dominio (en el proveedor donde se compró):
  - Registros `A` de `manguerasdesilicona.com`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
  - Registro `CNAME` de `www`: `saida-glitch.github.io`.
- `sitio/404.html` usa rutas que empiezan con `/`: se ve bien con el dominio propio, no en `saida-glitch.github.io/mangueras-web/`.

## Formulario

En `sitio/index.html`, el formulario tiene `data-endpoint=""`. Mientras esté vacío, al enviar se abre el programa de correo del visitante con la solicitud escrita para `ventas@rdv.com.co`. Para que llegue sin pasar por el correo del visitante, cree el formulario en un servicio (Formspree, Web3Forms, Basin…) y pegue su dirección en `data-endpoint`. Ese servicio debe repetir las validaciones de cada campo (ver `sitio/diseno_mangueras_silicona_rdv.md`). El campo oculto `sitio_web` es una trampa para robots: si llega lleno, descarte la solicitud.
