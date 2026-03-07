/**
 * THEME SWITCHER
 * Gestiona el cambio de tema entre editorial, event e immersive.
 * Persiste la selección en localStorage.
 */

const THEMES       = ['editorial', 'event', 'immersive']
const STORAGE_KEY  = 'mundial26_theme'
const DEFAULT_THEME = 'editorial'

export function getCurrentTheme() {
  return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME
}

export function setTheme(theme) {
  if (!THEMES.includes(theme)) return

  document.documentElement.setAttribute('data-syx-theme', theme)
  localStorage.setItem(STORAGE_KEY, theme)

  // Actualizar botones activos
  document.querySelectorAll('.theme-switcher__btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.theme === theme)
    btn.setAttribute('aria-pressed', btn.dataset.theme === theme)
  })

  // Disparar evento para que otros módulos reaccionen
  document.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }))
}

export function initThemeSwitcher() {
  // Aplicar tema guardado al cargar
  const saved = getCurrentTheme()
  document.documentElement.setAttribute('data-syx-theme', saved)

  // Bind a los botones del theme switcher
  document.querySelectorAll('.theme-switcher__btn').forEach(btn => {
    const theme = btn.dataset.theme
    btn.classList.toggle('is-active', theme === saved)
    btn.setAttribute('aria-pressed', theme === saved)

    btn.addEventListener('click', () => setTheme(theme))
  })
}
