/**
 * HOME PAGE — App script
 *
 * Estrategia de carga progresiva:
 * - Imports estáticos: solo lo imprescindible para todos los dispositivos
 *   (UI, GSAP core, datos, video-bg).
 * - Dynamic imports condicionales:
 *   · Three.js        → solo en desktop (ahorra ~145 KB gzip en mobile)
 *   · GSAP plugins avanzados (SplitText, ScrambleText) → solo si no reduced-motion
 *   · initPinnedStory + initTournamentPhases → solo en desktop (requieren pin GSAP)
 */

import '../styles/main.scss'
import { isMobile, prefersReducedMotion, isSlowConnection } from '@story/device.js'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll, initHeroEntrance } from '@story/gsap/reveal.js'
import { flagHtml }           from '@data/normalizers/flag-utils.js'
import {
  initParallax,
  initPinnedStory,
  initTextReveal,
  initClipReveal,
  initStatsShowcase,
  initTicker,
  initPhotoPanelReveals,
  initHostNationsReveal,
  initHeroParallax,
} from '@story/gsap/parallax.js'
import { initStageTimeline }  from '@story/gsap/timeline-anim.js'
import { initVideoBg }        from '@story/video-bg.js'
import { initCursorGlow }     from '@story/cursor-glow.js'
import { initThemeScroll,
         initChapterIndicator } from '@story/theme-scroll.js'
import { dataProvider }       from '@data/index.js'

async function init() {
  const mobile  = isMobile()
  const reduced = prefersReducedMotion()
  const slow    = isSlowConnection()

  // ── 1. UI base ────────────────────────────────────────────────────────────
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()

  // ── 2. Vídeo de fondo — inicializar antes que Three.js ───────────────────
  // En mobile + conexión lenta: se omiten los vídeos de fondo (poster estático)
  initVideoBg({ skipBackground: mobile || slow })

  // ── 3. Cursor glow (cursor-glow.js ya tiene guard interno de hover:hover) ─
  if (!mobile) initCursorGlow()

  // ── 4. Three.js (partículas) — dynamic import solo en desktop ─────────────
  // Ahorra ~145 KB gzip en mobile. El canvas del stats-showcase se oculta
  // en mobile mediante CSS (display:none en _stats-showcase.scss).
  if (!mobile && !reduced) {
    import('@story/three/stats-scene.js')
      .then(({ initStatsScene }) => initStatsScene())
      .catch(err => console.warn('[Home] Three.js no disponible:', err))
  }

  // ── 5. Animación de entrada del hero ─────────────────────────────────────
  // En mobile se hace una versión simplificada (sin SplitText ni ScrambleText).
  // initHeroEntrance ya respeta prefers-reduced-motion internamente.
  initHeroEntrance()

  // ── 6. Tournament phases (scroll-pinned) — solo desktop ──────────────────
  // En mobile los steps se muestran en flujo normal via CSS.
  if (!mobile) {
    const { initTournamentPhases } = await import('@story/gsap/tournament-phases.js')
    initTournamentPhases()
  }

  // ── 7. Teams destacados ───────────────────────────────────────────────────
  const teamsContainer = document.getElementById('featured-teams')
  if (teamsContainer) {
    try {
      const teams = await dataProvider.getTeams()
      const top = teams.slice(0, 8)
      teamsContainer.innerHTML = top.map(team => `
        <a href="team.html?team=${team.code}" class="match-card" style="text-decoration: none; display: flex; flex-direction: column; align-items: center; gap: var(--layout-gap-2); padding: var(--layout-pad-4);">
          <span class="team-grid__flag">${flagHtml(team.code, team.name)}</span>
          <span style="font-family: var(--semantic-font-family-heading); font-weight: 700; font-size: calc(4 * var(--base-measure));">${team.name}</span>
          <span class="stage-pill stage-pill--groups">Group ${team.group ?? '?'}</span>
          <div class="data-strip data-strip--compact" style="width: 100%;">
            <div class="data-strip__item">
              <span class="data-strip__value">${team.stats.points}</span>
              <span class="data-strip__label">Pts</span>
            </div>
            <div class="data-strip__item">
              <span class="data-strip__value">${team.stats.won}</span>
              <span class="data-strip__label">W</span>
            </div>
            <div class="data-strip__item">
              <span class="data-strip__value">${team.stats.goalDifference >= 0 ? '+' : ''}${team.stats.goalDifference}</span>
              <span class="data-strip__label">GD</span>
            </div>
          </div>
        </a>
      `).join('')
    } catch (err) {
      console.error('[Home] Failed to load teams:', err)
    }
  }

  // ── 8. Animaciones de scroll ──────────────────────────────────────────────
  setTimeout(() => {
    // Reveals básicos — todos los dispositivos
    initReveals()
    initStageTimeline()
    initTicker()
    initPhotoPanelReveals()
    initStatsShowcase()

    // Efectos de parallax y scroll — solo desktop
    if (!mobile) {
      initHeroParallax()
      initParallax()
      initPinnedStory()
      initTextReveal()
      initClipReveal()
      initHostNationsReveal()
      initThemeScroll()
      initChapterIndicator()
    }

    // Tipografía avanzada (SplitText + ScrambleText) — dynamic import condicional
    // Evita cargar ~40 KB de plugins GSAP Pro si no son necesarios
    if (!reduced) {
      import('@story/typography-fx.js')
        .then(({ initTypographyFx }) => initTypographyFx())
        .catch(err => console.warn('[Home] Typography FX no disponible:', err))
    }
  }, 150)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
