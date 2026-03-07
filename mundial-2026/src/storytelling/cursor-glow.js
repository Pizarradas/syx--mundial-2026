/**
 * CURSOR GLOW — Spotlight editorial
 * ================================================
 * Efecto de luz ambiental que sigue el cursor en secciones
 * oscuras. Da una sensación de revista de lujo / dirección de arte.
 *
 * Solo se activa:
 *  - En dispositivos con hover real (no táctiles)
 *  - Si el usuario NO tiene prefers-reduced-motion
 *  - Cuando el cursor está sobre una sección oscura
 *
 * El movimiento usa lerp (interpolación lineal) para suavizar
 * y crear un arrastre elegante.
 */

export function initCursorGlow() {
  // Solo en dispositivos con puntero/hover real
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // Crear el elemento glow
  const glow = document.createElement('div')
  glow.className = 'cursor-glow'
  glow.setAttribute('aria-hidden', 'true')
  document.body.appendChild(glow)

  let mouseX  = -1000
  let mouseY  = -1000
  let glowX   = -1000
  let glowY   = -1000
  let rafId   = null
  let isActive = false

  // Factor de suavizado — menor = más arrastre
  const LERP = 0.09

  // Secciones oscuras donde se activa el glow
  const darkSections = document.querySelectorAll(
    [
      '.editorial-hero',
      '.photo-panel',
      '.stats-showcase',
      '.pinned-story',
      '.host-nations',
      '.photo-divider',
      '.text-ticker',
    ].join(', ')
  )

  darkSections.forEach(section => {
    section.addEventListener('mouseenter', () => {
      isActive = true
      glow.classList.add('is-visible')
    })
    section.addEventListener('mouseleave', () => {
      isActive = false
      glow.classList.remove('is-visible')
    })
  })

  // Actualizar posición del ratón
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX
    mouseY = e.clientY
  })

  // Loop de animación con lerp
  function tick() {
    glowX += (mouseX - glowX) * LERP
    glowY += (mouseY - glowY) * LERP

    glow.style.left = `${glowX}px`
    glow.style.top  = `${glowY}px`

    rafId = requestAnimationFrame(tick)
  }

  tick()

  // Limpiar en caso de hot-reload (Vite HMR)
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      cancelAnimationFrame(rafId)
      glow.remove()
    })
  }
}
