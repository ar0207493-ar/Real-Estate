/* Local-only document interactions. No network services or tracking. */
(() => {
  'use strict';
  function message(title, detail) {
    let dialog = document.getElementById('darna-local-notice');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'darna-local-notice';
      dialog.className = 'darna-local-notice';
      dialog.innerHTML = '<button type="button" aria-label="Close message">×</button><h2></h2><p></p>';
      document.body.append(dialog);
      dialog.querySelector('button').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    }
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('p').textContent = detail;
    if (!dialog.open) dialog.showModal();
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const url = new URL(href, location.href);
    if (url.origin !== location.origin || /^\/local-service(?:\/|$)/.test(url.pathname)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      message('Available locally', 'This copy runs on your PC. External websites, account sign-in and online services are disconnected.');
      return;
    }
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Use saved complete documents rather than requesting server navigation data.
    if (!link.hasAttribute('download') && !/\.(?:pdf|svg|png|jpg|webp|avif)$/i.test(url.pathname)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      location.assign(url.pathname + url.search + url.hash);
    }
  }, true);
  document.addEventListener('submit', event => {
    if(event.target.matches('.darna-agents-find,.darna-blog-find,.darna-places-find,.darna-contact-form'))return;
    event.preventDefault();
    event.stopImmediatePropagation();
    message('Local preview', 'This form is disconnected from online services. No message, subscription or enquiry has been sent.');
  }, true);
  // Webpack's optional deployment prefetch is disabled; all actual assets are local.
  window.__DARNA_LOCAL__ = true;
  document.documentElement.dataset.darnaPage = location.pathname;
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      if(document.querySelector('.darna-photography-note'))return;
      const note=document.createElement('aside');
      note.className='darna-photography-note';
      note.innerHTML='Independent architectural photography. <a href="/photography-credits.html">Photo credits</a>';
      const footer=document.querySelector('footer');
      if(footer)footer.append(note);else document.body.append(note);
    },1600);
  },{once:true});
})();
