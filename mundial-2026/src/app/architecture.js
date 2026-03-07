/**
 * ARCHITECTURE PAGE — App script
 */

import '../styles/main.scss'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll } from '@story/gsap/reveal.js'
import { pageTransitionIn }   from '@story/gsap/timeline-anim.js'

function init() {
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()
  pageTransitionIn()
  setTimeout(initReveals, 100)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
