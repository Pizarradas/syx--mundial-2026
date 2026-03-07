/**
 * GSAP REVEALS
 * Animaciones de entrada por scroll para elementos editoriales.
 * Usa ScrollTrigger para activar cuando el elemento entra en viewport.
 */

import { gsap }                   from 'gsap'
import { ScrollTrigger }          from 'gsap/ScrollTrigger'
import { SplitText }              from 'gsap/SplitText'
import { ScrambleTextPlugin }     from 'gsap/ScrambleTextPlugin'

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

// Guard global — se evalúa una vez al cargar el módulo
const REDUCED = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ─────────────────────────────────────────────────────────────────────────────
// Traducciones de "Greatest" en los idiomas de las 48 naciones del Mundial 2026
// Ordenadas para un efecto dramático progresivo:
//   1. Scripts latinos familiares — muy rápido (el espectador casi no las lee)
//   2. Latinos con caracteres especiales — velocidad media
//   3. Árabe y CJK — más lento, impacto visual máximo
//   4. "Greatest" en inglés — lento y deliberado, el destino inevitable
// ─────────────────────────────────────────────────────────────────────────────
const GREATEST_I18N = [
  // ── Muy rápido: scripts latinos reconocibles ─────────────────────────────
  { text: 'Más Grande',     dur: 0.17, hold: 0.07 }, // es — MEX ESP ARG COL CHL URU ECU PAR VEN BOL PER CRC PAN HON GTM
  { text: 'O Maior',        dur: 0.17, hold: 0.07 }, // pt — BRA POR
  { text: 'Plus Grand',     dur: 0.17, hold: 0.07 }, // fr — FRA BEL SEN CIV CMR HAI
  { text: 'Grootste',       dur: 0.17, hold: 0.07 }, // nl — NED BEL
  // ── Medio: latinos con caracteres especiales ──────────────────────────────
  { text: 'Das Größte',     dur: 0.24, hold: 0.09 }, // de — GER AUT SUI
  { text: 'Il Più Grande',  dur: 0.24, hold: 0.09 }, // it — ITA SUI
  { text: 'En Büyük',       dur: 0.24, hold: 0.09 }, // tr — TUR
  { text: 'Najveći',        dur: 0.24, hold: 0.09 }, // hr/sr — CRO SRB
  // ── Lento: scripts no-latinos — máximo impacto visual ─────────────────────
  { text: 'الأعظم',          dur: 0.38, hold: 0.15 }, // ar — MAR SAU EGY ALG TUN QAT BHR IRQ JOR KUW UAE OMA
  { text: 'بزرگ‌ترین',      dur: 0.36, hold: 0.13 }, // fa — IRN
  { text: '最伟大',          dur: 0.38, hold: 0.15 }, // zh — CHN
  { text: '最高の',          dur: 0.38, hold: 0.15 }, // ja — JPN
  { text: '최고의',          dur: 0.38, hold: 0.15 }, // ko — KOR
]

// Chars de ruido para el efecto scramble entre traducciones
const SCRAMBLE_NOISE = 'ABCDEFGHJKLMNPQRSTUVWXYZ@#$%&!0123456789'

/**
 * Cicla "Greatest" por las traducciones de los 48 países del Mundial,
 * y finalmente aterriza en "Greatest" (inglés) de forma lenta y deliberada.
 * @param {HTMLElement} el — el elemento .editorial-hero__line--accent
 */
function _startGreatestCycle(el) {
  if (!el) return

  const tl = gsap.timeline({ delay: 0.1 })

  GREATEST_I18N.forEach(({ text, dur, hold }) => {
    tl
      .to(el, {
        duration: dur,
        scrambleText: { text, chars: SCRAMBLE_NOISE, revealDelay: 0.02, speed: 1.1 },
        ease: 'none',
      })
      .to({}, { duration: hold })
  })

  // ── El destino inevitable ────────────────────────────────────────────────
  tl.to(el, {
    duration: 0.9,
    scrambleText: {
      text:        'Greatest',
      chars:       SCRAMBLE_NOISE,
      revealDelay: 0.06,
      speed:       0.38,
    },
    ease: 'none',
  })
}

/**
 * Inicializa todos los reveals de la página.
 * Llama a esta función en el DOMContentLoaded de cada página.
 */
export function initReveals() {
  // Si el usuario pide reducción de movimiento, hace los elementos visibles
  // inmediatamente (sin animación) para no bloquear el contenido.
  if (REDUCED) {
    document.querySelectorAll('[data-reveal],[data-reveal-stagger],[data-reveal-left],[data-reveal-right]')
      .forEach(el => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
    return
  }
  // Elementos con atributo data-reveal — fade + translateY
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    )
  })

  // Stagger para grupos de cards — aparecen en cascada
  gsap.utils.toArray('[data-reveal-stagger]').forEach(container => {
    const items = container.querySelectorAll(':scope > *')
    gsap.fromTo(items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    )
  })

  // Reveal desde la izquierda
  gsap.utils.toArray('[data-reveal-left]').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -32 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    )
  })

  // Reveal desde la derecha
  gsap.utils.toArray('[data-reveal-right]').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: 32 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    )
  })

  // Contador numérico animado para stats
  gsap.utils.toArray('[data-count-up]').forEach(el => {
    const target = parseFloat(el.dataset.target ?? el.textContent) || 0
    const hasDecimal = String(target).includes('.')
    const obj = { val: 0 }

    gsap.to(obj, {
      val: target,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate() {
        el.textContent = hasDecimal
          ? obj.val.toFixed(1)
          : Math.round(obj.val).toString()
      }
    })
  })
}

