/**
 * GSAP PARALLAX & STORYTELLING
 * ================================================
 * Efectos avanzados con ScrollTrigger.
 *
 * Principios de rendimiento:
 *  · scrub numérico (no booleano) → suaviza el seguimiento del scroll
 *  · solo transform/opacity → sin reflows en el compositor
 *  · will-change en los targets críticos (puesto en CSS)
 *  · invalidateOnRefresh para recalcular posiciones tras resize
 */

import { gsap }          from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Guard global — se evalúa una vez al cargar el módulo
const REDUCED = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ------------------------------------------------
// PARALLAX BACKGROUNDS
// ------------------------------------------------
export function initParallax() {
  if (REDUCED) return
  gsap.utils.toArray('[data-parallax]').forEach(section => {
    const bg = section.querySelector('[data-parallax-bg]')
    if (!bg) return

    gsap.fromTo(bg,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,           // número > 0 = lag suavizado (1.5s de inercia)
          invalidateOnRefresh: true,
        }
      }
    )
  })
}

// ------------------------------------------------
// PINNED STORY
// ------------------------------------------------
export function initPinnedStory() {
  if (REDUCED) return
  const container = document.querySelector('.pinned-story')
  if (!container) return

  const steps    = gsap.utils.toArray('.pinned-story__step', container)
  const dots     = gsap.utils.toArray('.pinned-story__dot',  container)
  const progress = container.querySelector('.pinned-story__progress-bar')
  const bgImg    = container.querySelector('[data-parallax-bg]')

  if (!steps.length) return

  gsap.set(steps[0],        { opacity: 1, y: 0 })
  gsap.set(steps.slice(1),  { opacity: 0, y: 40 })
  if (dots[0]) dots[0].classList.add('is-active')

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      pin: true,
      start: 'top top',
      end: `+=${steps.length * 100}vh`,
      scrub: 1.2,             // suavizado — evita tirones en la animación pinneada
      invalidateOnRefresh: true,
      onUpdate(self) {
        if (progress) progress.style.height = `${self.progress * 100}%`
        const idx = Math.round(self.progress * (steps.length - 1))
        dots.forEach((d, i) => d.classList.toggle('is-active', i === idx))
      }
    }
  })

  // Zoom suave en el bg durante el pin
  if (bgImg) {
    tl.fromTo(bgImg,
      { scale: 1.0 },
      { scale: 1.06, ease: 'none' },
      0
    )
  }

  steps.forEach((step, i) => {
    const isLast   = i === steps.length - 1
    const position = i / (steps.length - 1)

    if (i > 0) {
      tl.fromTo(step,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' },
        position - 0.15
      )
    }

    if (!isLast) {
      tl.to(step,
        { opacity: 0, y: -40, duration: 0.25, ease: 'power2.in' },
        position + 0.2
      )
    }
  })
}

// ------------------------------------------------
// WORD-BY-WORD TEXT REVEAL
// ------------------------------------------------
export function initTextReveal() {
  if (REDUCED) return
  gsap.utils.toArray('[data-text-reveal]').forEach(el => {
    const words = []

    el.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/(\s+)/).forEach(part => {
          if (part.trim()) {
            words.push(
              `<span data-word-wrap><span data-word-inner>${part}</span></span>`
            )
          } else if (part) {
            words.push(part)
          }
        })
      } else {
        words.push(node.outerHTML || '')
      }
    })

    el.innerHTML = words.join('')

    const inners = el.querySelectorAll('[data-word-inner]')
    if (!inners.length) return

    gsap.fromTo(inners,
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.035,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    )
  })
}

// ------------------------------------------------
// CLIP-PATH IMAGE REVEAL
// ------------------------------------------------
export function initClipReveal() {
  if (REDUCED) return
  gsap.utils.toArray('[data-clip-reveal]').forEach(el => {
    gsap.fromTo(el,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.1,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    )
  })
}

// ------------------------------------------------
// STATS SHOWCASE — entrada dramática
// ------------------------------------------------
export function initStatsShowcase() {
  if (REDUCED) return
  const items = gsap.utils.toArray('.stats-showcase__item')
  if (!items.length) return

  items.forEach((item, i) => {
    const num = item.querySelector('.stats-showcase__number')

    gsap.fromTo(num,
      { opacity: 0, yPercent: 60, scale: 0.8 },
      {
        opacity: 1,
        yPercent: 0,
        scale: 1,
        duration: 0.85,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    )

    const label = item.querySelector('.stats-showcase__label')
    if (label) {
      gsap.fromTo(label,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: i * 0.1 + 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none none',
          }
        }
      )
    }
  })
}

// ------------------------------------------------
// SCROLLING TICKER
// ------------------------------------------------
export function initTicker() {
  const tracks = gsap.utils.toArray('.text-ticker__track')
  tracks.forEach(track => {
    const clone = track.cloneNode(true)
    track.parentElement.appendChild(clone)

    gsap.fromTo([track, clone],
      { xPercent: 0 },
      {
        xPercent: -100,
        ease: 'none',
        duration: 14,
        repeat: -1,
        modifiers: {
          xPercent: gsap.utils.unitize(x => parseFloat(x) % -100)
        }
      }
    )
  })
}

// ------------------------------------------------
// PHOTO PANELS — reveals
// ------------------------------------------------
export function initPhotoPanelReveals() {
  if (REDUCED) return
  gsap.utils.toArray('.photo-panel__eyebrow').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  })

  gsap.utils.toArray('.photo-panel__headline').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  })

  gsap.utils.toArray('.photo-panel__lead').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, delay: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } }
    )
  })
}

// ------------------------------------------------
// HOST NATIONS
// ------------------------------------------------
export function initHostNationsReveal() {
  if (REDUCED) return
  const flags = gsap.utils.toArray('.host-nations__flag-item')
  if (!flags.length) return

  gsap.fromTo(flags,
    { opacity: 0, y: 60, scale: 0.8 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: '.host-nations__flags',
        start: 'top 80%',
        toggleActions: 'play none none none',
      }
    }
  )
}

// ------------------------------------------------
// HERO PARALLAX — vídeo se mueve ligeramente al scroll
// Solo usa transform: translateY → compositor GPU puro, sin reflow.
// ------------------------------------------------
export function initHeroParallax() {
  if (REDUCED) return
  const hero    = document.querySelector('.editorial-hero')
  const bgVideo = hero?.querySelector('.editorial-hero__bg-video')
  const content = hero?.querySelector('.editorial-hero__content')

  if (!hero) return

  // Vídeo/poster: parallax suave — menos intensidad para evitar saltos
  if (bgVideo) {
    gsap.to(bgVideo, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 2.0,             // alta inercia = muy fluido
        invalidateOnRefresh: true,
      }
    })
  }

  // Contenido: fade-out elegante al salir
  if (content) {
    gsap.to(content, {
      opacity: 0,
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'center center',
        end: 'bottom top',
        scrub: 1.5,
        invalidateOnRefresh: true,
      }
    })
  }
}
