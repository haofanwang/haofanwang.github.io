(() => {
  const key = 'site-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  let button;

  try {
    preference = localStorage.getItem(key);
  } catch {
    // A blocked storage API should not disable the switch.
  }

  function applyTheme() {
    const dark = preference ? preference === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    if (!button) return;

    // The blog uses a Bootstrap icon, the homepage has inline SVGs.
    const icon = button.querySelector('i');
    if (icon) {
      icon.className = dark ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    } else {
      button.setAttribute('aria-pressed', String(dark));
    }
  }

  function bindButton() {
    button = document.getElementById('theme-toggle');
    if (!button) return;
    button.hidden = false;
    applyTheme();
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Keep the choice for this page only.
      }
    });
  }

  applyTheme();
  system.addEventListener('change', applyTheme);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindButton);
  } else {
    bindButton();
  }
})();