/**
 * Hero entrance — timeline espectacular de apertura.
 *
 * Cada línea tiene su propio efecto distintivo:
 *  "The"      → clip-path wipe de izquierda a derecha  (velocidad de flash)
 *  "World's"  → stroke outline que se rellena con el fill blanco (stroke→fill)
 *  "Greatest" → chars en 3D flip desde abajo, uno a uno (rotateX + blur)
 *  "Stage."   → letter-spacing collapse: letras caen juntas (impacto)
 */
export function initHeroEntrance() {
  const theLine    = document.querySelector('[data-hero-line][data-line="0"]')
  const worldLine  = document.querySelector('[data-hero-line][data-line="1"]')
  const accentLine = document.querySelector('[data-hero-line][data-line="2"]')
  const stageLine  = document.querySelector('[data-hero-line][data-line="3"]')

  // Versión reducida: sin animaciones complejas, solo hacer visible el hero
  if (REDUCED) {
    ;[theLine, worldLine, accentLine, stageLine].forEach(el => {
      if (el) { el.style.opacity = '1'; el.style.transform = 'none' }
    })
    return
  }

  // ── SplitText para "Greatest": flip 3D char a char ──────────────────────
  // splitAccent se guarda en scope para poder revertirla en onComplete
  // y así liberar el elemento para ScrambleText.
  let splitAccent = null
  let accentChars = null
  if (accentLine) {
    splitAccent = new SplitText(accentLine, { type: 'chars', charsClass: 'hero-char' })
    accentChars = splitAccent.chars
    gsap.set(accentLine, { opacity: 1 })
    gsap.set(accentChars, {
      y:               '0.75em',
      rotateX:         -85,
      opacity:         0,
      filter:          'blur(8px)',
      transformOrigin: '50% 100% -20px',
    })
  }

  const tl = gsap.timeline({
    defaults: { ease: 'power4.out' },
    onComplete() {
      // Revertir SplitText (elimina los <span> de cada char)
      // para que ScrambleText pueda operar sobre el elemento limpio.
      if (splitAccent) {
        splitAccent.revert()
        splitAccent = null
      }
      if (accentLine) {
        gsap.set(accentLine, { clearProps: 'filter,will-change' })
        _startGreatestCycle(accentLine)
      }
    },
  })

  // ── Eyebrow ──────────────────────────────────────────────────────────────
  tl.fromTo('.editorial-hero__eyebrow',
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.55 },
    0.15
  )

  // ── "The" — clip-path wipe rápido de izquierda a derecha ────────────────
  if (theLine) {
    gsap.set(theLine, { opacity: 1, clipPath: 'inset(0 102% 0 0 round 0px)', skewX: -5 })
    tl.to(theLine, {
      clipPath: 'inset(0 0% 0 0 round 0px)',
      skewX:    0,
      duration: 0.5,
      ease:     'power3.inOut',
    }, 0.32)
  }

  // ── "World's" — stroke → fill ────────────────────────────────────────────
  // CSS define -webkit-text-stroke: 1.5px rgba(255,255,255,0.8) en --stroke
  // GSAP empieza con color transparent, anima hasta blanco opaco.
  // Una vez el fill es blanco, el stroke blanco-sobre-blanco desaparece.
  if (worldLine) {
    gsap.set(worldLine, { opacity: 1, color: 'rgba(255,255,255,0)' })
    tl.to(worldLine, {
      color:    'rgba(255,255,255,1)',
      duration: 0.95,
      ease:     'power2.inOut',
    }, 0.58)
  }

  // ── "Greatest" — flip 3D char a char + blur ──────────────────────────────
  if (accentChars?.length) {
    tl.to(accentChars, {
      y:        0,
      rotateX:  0,
      opacity:  1,
      filter:   'blur(0px)',
      duration: 0.62,
      stagger:  { each: 0.045, ease: 'power1.inOut' },
      ease:     'back.out(2)',
      clearProps: 'filter,will-change',
    }, 0.82)
  } else if (accentLine) {
    // fallback sin SplitText
    tl.fromTo(accentLine,
      { opacity: 0, y: '0.5em' },
      { opacity: 1, y: 0, duration: 0.65 },
      0.82
    )
  }

  // ── "Stage." — letter-spacing collapse ──────────────────────────────────
  // Las letras empiezan separadas (póster de letras flotantes) y caen
  // juntas apretadas, como un sello estampado.
  if (stageLine) {
    gsap.set(stageLine, { opacity: 0, letterSpacing: '0.10em', y: '0.15em' })
    tl.to(stageLine, {
      opacity:       1,
      letterSpacing: '-0.045em',
      y:             0,
      duration:      0.78,
      ease:          'power3.out',
    }, 1.22)
  }

  // ── Meta row ─────────────────────────────────────────────────────────────
  tl.fromTo('.editorial-hero__meta',
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.5 },
    1.52
  )

  // ── Botones ──────────────────────────────────────────────────────────────
  tl.fromTo('.editorial-hero__actions',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.45 },
    1.68
  )

  // ── Stats band ───────────────────────────────────────────────────────────
  tl.fromTo('.editorial-hero__band-stat',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.4, stagger: 0.07 },
    1.82
  )

  return tl
}

/**
 * Progreso de scroll — actualiza la barra de progreso.
 */
export function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress')
  if (!bar) return

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: self => {
      bar.style.width = `${self.progress * 100}%`
    }
  })
}

/**
 * Nav scroll — añade clase is-scrolled al site-nav.
 */
export function initNavScroll() {
  const nav = document.querySelector('.site-nav')
  if (!nav) return

  ScrollTrigger.create({
    start: 100,
    onEnter:      () => nav.classList.add('is-scrolled'),
    onLeaveBack:  () => nav.classList.remove('is-scrolled'),
  })
}
