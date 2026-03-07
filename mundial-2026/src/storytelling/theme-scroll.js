/**
 * THEME SCROLL — Acento cromático dinámico por capítulos
 * ================================================
 * En lugar de cambiar el tema completo (que generaba saltos bruscos de
 * background + tipografía + colores), ahora solo muta UNA propiedad CSS:
 *   --scroll-accent
 *
 * Esta variable se define como @property animable en CSS, por lo que la
 * transición entre colores es completamente suave (interpolación de color
 * en el espacio OKLCh) sin ningún lag ni salto.
 *
 * Paleta de acento — mascotas oficiales del Mundial 2026:
 *  EDITORIAL  → oklch(0.68 0.155 66)   — Tezcat (jaguar)  ámbar dorado  🇲🇽 México
 *  EVENT      → oklch(0.54 0.235 27)   — Pibe   (alce)    rojo vermillón 🇨🇦 Canadá
 *  IMMERSIVE  → oklch(0.52 0.215 256)  — Striker (águila) azul royal     🇺🇸 EE.UU.
 *
 * HTML:
 *   <section data-accent-trigger="event" data-theme-label="Chapter 03">
 *
 * El chapter indicator actualiza su dot y su label con esta información.
 */

import { gsap }          from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ROOT = document.documentElement

// Paleta de acento — colores oficiales de las mascotas del Mundial 2026
// Cada acento = una nación anfitriona = una mascota
const ACCENT = {
  editorial: 'oklch(0.68 0.155 66)',    // Tezcat (jaguar)  — ámbar dorado  — México  🇲🇽
  event:     'oklch(0.54 0.235 27)',    // Pibe   (alce)    — rojo vermillón — Canadá  🇨🇦
  immersive: 'oklch(0.52 0.215 256)',   // Striker (águila) — azul royal     — EE.UU.  🇺🇸
}

// Estado
let accentScrollReady = false
let lastAccent        = 'editorial'

// Bloquea cambios durante los primeros 600ms de carga
// para que ScrollTrigger no dispare en la inicialización
setTimeout(() => { accentScrollReady = true }, 600)

/**
 * Aplica el nuevo color de acento con transición CSS suave.
 * Solo actúa si el usuario ha hecho scroll (accentScrollReady = true).
 */
function applyAccent(name, label = '') {
  if (!accentScrollReady)  return
  if (name === lastAccent) return
  const color = ACCENT[name]
  if (!color) return

  lastAccent = name

  // La transición ocurre 100% en CSS gracias a @property --scroll-accent
  ROOT.style.setProperty('--scroll-accent', color)

  // Actualizar chapter indicator
  const dot   = document.querySelector('.chapter-indicator__dot')
  const lbl   = document.querySelector('.chapter-indicator__label')
  if (dot) dot.dataset.accent = name
  if (lbl && label) lbl.textContent = label

  // Actualizar botones del theme-switcher si existen
  document.querySelectorAll('[data-theme]').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.theme === name ? 'true' : 'false')
    btn.classList.toggle('is-active', btn.dataset.theme === name)
  })

  window.dispatchEvent(new CustomEvent('syx:accent-change', {
    detail: { accent: name, color, label }
  }))
}

/**
 * Inicializa el sistema de acento dinámico por scroll.
 */
export function initThemeScroll() {
  const triggers = document.querySelectorAll('[data-accent-trigger]')
  if (!triggers.length) return

  const triggerList = Array.from(triggers)

  triggerList.forEach((section, index) => {
    const targetAccent = section.dataset.accentTrigger
    const label        = section.dataset.themeLabel || ''

    // Acento previo: el de la sección anterior, o editorial si es la primera
    const prevAccent = index === 0
      ? 'editorial'
      : triggerList[index - 1].dataset.accentTrigger || 'editorial'

    ScrollTrigger.create({
      trigger:  section,
      // El centro de la sección debe llegar al 58% del viewport
      // → asegura que el bloque es claramente visible antes del cambio
      start:    'center 58%',
      end:      'center 42%',

      onEnter:     () => applyAccent(targetAccent, label),
      onEnterBack: () => applyAccent(targetAccent, label),
      onLeave:     () => {
        // Al salir hacia abajo, preparar el siguiente acento
        const next = triggerList[index + 1]?.dataset.accentTrigger
        if (next) applyAccent(next, triggerList[index + 1]?.dataset.themeLabel || '')
      },
      onLeaveBack: () => applyAccent(prevAccent, ''),
    })
  })
}

/**
 * Chapter indicator — aparece tras 200px de scroll.
 */
export function initChapterIndicator() {
  const indicator = document.querySelector('.chapter-indicator')
  if (!indicator) return

  ScrollTrigger.create({
    start:       200,
    onEnter:     () => indicator.classList.add('is-visible'),
    onLeaveBack: () => indicator.classList.remove('is-visible'),
  })

  window.addEventListener('syx:accent-change', ({ detail }) => {
    const dot = indicator.querySelector('.chapter-indicator__dot')
    if (dot) dot.dataset.accent = detail.accent
    const lbl = indicator.querySelector('.chapter-indicator__label')
    if (lbl && detail.label) lbl.textContent = detail.label
  })
}
