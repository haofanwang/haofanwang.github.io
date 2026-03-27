(function() {
  var THEME_KEY = 'site-theme';
  var LIGHT = 'light';
  var DARK = 'dark';
  var btn = document.getElementById('theme-toggle');
  var html = document.documentElement;

  function getSavedTheme() {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return DARK;
    return LIGHT;
  }

  /* Match Pingchuan Ma: sun = light mode active, moon = dark mode active (Bootstrap Icons). */
  function setToggleIcon(theme) {
    if (!btn) return;
    var icon = btn.querySelector('i');
    var cls = theme === DARK ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    if (icon) {
      icon.className = cls;
    } else {
      btn.innerHTML = '<i class="' + cls + '" aria-hidden="true"></i>';
    }
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    setToggleIcon(theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    applyTheme(html.getAttribute('data-theme') === DARK ? LIGHT : DARK);
  }

  applyTheme(getSavedTheme());

  if (btn) btn.addEventListener('click', toggleTheme);

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? DARK : LIGHT);
      }
    });
  }
})();
