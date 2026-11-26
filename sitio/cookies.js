/* Cauce · consentimiento de cookies.
 * Pinta el aviso, el panel de preferencias y el botón flotante. Guarda la elección en la cookie propia
 * "cauce_consent" durante 180 días. Los scripts opcionales se declaran desactivados y solo se cargan con permiso:
 *   <script type="text/plain" data-consent="analitica" data-src="https://..."></script>
 *   <script type="text/plain" data-consent="marketing">/* código *\/</script>
 * Cualquier elemento con [data-cookie-prefs] abre el panel. API: window.cauceConsent.get() / .open().
 * Si la página usa gtag (Google Analytics 4 / Ads), se envía la actualización de Consent Mode v2. */
(() => {
  const NAME = 'cauce_consent';
  const VERSION = 1; // súbala cuando cambien las categorías: el aviso vuelve a aparecer
  const DAYS = 180;
  const POLICY = 'privacidad.html#cookies';
  // Prefijos de cookies que se borran si el visitante retira el permiso
  const PURGE = { analitica: ['_ga', '_gid', '_gat', '_clck', '_clsk', '_hj'], marketing: ['_fbp', '_fbc', '_gcl', 'IDE', 'li_'] };

  const read = () => {
    const raw = document.cookie.split('; ').find((c) => c.startsWith(NAME + '='));
    if (!raw) return null;
    try {
      const v = JSON.parse(decodeURIComponent(raw.slice(NAME.length + 1)));
      return v && v.v === VERSION ? v : null;
    } catch { return null; }
  };
  const write = (choice) => {
    const v = { v: VERSION, necesarias: true, analitica: !!choice.analitica, marketing: !!choice.marketing, fecha: new Date().toISOString() };
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${NAME}=${encodeURIComponent(JSON.stringify(v))}; Max-Age=${DAYS * 86400}; Path=/; SameSite=Lax${secure}`;
    return v;
  };
  const purge = (prefixes) => {
    const host = location.hostname;
    const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
    document.cookie.split('; ').forEach((c) => {
      const name = c.split('=')[0];
      if (!prefixes.some((p) => name.startsWith(p))) return;
      domains.forEach((d) => { document.cookie = `${name}=; Max-Age=0; Path=/${d ? '; Domain=' + d : ''}`; });
    });
  };

  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.4A9 9 0 1 1 11.6 3a3 3 0 0 0 3.4 3.6 3 3 0 0 0 3.6 3.4 3 3 0 0 0 2.4 2.4z"/><circle cx="8.5" cy="10" r="1.1"/><circle cx="12" cy="15.5" r="1.1"/><circle cx="16" cy="13.5" r="0.9"/><circle cx="8" cy="15" r="0.8"/></svg>';

  const categories = [
    { id: 'necesarias', name: 'Necesarias', fixed: true, text: 'Hacen funcionar el sitio y guardan esta elección. No se pueden desactivar y no identifican a nadie.' },
    { id: 'analitica', name: 'Analítica', text: 'Cuentan visitas y muestran qué secciones se consultan, para mejorar la página. Hoy el sitio no usa ninguna.' },
    { id: 'marketing', name: 'Marketing', text: 'Permiten medir campañas y mostrar anuncios de Cauce en otros sitios. Hoy el sitio no usa ninguna.' },
  ];

  // ---------- DOM ----------
  const banner = document.createElement('section');
  banner.className = 'ck-banner';
  banner.setAttribute('aria-label', 'Aviso de cookies');
  banner.hidden = true;
  banner.innerHTML = `
    <div class="ck-banner__head">${icon}<h2>Cookies en este sitio</h2></div>
    <p>Usamos cookies necesarias para que la página funcione. Con su permiso, también usaríamos cookies de analítica y marketing. Puede aceptarlas, rechazarlas o elegir cuáles. <a class="link" href="${POLICY}">Política de cookies</a></p>
    <div class="ck-actions">
      <button class="btn btn--primary" type="button" data-ck="all">Aceptar todas</button>
      <button class="btn" type="button" data-ck="none">Rechazar</button>
      <button class="ck-textbtn" type="button" data-ck="open">Configurar</button>
    </div>`;

  const dlg = document.createElement('dialog');
  dlg.className = 'ck-dlg';
  dlg.setAttribute('aria-labelledby', 'ck-title');
  dlg.innerHTML = `
    <form method="dialog" class="ck-dlg__in">
      <div class="ck-dlg__head">
        <h2 id="ck-title">Preferencias de cookies</h2>
        <button class="ck-close" type="button" data-ck="close" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <p class="ck-dlg__lead">Elija qué cookies permite. Puede cambiar esta decisión cuando quiera desde el botón de la galleta o desde el pie de página. <a class="link" href="${POLICY}">Ver la política de cookies</a></p>
      <ul class="ck-cats">
        ${categories.map((c) => `
        <li class="ck-cat">
          <div class="ck-cat__row">
            <label for="ck-${c.id}">${c.name}</label>
            ${c.fixed ? '<span class="ck-always">Siempre activas</span>' : ''}
            <input class="ck-switch" id="ck-${c.id}" type="checkbox" role="switch" ${c.fixed ? 'checked disabled' : ''} aria-describedby="ck-${c.id}-d">
          </div>
          <p id="ck-${c.id}-d">${c.text}</p>
        </li>`).join('')}
      </ul>
      <div class="ck-actions ck-actions--dlg">
        <button class="btn" type="button" data-ck="none">Rechazar todas</button>
        <button class="btn" type="button" data-ck="save">Guardar selección</button>
        <button class="btn btn--primary" type="button" data-ck="all">Aceptar todas</button>
      </div>
    </form>`;

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'ck-fab';
  fab.hidden = true;
  fab.setAttribute('data-cookie-prefs', '');
  fab.innerHTML = `${icon}<span>Preferencias de cookies</span>`;
  fab.setAttribute('aria-label', 'Preferencias de cookies');

  // ---------- Behaviour ----------
  let state = read();
  const activated = new Set();

  const apply = (v) => {
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach((old) => {
      if (!v[old.dataset.consent] || old.dataset.ckDone) return;
      const s = document.createElement('script');
      [...old.attributes].forEach((a) => { if (!['type', 'data-consent', 'data-src'].includes(a.name)) s.setAttribute(a.name, a.value); });
      if (old.dataset.src) s.src = old.dataset.src; else s.textContent = old.textContent;
      old.dataset.ckDone = '1';
      activated.add(old.dataset.consent);
      old.after(s);
    });
    if (typeof window.gtag === 'function') {
      const g = (on) => (on ? 'granted' : 'denied');
      window.gtag('consent', 'update', { analytics_storage: g(v.analitica), ad_storage: g(v.marketing), ad_user_data: g(v.marketing), ad_personalization: g(v.marketing) });
    }
    document.dispatchEvent(new CustomEvent('cauce:consent', { detail: v }));
  };

  const decide = (choice) => {
    const prev = state;
    state = write(choice);
    let reload = false;
    ['analitica', 'marketing'].forEach((k) => {
      if (prev && prev[k] && !state[k]) { purge(PURGE[k]); if (activated.has(k)) reload = true; }
    });
    banner.hidden = true;
    fab.hidden = false;
    if (dlg.open) dlg.close();
    if (reload) { location.reload(); return; }
    apply(state);
  };

  const open = () => {
    categories.forEach((c) => { if (!c.fixed) dlg.querySelector('#ck-' + c.id).checked = !!(state && state[c.id]); });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.querySelector('.ck-close').focus();
  };

  const onClick = (e) => {
    const b = e.target.closest('[data-ck]');
    if (!b) return;
    const act = b.dataset.ck;
    if (act === 'all') decide({ analitica: true, marketing: true });
    else if (act === 'none') decide({ analitica: false, marketing: false });
    else if (act === 'save') decide({ analitica: dlg.querySelector('#ck-analitica').checked, marketing: dlg.querySelector('#ck-marketing').checked });
    else if (act === 'open') open();
    else if (act === 'close') dlg.close();
  };
  banner.addEventListener('click', onClick);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); else onClick(e); });
  dlg.addEventListener('close', () => { if (!state) banner.hidden = false; });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-cookie-prefs]');
    if (t) { e.preventDefault(); open(); }
  });

  const mount = () => {
    document.body.append(banner, dlg, fab);
    if (state) { fab.hidden = false; apply(state); } else banner.hidden = false;
  };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  window.cauceConsent = { get: () => state, open };
})();
