/* Cauce · genera las páginas fijas de cada referencia y el sitemap.
 *
 *   node herramientas/generar-sitio.cjs
 *
 * Lee sitio/referencias.js (los datos de las 5 referencias) y herramientas/plantilla-referencia.html
 * (cabecera, pie y scripts comunes) y escribe:
 *   sitio/manguera-silicona-<slug>.html   una página por referencia, con el contenido ya escrito en el HTML
 *                                          (Google la lee sin ejecutar JavaScript), título, descripción,
 *                                          dirección canónica, vista previa para compartir y datos estructurados.
 *   sitio/sitemap.xml                      lista de páginas para los buscadores.
 * Para cambiar un dato de una referencia: edite referencias.js y vuelva a correr este script.
 * GitHub Actions lo corre también antes de publicar (.github/workflows/pages.yml). */
const fs = require('fs');
const path = require('path');

const SITE = 'https://manguerasdesilicona.com/';
const ROOT = path.join(__dirname, '..', 'sitio');
const TEMPLATE = fs.readFileSync(path.join(__dirname, 'plantilla-referencia.html'), 'utf8');

global.window = {};
// eslint-disable-next-line no-eval
eval(fs.readFileSync(path.join(ROOT, 'referencias.js'), 'utf8'));
const C = window.CAUCE;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => esc(s).replace(/"/g, '&quot;');
const pageOf = (ref) => `manguera-silicona-${ref.slug}.html`;
const srcOf = (entry) => entry.split(' ')[0]; // 'img/ref/601-1080.webp 1080w' -> 'img/ref/601-1080.webp'
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:]$/, '') + '…');
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, '\\u003c');

const table = (t) => `
      <div class="dtable-wrap" tabindex="0" role="region" aria-label="${attr(t.title)}">
        <table class="dtable">
          <thead><tr>${t.head.map((h) => `<th scope="col">${C.th(h)}</th>`).join('')}</tr></thead>
          <tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
      ${t.notes.map((n) => `<p class="dnote">${esc(n)}</p>`).join('')}`;

