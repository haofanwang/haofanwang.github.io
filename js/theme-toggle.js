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

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (btn) {
      btn.innerHTML = theme === DARK
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    }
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
