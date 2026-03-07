/**
 * GSAP TIMELINE ANIMATION
 * Animación del timeline de fases del torneo.
 * Progresión visual de stages cuando el usuario hace scroll.
 */

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Anima la línea del timeline de fases.
 */
export function initStageTimeline() {
  const timeline = document.querySelector('.stage-timeline')
  if (!timeline) return

  const items = timeline.querySelectorAll('.stage-timeline__item')
  if (!items.length) return

  gsap.fromTo(items,
    { opacity: 0, scale: 0.85, y: 12 },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 80%',
      }
    }
  )
}

/**
 * Anima las barras de comparación de la vista Compare.
 */
export function initCompareBars() {
  document.querySelectorAll('.compare-stat__bar-fill').forEach(bar => {
    const targetWidth = bar.style.width || '0%'
    bar.style.width = '0%'

    gsap.to(bar, {
      width: targetWidth,
      duration: 1.0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: bar.closest('.compare-stat'),
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    })
  })
}

/**
 * Transición de página saliente.
 * Aplica un fade-out rápido antes de navegar.
 */
export function pageTransitionOut(href) {
  gsap.to('.page-wrap', {
    opacity: 0,
    y: -8,
    duration: 0.25,
    ease: 'power2.in',
    onComplete: () => { window.location.href = href }
  })
}

/**
 * Transición de página entrante.
 * Fade-in del contenido al cargar la página.
 */
export function pageTransitionIn() {
  gsap.from('.page-main', {
    opacity: 0,
    y: 12,
    duration: 0.5,
    ease: 'power3.out',
    delay: 0.1
  })
}