const main = (ref, quote) => {
  const folleto = `fichas.html?ref=${ref.slug}`;
  const others = C.REFS.filter((r) => r !== ref);
  return `  <section class="rhero">
    <div class="container rhero__in">
      <div class="rhero__text">
        <p class="crumbs"><a href="index.html">Inicio</a> / <a href="index.html#referencias">Referencias</a> / <span aria-current="page">${ref.code}</span></p>
        <p class="hero__kicker">REF. ${ref.code} · ${esc(ref.short.toUpperCase())}</p>
        <div class="hero__rule" aria-hidden="true"></div>
        <h1>${esc(ref.name)}</h1>
        <p class="lead">${esc(ref.subtitle)}</p>
        <dl class="facts">${ref.keyfacts.map(([k, v, u]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}${u ? `<small>${esc(u)}</small>` : ''}</dd></div>`).join('')}</dl>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${folleto}">Folleto de este producto</a>
          <a class="btn" href="${quote}">Contacte a un experto</a>
        </div>
      </div>
      <figure class="fig panel__photo rhero__photo" tabindex="0" aria-label="Fotos de la referencia ${ref.code}: pase el cursor o toque para ver la otra">
        <img src="${ref.photo[0]}" srcset="${ref.photo[0]} 640w, ${ref.photo[1]}" sizes="(min-width: 60rem) 50vw, 100vw" width="1080" height="720" alt="${attr(ref.photoAlt)}" fetchpriority="high">
        <img class="panel__alt" src="${ref.photoB[0]}" srcset="${ref.photoB[0]} 640w, ${ref.photoB[1]}" sizes="(min-width: 60rem) 50vw, 100vw" width="1080" height="720" alt="${attr(ref.photoBAlt)}" loading="lazy">
        <figcaption>Así se ve · ${ref.code} <span class="panel__dots" aria-hidden="true"><i></i><i></i></span></figcaption>
      </figure>
    </div>
  </section>

  <section class="rsec rsec--mist" aria-labelledby="h-apps">
    <div class="container rcols">
      <div>
        <h2 id="h-apps">Aplicaciones</h2>
        <ul class="ticks">${ref.sectors.map(([t, d]) => `<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join('')}</ul>
      </div>
      <div>
        <h2 id="h-feats">Características</h2>
        <ul class="ticks">${ref.feats.map(([t, d]) => `<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="rsec" aria-labelledby="h-desc">
    <div class="container rdesc">
      <h2 id="h-desc">Descripción</h2>
      <div class="rdesc__body">${ref.description.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    </div>
  </section>

  <section class="rsec band-dark" aria-labelledby="h-build">
    <div class="container">
      <h2 id="h-build">Construcción en corte</h2>
      <div class="rbuild" data-layers>
        <figure class="fig sheet">${C.drawing(ref)}</figure>
        <div class="dtable-wrap">
          <table class="dtable dtable--layers">
            <thead><tr><th scope="col">N.°</th><th scope="col">Capa</th><th scope="col">Material</th><th scope="col">Función</th></tr></thead>
            <tbody>${ref.layers.map(([n, m, f], i) => `<tr data-layer="${i + 1}"><td class="dnum">${i + 1}</td><th scope="row">${esc(n)}</th><td>${esc(m)}</td><td>${esc(f)}</td></tr>`).join('')}</tbody>
          </table>
          <p class="dnote">Capas numeradas de afuera hacia adentro. Corte A-A, sin escala.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="rsec" aria-labelledby="h-spec">
    <div class="container rcols rcols--spec">
      <div>
        <h2 id="h-spec">Condiciones de servicio</h2>
        <div class="dtable-wrap">
          <table class="dtable dtable--kv">
            <tbody>${ref.service.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
      <div>
        <h2 id="h-certs">Certificaciones</h2>
        <ul class="certs">${ref.certs.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        ${ref.certsNote ? `<p class="dnote">${esc(ref.certsNote)}</p>` : ''}
      </div>
    </div>
  </section>

  <section class="rsec rsec--mist" aria-labelledby="h-size">
    <div class="container">
      <h2 id="h-size">Medidas · ${ref.code}</h2>
      ${ref.tables.map((t) => `${ref.tables.length > 1 ? `<h3 class="rsub">${esc(t.title.replace(/^Tabla de medidas · /, ''))}</h3>` : ''}${table(t)}`).join('')}
    </div>
  </section>

  <section class="rsec" aria-labelledby="h-supply">
    <div class="container rcols">
      <div>
        <h2 id="h-supply">Presentación y ensambles</h2>
        <dl class="spec">${ref.supply.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </div>
      <div>
        <h2 id="h-warn">Advertencias</h2>
        <ul class="ticks ticks--warn">${ref.warnings.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="rsec band-dark band-dark--deep" aria-labelledby="h-cta">
    <div class="container rcta">
      <div>
        <h2 id="h-cta">¿Esta es su manguera?</h2>
        <p class="lead">Descargue el folleto con la ficha completa o pida un presupuesto con la referencia, el diámetro, la longitud y el fluido.</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${folleto}">Folleto de este producto</a>
          <a class="btn" href="${quote}">Contacte a un experto</a>
        </div>
      </div>
      <nav aria-label="Otras referencias">
        <p class="rcta__t">Otras referencias</p>
        <ul class="rothers">${others.map((r) => `<li><a href="${pageOf(r)}"><span class="mono">${r.code}</span>${esc(r.short)}</a></li>`).join('')}</ul>
      </nav>
    </div>
  </section>`;
};

const seo = (ref, title, desc) => {
  const url = SITE + pageOf(ref);
  const img = SITE + srcOf(ref.photo[1]);
  const share = `${SITE}img/og/${ref.slug}.jpg`; // 1200 × 630, JPG: WhatsApp y LinkedIn no siempre muestran WebP
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${ref.name} ${ref.code}`,
    sku: ref.code,
    category: 'Mangueras de silicona',
    description: ref.description.join(' '),
    image: [img, SITE + srcOf(ref.photoB[1])],
    url,
    brand: { '@type': 'Brand', name: 'Cauce' },
    additionalProperty: ref.keyfacts.map(([k, v, u]) => ({ '@type': 'PropertyValue', name: k, value: u ? `${v} (${u})` : v })),
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Referencias', item: SITE + '#referencias' },
      { '@type': 'ListItem', position: 3, name: `${ref.code} · ${ref.short}`, item: url },
    ],
  };
  return [
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="product">',
    '<meta property="og:site_name" content="Cauce · Mangueras de silicona">',
    '<meta property="og:locale" content="es_CO">',
    `<meta property="og:title" content="${attr(title)}">`,
    `<meta property="og:description" content="${attr(desc)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${share}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${attr(`Cauce ${ref.code}: ${ref.name}`)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">\n${json(product)}\n</script>`,
    `<script type="application/ld+json">\n${json(crumbs)}\n</script>`,
  ].join('\n');
};

const written = [];
for (const ref of C.REFS) {
  const quote = `index.html?ref=${encodeURIComponent(ref.code)}#cotizar`;
  const title = `${ref.name} ${ref.code} · Cauce`;
  const desc = clip(`${ref.code}: ${ref.subtitle} Medidas, construcción en corte, certificaciones y folleto técnico.`, 158);
  const html = TEMPLATE
    .replace('{{TITLE}}', esc(title))
    .replace('{{DESC}}', attr(desc))
    .replace('{{SEO}}', seo(ref, title, desc))
    .replace('{{MAIN}}', main(ref, quote))
    .replaceAll('{{QUOTE}}', quote)
    .replace('<body class="page-ref">', `<body class="page-ref" data-ref="${ref.slug}">`);
  if (html.includes('{{')) throw new Error('Quedó un marcador sin reemplazar en ' + pageOf(ref));
  fs.writeFileSync(path.join(ROOT, pageOf(ref)), html);
  written.push(pageOf(ref));
}

// sitemap.xml
// Fecha del último commit que tocó esos archivos (estable entre publicaciones); si no hay git, la del archivo.
const { execFileSync } = require('child_process');
const lastDate = (f) => {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', f], { cwd: ROOT, encoding: 'utf8' }).trim();
    if (d) return d;
  } catch { /* sin git */ }
  return fs.statSync(path.join(ROOT, f)).mtime.toISOString().slice(0, 10);
};
const mtime = (...files) => files.map(lastDate).sort().pop();
const urls = [
  { loc: SITE, lastmod: mtime('index.html', 'styles.css'), priority: '1.0' },
  ...C.REFS.map((r) => ({ loc: SITE + pageOf(r), lastmod: mtime('referencias.js', 'styles.css'), priority: '0.8' })),
  { loc: SITE + 'privacidad.html', lastmod: mtime('privacidad.html'), priority: '0.2' },
];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n') +
  '\n</urlset>\n');
written.push('sitemap.xml');

console.log('Generado:', written.join(', '));
