/**
 * TOURNAMENT EXPLORER — App script
 */

import '../styles/main.scss'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll } from '@story/gsap/reveal.js'
import { initStageTimeline, pageTransitionIn }  from '@story/gsap/timeline-anim.js'
import { dataProvider }       from '@data/index.js'
import { renderMatchList }    from '@comp/tournament/match-card.js'
import { flagHtml }           from '@data/normalizers/flag-utils.js'

let allMatches  = []
let activeStage = 'QUARTER_FINALS'
let activeGroup = ''

async function loadMatches() {
  const container = document.getElementById('match-list')
  if (!container) return

  try {
    allMatches = await dataProvider.getMatches()
    renderFiltered()
  } catch (err) {
    console.error('[Tournament] Failed to load matches:', err)
  }
}

function renderFiltered() {
  const container = document.getElementById('match-list')
  if (!container) return

  let filtered = allMatches.filter(m => {
    const stageMatch = activeStage === 'GROUP_STAGE'
      ? m.stage.id === 'groups'
      : m.stage.id === stageIdToModel(activeStage)
    const groupMatch = !activeGroup || m.group === activeGroup
    return stageMatch && groupMatch
  })

  renderMatchList(filtered, container)

  // Show/hide group filter
  const groupFilter = document.getElementById('group-filter')
  if (groupFilter) {
    groupFilter.style.display = activeStage === 'GROUP_STAGE' ? 'block' : 'none'
  }

  // Re-init reveals for newly injected content
  setTimeout(initReveals, 50)
}

function stageIdToModel(stageId) {
  const map = {
    GROUP_STAGE:    'groups',
    ROUND_OF_32:    'r32',
    ROUND_OF_16:    'r16',
    QUARTER_FINALS: 'qf',
    SEMI_FINALS:    'sf',
    FINAL:          'final',
  }
  return map[stageId] ?? 'groups'
}

async function loadStandings() {
  const grid = document.getElementById('standings-grid')
  if (!grid) return
  try {
    const standings = await dataProvider.getStandings()
    grid.innerHTML = Object.entries(standings).map(([group, table]) => `
      <div class="token-layer-card" style="--layer-color: var(--mun-stage-groups-color);">
        <span class="token-layer-card__layer">Group ${group}</span>
        <div style="display: flex; flex-direction: column; gap: calc(2 * var(--base-measure)); margin-top: var(--layout-gap-1);">
          ${table.map((row, i) => `
            <div style="display: flex; align-items: center; gap: var(--layout-gap-2); padding: calc(2 * var(--base-measure)) 0; border-bottom: 1px solid var(--semantic-color-border-subtle);">
              <span style="font-family: var(--semantic-font-family-primary-bold); font-size: calc(2.5 * var(--base-measure)); color: var(--semantic-color-text-tertiary); width: calc(4 * var(--base-measure));">${row.position}</span>
              <span class="standings-row__flag">${flagHtml(row.code, row.name)}</span>
              <span style="flex: 1; font-family: var(--semantic-font-family-heading); font-weight: 700; font-size: calc(3.5 * var(--base-measure));">${row.name}</span>
              <span style="font-family: var(--semantic-font-family-primary-bold); font-size: calc(4 * var(--base-measure)); color: ${i < 2 ? 'var(--mun-stage-groups-color)' : 'var(--semantic-color-text-secondary)'};">${row.points}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')
  } catch (err) {
    console.error('[Tournament] Failed to load standings:', err)
  }
}

async function init() {
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()
  pageTransitionIn()

  // Stage timeline clicks
  document.querySelectorAll('.stage-timeline__item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.stage-timeline__item').forEach(i => {
        i.classList.remove('is-active')
        i.setAttribute('aria-selected', 'false')
      })
      item.classList.add('is-active')
      item.setAttribute('aria-selected', 'true')
      activeStage = item.dataset.stage
      renderFiltered()
    })
  })

  // Group filter clicks
  document.querySelectorAll('#group-filter button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#group-filter button').forEach(b => b.classList.remove('is-active'))
      btn.classList.add('is-active')
      activeGroup = btn.dataset.group
      renderFiltered()
    })
  })

  await Promise.all([loadMatches(), loadStandings()])
  setTimeout(initReveals, 100)
  initStageTimeline()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
