const root = document.documentElement;
const preference = matchMedia('(prefers-color-scheme: dark)');
/** Synchronize native browser colors with the platform override. @returns {void} */
function syncTheme() {
  const theme = root.dataset.theme;
  root.style.colorScheme = theme === 'dark' || theme === 'light' ? theme : preference.matches ? 'dark' : 'light';
}
preference.addEventListener('change', syncTheme);
new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
syncTheme();
