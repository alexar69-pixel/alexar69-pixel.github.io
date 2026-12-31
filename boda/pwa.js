(() => {
  const button = document.getElementById('boda-install');
  const help = document.getElementById('boda-install-help');
  if (!button || !help) return;
  let prompt = null;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const hide = () => { button.hidden = true; help.hidden = true; };
  if (standalone()) hide();
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    prompt = event;
    if (!standalone()) button.hidden = false;
  });
  window.addEventListener('appinstalled', () => { prompt = null; hide(); });
  button.addEventListener('click', async () => {
    if (standalone()) return hide();
    if (prompt) {
      const current = prompt;
      prompt = null;
      try {
        await current.prompt();
        const result = await current.userChoice;
        if (result.outcome === 'accepted') { hide(); return; }
      } catch (_) { /* show manual instructions */ }
    }
    help.hidden = !help.hidden;
    button.setAttribute('aria-expanded', String(!help.hidden));
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', {scope:'./'}).catch(error => {
      console.warn('Modo sin conexión no disponible', error);
    });
  }
})();
