/**
 * TYPOGRAPHY FX — Efectos tipográficos con GSAP + SplitText
 * ================================================
 * Tres tipos de efecto, cada uno con su propio "sabor" cinético:
 *
 *  1. CHAR REVEAL  — Section headings
 *     Cada carácter sube desde detrás de su línea (máscara con overflow:hidden).
 *     Efecto: revista de alta moda, tipografía como arquitectura.
 *     Targets: .section-header__title
 *
 *  2. WORD SPRING  — Photo panel & cinematic-quote headlines
 *     Cada palabra entra en 3D (rotateX desde -50°) con spring elástico.
 *     Efecto: cartelismo, póster de evento deportivo.
 *     Targets: .photo-panel__headline, .cinematic-quote__text
 *
 *  3. LINE WIPE    — Pinned story headings
 *     Las líneas se revelan de izquierda a derecha con clip-path.
 *     Efecto: editorial de lujo, portada de Vogue.
 *     Targets: .pinned-story__heading
 *
 *  4. SCRAMBLE     — Hero heading (palabra acento)
 *     La palabra "Greatest" aparece como ruido de caracteres que
 *     se resuelve en el texto real. Solo se llama una vez desde
 *     el timeline de entrada del hero.
 *     Export: scrambleHeroAccent(element)
 *
 * Notas de rendimiento:
 *  · SplitText crea DOM extra — solo se aplica a elementos visibles
 *  · toggleActions: 'play none none none' — no se re-anima al scroll back
 *  · will-change: transform se añade solo durante la animación
 */

import { gsap }               from 'gsap'
import { ScrollTrigger }      from 'gsap/ScrollTrigger'
import { SplitText }          from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

// ─────────────────────────────────────────────────────
// 1. CHAR REVEAL — section-header__title
// ─────────────────────────────────────────────────────
function initSectionTitleChars() {
  document.querySelectorAll('.section-header__title').forEach(el => {
    // Evitar re-split si el texto está vacío o ya procesado
    if (!el.textContent.trim() || el.dataset.splitDone) return

    // Dividir en líneas + chars
    const split = new SplitText(el, {
      type: 'lines,chars',
      linesClass: 'sf-line',
    })

    // Las líneas actúan como máscara para los chars
    split.lines.forEach(line => {
      line.style.overflow = 'hidden'
      line.style.display  = 'block'
    })

    // Estado inicial
    gsap.set(split.chars, { y: '1.2em', opacity: 0 })

    ScrollTrigger.create({
      trigger: el,
      start:   'top 82%',
      toggleActions: 'play none none none',
      onEnter: () => {
        gsap.to(split.chars, {
          y:        0,
          opacity:  1,
          duration: 0.55,
          stagger:  0.018,
          ease:     'power3.out',
          clearProps: 'will-change',
        })
      },
    })

    el.dataset.splitDone = '1'
  })
}

// ─────────────────────────────────────────────────────
// 2. WORD SPRING — photo-panel headline + stats overline
// ─────────────────────────────────────────────────────
function initWordSpring() {
  document.querySelectorAll('.photo-panel__headline').forEach(el => {
    if (!el.textContent.trim() || el.dataset.splitDone) return

    const split = new SplitText(el, {
      type: 'words',
      wordsClass: 'sf-word',
    })

    // Perspectiva en el contenedor para el efecto 3D
    gsap.set(el, { perspective: 600 })
    gsap.set(split.words, {
      y:               '1.1em',
      rotateX:         -55,
      opacity:         0,
      transformOrigin: '0% 50% -50px',
    })

    ScrollTrigger.create({
      trigger: el,
      start:   'top 80%',
      toggleActions: 'play none none none',
      onEnter: () => {
        gsap.to(split.words, {
          y:        0,
          rotateX:  0,
          opacity:  1,
          duration: 0.85,
          stagger:  0.065,
          ease:     'back.out(2.2)',
          clearProps: 'will-change',
        })
      },
    })

    el.dataset.splitDone = '1'
  })
}

// ─────────────────────────────────────────────────────
// 3. LINE WIPE — cinematic-quote text
//    Cada línea se revela de izquierda a derecha con clip-path
// ─────────────────────────────────────────────────────
function initLineWipe() {
  document.querySelectorAll('.cinematic-quote__text').forEach(el => {
    if (!el.textContent.trim() || el.dataset.splitDone) return

    // Dividir en líneas (respeta el HTML interior con spans de color)
    const split = new SplitText(el, {
      type: 'lines',
      linesClass: 'sf-line-wipe',
    })

    gsap.set(split.lines, {
      clipPath: 'inset(0 100% 0 0)',
      opacity:  1,
    })

    ScrollTrigger.create({
      trigger: el,
      start:   'top 78%',
      toggleActions: 'play none none none',
      onEnter: () => {
        gsap.to(split.lines, {
          clipPath:  'inset(0 0% 0 0)',
          duration:  0.9,
          stagger:   0.18,
          ease:      'power4.inOut',
          clearProps: 'clipPath,will-change',
        })
      },
    })

    el.dataset.splitDone = '1'
  })
}

// ─────────────────────────────────────────────────────
// 4. LINE WIPE — pinned-story headings (paso a paso)
// ─────────────────────────────────────────────────────
function initPinnedHeadings() {
  document.querySelectorAll('.pinned-story__heading').forEach(el => {
    if (!el.textContent.trim() || el.dataset.splitDone) return

    const split = new SplitText(el, {
      type: 'lines',
      linesClass: 'sf-ps-line',
    })

    split.lines.forEach(line => {
      line.style.overflow = 'hidden'
      line.style.display  = 'block'
    })

    gsap.set(split.lines, { y: '100%', opacity: 0 })

    // No usa ScrollTrigger propio: el padre (pinned-story) ya está pinned.
    // Se revela al entrar el step en el pinned timeline.
    // Para que la animación se dispare cuando el step se hace visible,
    // observamos la clase `is-visible` o usamos un IntersectionObserver.
    const step = el.closest('.pinned-story__step')
    if (!step) return

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      gsap.to(split.lines, {
        y:        0,
        opacity:  1,
        duration: 0.65,
        stagger:  0.12,
        ease:     'power3.out',
        clearProps: 'will-change',
      })
      io.disconnect()
    }, { threshold: 0.5 })

    io.observe(step)
    el.dataset.splitDone = '1'
  })
}

// ─────────────────────────────────────────────────────
// EXPORT: scramble de la línea de acento del hero
// Se llama desde reveal.js tras la animación de entrada
// ─────────────────────────────────────────────────────
export function scrambleHeroAccent(el) {
  if (!el || !el.textContent.trim()) return

  const originalText = el.textContent.trim()

  // Breve retraso para que el efecto ocurra DESPUÉS de que la línea entre
  gsap.to(el, {
    delay:       0.15,
    duration:    0.75,
    scrambleText: {
      text:        originalText,
      chars:       'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      speed:       0.7,
      revealDelay: 0.2,
      newClass:    'scramble-char',
    },
    ease: 'none',
  })
}

// ─────────────────────────────────────────────────────
// INIT principal — llamar desde home.js
// ─────────────────────────────────────────────────────
export function initTypographyFx() {
  // Esperar a que el DOM esté listo y los fonts cargados para que
  // SplitText calcule las líneas correctamente
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      initSectionTitleChars()
      initWordSpring()
      initLineWipe()
      initPinnedHeadings()
    })
  } else {
    // Fallback sin document.fonts
    setTimeout(() => {
      initSectionTitleChars()
      initWordSpring()
      initLineWipe()
      initPinnedHeadings()
    }, 300)
  }
}
