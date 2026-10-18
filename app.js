/* Progressive enhancement: content, links and case studies work without JS. */
(() => {
  const button = document.querySelector('.language');
  const elements = [...document.querySelectorAll('[data-en]')];
  const spanish = new Map(elements.map(el => [el, el.innerHTML]));
  let language = 'es';
  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'es';
    document.documentElement.lang = language;
    elements.forEach(el => { if (language === 'en') el.textContent = el.dataset.en; else el.innerHTML = spanish.get(el); });
    button.textContent = `${language === 'es' ? 'EN' : 'ES'} ↗`;
    button.setAttribute('aria-label', language === 'es' ? 'Read in English' : 'Leer en español');
    document.title = language === 'es' ? 'Mario A. Millet — Arquitectura de software y desarrollo full stack' : 'Mario A. Millet — Software Architect & Full Stack Engineer';
    document.querySelector('.copy-status').textContent = '';
    document.querySelector('.mobile-nav summary').setAttribute('aria-label', language === 'es' ? 'Menú' : 'Menu');
    try { localStorage.setItem('mm-language', language); } catch { /* Storage optional */ }
  }
  button.hidden = false;
  button.addEventListener('click', () => setLanguage(language === 'es' ? 'en' : 'es'));
  try { if (localStorage.getItem('mm-language') === 'en') setLanguage('en'); } catch { /* Storage optional */ }
  const menu = document.querySelector('.mobile-nav');
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.open = false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.open = false; });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
  const copy = document.querySelector('#copy-email');
  if (navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('mariomillet2b@gmail.com'); document.querySelector('.copy-status').textContent = language === 'es' ? 'Correo copiado.' : 'Email copied.'; }
      catch { document.querySelector('.copy-status').textContent = language === 'es' ? 'Puedes copiar la dirección del enlace de arriba.' : 'You can copy the email address from the link above.'; }
    });
  }
})();
