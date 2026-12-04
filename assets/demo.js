// Tema claro u oscuro para todo el demo, y el botón «Menú» en pantallas angostas.
(() => {
  const KEY = 'repuntella-demo-theme';
  let theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const apply = () => {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-demo-theme]').forEach((b) => {
      b.setAttribute('aria-pressed', String(theme === 'dark'));
      b.querySelector('span').textContent = theme === 'dark' ? 'Claro' : 'Oscuro';
    });
  };
  apply();
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-demo-theme]');
    if (t) {
      theme = theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, theme); } catch (err) { /* sin almacenamiento: solo esta página */ }
      apply();
      return;
    }
    const menu = e.target.closest('.side .mn');
    if (menu) {
      const side = menu.closest('.side');
      const open = side.classList.toggle('demo-open');
      menu.setAttribute('aria-expanded', String(open));
    }
  });
})();
