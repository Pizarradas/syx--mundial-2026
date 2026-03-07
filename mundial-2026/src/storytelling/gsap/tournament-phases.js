/**
 * TOURNAMENT PHASES — Scroll-pinned animation
 *
 * Estrategia anti-solapamiento:
 * 1. Cada step tiene fondo sólido (CSS) → tapa el de atrás aunque se crucen.
 * 2. El step entrante sube a z-index 3 (encima de todo) desde el primer frame.
 * 3. La transición es entrada-inmediata + salida simultánea → efecto "diapositiva encima".
 * 4. Se usa gsap.killTweensOf() para cancelar cualquier tween previo en conflicto.
 */

import { gsap }          from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initTournamentPhases() {
  const container = document.querySelector('.tournament-phases')
  if (!container) return

  const steps    = gsap.utils.toArray('.tp-step', container)
  const dots     = gsap.utils.toArray('.tp-dot',  container)
  const progress = container.querySelector('.tournament-phases__progress-bar')

  if (steps.length < 2) return

  // ── Estado inicial ──────────────────────────────────────────────────────
  gsap.set(steps,    { opacity: 0, y: 60, zIndex: 1, pointerEvents: 'none' })
  gsap.set(steps[0], { opacity: 1, y: 0,  zIndex: 2, pointerEvents: 'auto' })
  if (dots[0]) dots[0].classList.add('is-active')

  let activeIdx = 0
  let isAnimating = false

  // ── Transición discreta con z-index ─────────────────────────────────────
  function goTo(nextIdx) {
    if (nextIdx === activeIdx) return

    const leaving  = steps[activeIdx]
    const entering = steps[nextIdx]
    const dir      = nextIdx > activeIdx ? 1 : -1

    // Cancela cualquier tween previo en estos elementos
    gsap.killTweensOf([leaving, entering])

    // El entrante sube al frente INMEDIATAMENTE antes de animar
    // → su fondo sólido tapa al saliente desde el primer frame
    gsap.set(entering, { zIndex: 3, opacity: 0, y: 55 * dir, pointerEvents: 'none' })
    gsap.set(leaving,  { zIndex: 2 })

    // Resto de steps quedan al fondo
    steps.forEach((s, i) => {
      if (i !== nextIdx && i !== activeIdx) gsap.set(s, { zIndex: 1 })
    })

    // Salida del step actual (se va hacia atrás mientras el entrante llega)
    gsap.to(leaving, {
      opacity: 0,
      y:       -40 * dir,
      duration: 0.42,
      ease:     'power2.in',
      overwrite: true,
      onComplete() {
        gsap.set(leaving, { zIndex: 1, pointerEvents: 'none' })
      }
    })

    // Entrada del nuevo step — sin delay porque ya está encima por z-index
    gsap.to(entering, {
      opacity: 1,
      y:       0,
      duration: 0.50,
      ease:     'power3.out',
      overwrite: true,
      onComplete() {
        gsap.set(entering, { zIndex: 2, pointerEvents: 'auto' })
        isAnimating = false
      }
    })

    activeIdx  = nextIdx
    isAnimating = true
  }

  // ── ScrollTrigger pin ──────────────────────────────────────────────────
  ScrollTrigger.create({
    trigger: container,
    pin:     true,
    start:   'top top',
    end:     `+=${(steps.length - 1) * 120}vh`,
    invalidateOnRefresh: true,

    onUpdate(self) {
      // Barra de progreso
      if (progress) progress.style.height = `${self.progress * 100}%`

      const rawIdx = self.progress * (steps.length - 1)
      const newIdx = Math.min(Math.round(rawIdx), steps.length - 1)

      // Dots siempre sincronizados
      dots.forEach((d, i) => d.classList.toggle('is-active', i === newIdx))

      // Solo dispara la transición cuando cambia el índice
      if (newIdx !== activeIdx) {
        goTo(newIdx)
      }
    }
  })
}
