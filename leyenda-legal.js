/* Lameyer · leyenda legal «Próximamente» (stopgap until the site's full legal pack is published).
   Source: builds/legal/leyenda-proximamente/leyenda-legal.js · audit: audits/2026-12-06-legal/
   Usage (one line before </body>, copied file at the site root):
     <script src="leyenda-legal.js" data-modo="preliminar|actualizacion" data-contacto="correo@dominio" defer></script>
   - preliminar:    staging / concept / catalogue sites: content illustrative, not a binding offer.
   - actualizacion: live shops: the conditions confirmed in each order apply.
   Dismissal is kept in localStorage (a UI preference the user asked for: strictly necessary, no consent needed).
   It does NOT replace a privacy notice or consumer terms. Remove the line once the site's P1 items are closed. */
(() => {
  'use strict';
  const me = document.currentScript;
  const modo = (me && me.dataset.modo) || 'preliminar';
  const correo = (me && me.dataset.contacto) || '';
  // Country = the header flag (js/layout.jsx): clicked flag ('lm-locale'), else IP guess ('lm-geo'), else time zone.
  // México (actualizacion): policies updated on ACTUALIZADO_MX, present tense. España: still «Próximamente».
  const ACTUALIZADO_MX = '23/12/2026';
  const leer = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const pais = () => {
    const id = [leer('lm-locale'), leer('lm-geo')].find(v => v === 'es-ES' || v === 'es-MX');
    if (id) return id.slice(3);
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return /^(America|Pacific)\//.test(tz) ? 'MX' : 'ES';
  };
  // One dismissal per version of the text: closing «Próximamente» does not hide the México update.
  const clave = (mx) => (mx ? 'lm-leyenda-legal-mx-20261223' : 'lm-leyenda-legal-v1');

  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const contacto = correo
    ? `<a href="mailto:${correo}">${correo}</a>`
    : (en ? 'the contact channels on this site' : 'los canales de contacto de este sitio');
  const textos = (mx) => en ? {
    titulo: modo === 'preliminar' ? 'Preview version · Coming soon' : 'Legal notices being updated · Coming soon',
    texto: (modo === 'preliminar'
      ? 'This site is under development. Texts, prices, images and availability are illustrative, may change without notice and are not a binding offer until confirmed in writing. '
      : 'We are updating our legal notices. The price and conditions confirmed in your order are the ones that apply. ')
      + `Our full privacy notice and terms are coming soon. To access, correct or delete your personal data, or for any question, write to ${contacto}.`,
    cerrar: 'Got it',
  } : {
    titulo: modo === 'preliminar' ? 'Versión preliminar · Próximamente' : 'Avisos legales en actualización · Próximamente',
    texto: (modo === 'preliminar'
      ? 'Este sitio está en desarrollo. Textos, precios, imágenes y disponibilidad son ilustrativos, pueden cambiar sin previo aviso y no constituyen una oferta vinculante hasta su confirmación por escrito. '
      : 'Estamos actualizando nuestros avisos legales. El precio y las condiciones confirmados en tu pedido son los que aplican. ')
      + `Próximamente publicaremos el aviso de privacidad y los términos completos. Para ejercer tus derechos ARCO (acceso, rectificación, cancelación u oposición) o cualquier aclaración, escribe a ${contacto}.`,
    cerrar: 'Entendido',
  };
  const textosMX = {
    titulo: `Avisos legales actualizados · ${ACTUALIZADO_MX}`,
    texto: `Hemos actualizado nuestras políticas el ${ACTUALIZADO_MX}. El precio y las condiciones confirmados en tu pedido son los que aplican. `
      + 'Consulta el aviso de privacidad y los <a href="/pages/terminos/">términos y condiciones</a>. '
      + `Para ejercer tus derechos ARCO (acceso, rectificación, cancelación u oposición) o cualquier aclaración, escribe a ${contacto}.`,
    cerrar: 'Entendido',
  };

  const css = `#lm-leyenda{position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:min(380px,calc(100vw - 32px));
    background:#fff;color:#1d1d1f;border:1px solid #d6d6d6;border-left:4px solid #b8860b;border-radius:10px;
    box-shadow:0 8px 28px rgba(0,0,0,.18);padding:12px 14px;font:13px/1.45 system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
    #lm-leyenda strong{display:block;font-size:13px;margin-bottom:4px}#lm-leyenda p{margin:0 0 8px}
    #lm-leyenda a{color:inherit;text-decoration:underline}
    #lm-leyenda button{font:inherit;font-weight:600;border:1px solid #1d1d1f;background:#1d1d1f;color:#fff;border-radius:6px;padding:4px 12px;cursor:pointer}
    #lm-leyenda button:focus-visible{outline:2px solid #b8860b;outline-offset:2px}
    @media print{#lm-leyenda{display:none}}`;

  function mostrar() {
    const viejo = document.getElementById('lm-leyenda');
    if (viejo) viejo.remove();
    const mx = modo === 'actualizacion' && !en && pais() === 'MX';
    const KEY = clave(mx);
    if (leer(KEY) === '1') return;
    const T = mx ? textosMX : textos(mx);
    if (!document.getElementById('lm-leyenda-css')) {
      const st = document.createElement('style'); st.id = 'lm-leyenda-css'; st.textContent = css; document.head.appendChild(st);
    }
    const box = document.createElement('aside');
    box.id = 'lm-leyenda'; box.setAttribute('role', 'note'); box.setAttribute('aria-label', T.titulo);
    box.innerHTML = `<strong>${T.titulo}</strong><p>${T.texto}</p><button type="button">${T.cerrar}</button>`;
    box.querySelector('button').addEventListener('click', () => {
      try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
      box.remove();
    });
    document.body.appendChild(box);
  }
  if (document.body) mostrar(); else document.addEventListener('DOMContentLoaded', mostrar);
  // Clicking the other flag (or a flag in another tab) switches the notice to that country's text.
  window.addEventListener('lm-locale', () => setTimeout(mostrar, 0));
  window.addEventListener('storage', (e) => { if (e.key === 'lm-locale' || e.key === 'lm-geo') mostrar(); });
})();
