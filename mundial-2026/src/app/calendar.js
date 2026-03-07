/**
 * CALENDAR / SCHEDULE — App script
 */

import '../styles/main.scss'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll } from '@story/gsap/reveal.js'
import { pageTransitionIn }   from '@story/gsap/timeline-anim.js'
import { dataProvider }       from '@data/index.js'
import { renderMatchCard }    from '@comp/tournament/match-card.js'

let allMatches = []
let activeStage  = ''
let activeStatus = ''

function groupByDate(matches) {
  const groups = {}
  for (const m of matches) {
    const key = m.dateLabel
    if (!groups[key]) groups[key] = []
    groups[key].push(m)
  }
  return groups
}

function renderCalendar() {
  const container = document.getElementById('calendar-content')
  if (!container) return

  let filtered = allMatches
  if (activeStage)  filtered = filtered.filter(m => m.stage.id === activeStage)
  if (activeStatus) filtered = filtered.filter(m => m.status === activeStatus)

  if (!filtered.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state__icon">📅</div><p class="empty-state__title">No matches found</p><p class="empty-state__text">Try adjusting your filters.</p></div>`
    return
  }

  const byDate = groupByDate(filtered)
  container.innerHTML = Object.entries(byDate).map(([date, matches]) => `
    <div class="match-day-group" data-reveal style="margin-bottom: var(--layout-gap-4);">
      <div class="match-day-group__header">
        <span class="match-day-group__date">${date}</span>
        <span class="match-day-group__count">${matches.length} match${matches.length > 1 ? 'es' : ''}</span>
      </div>
      <div class="match-day-group__matches cards-grid cards-grid--3">
        ${matches.map(m => renderMatchCard(m)).join('')}
      </div>
    </div>
  `).join('')

  setTimeout(initReveals, 50)
}

async function init() {
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()
  pageTransitionIn()

  try {
    allMatches = await dataProvider.getMatches()
    renderCalendar()
  } catch (err) {
    console.error('[Calendar] Failed to load matches:', err)
  }

  // Stage filter
  document.getElementById('stage-filter').querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#stage-filter button').forEach(b => b.classList.remove('is-active'))
      btn.classList.add('is-active')
      activeStage = btn.dataset.stage
      renderCalendar()
    })
  })

  // Status filter
  document.getElementById('status-filter').querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#status-filter button').forEach(b => b.classList.remove('is-active'))
      btn.classList.add('is-active')
      activeStatus = btn.dataset.status
      renderCalendar()
    })
  })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
