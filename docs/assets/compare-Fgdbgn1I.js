/**
 * COMPARE TEAMS — App script
 */

import '../styles/main.scss'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll } from '@story/gsap/reveal.js'
import { initCompareBars, pageTransitionIn } from '@story/gsap/timeline-anim.js'
import { dataProvider }       from '@data/index.js'
import { flagHtml }           from '@data/normalizers/flag-utils.js'

let allTeams = []
let teamA = null
let teamB = null

const STATS = [
  { key: 'points',       label: 'Points'       },
  { key: 'played',       label: 'Matches Played' },
  { key: 'won',          label: 'Wins'          },
  { key: 'drawn',        label: 'Draws'         },
  { key: 'lost',         label: 'Losses'        },
  { key: 'goalsFor',     label: 'Goals Scored'  },
  { key: 'goalsAgainst', label: 'Goals Conceded' },
  { key: 'goalDifference', label: 'Goal Difference' },
]

function renderComparison() {
  if (!teamA || !teamB) return

  document.getElementById('empty-compare').style.display    = 'none'
  document.getElementById('comparison-results').style.display = 'block'

  // Header espejado
  const header = document.getElementById('compare-header')
  header.innerHTML = `
    <div class="compare-header__team compare-header__team--a">
      <span class="compare-header__flag">${flagHtml(teamA.code, teamA.name)}</span>
      <span class="compare-header__name">${teamA.name}</span>
      <span class="compare-header__group">${teamA.group ? `Group ${teamA.group}` : ''}</span>
    </div>
    <span class="compare-header__vs">vs</span>
    <div class="compare-header__team compare-header__team--b">
      <span class="compare-header__flag">${flagHtml(teamB.code, teamB.name)}</span>
      <span class="compare-header__name">${teamB.name}</span>
      <span class="compare-header__group">${teamB.group ? `Group ${teamB.group}` : ''}</span>
    </div>
  `

  // Stats
  const statsContainer = document.getElementById('compare-stats')
  statsContainer.innerHTML = STATS.map(({ key, label }) => {
    const valA = teamA.stats[key] ?? 0
    const valB = teamB.stats[key] ?? 0
    const max  = Math.max(Math.abs(valA), Math.abs(valB), 1)
    const pctA = Math.min(100, (Math.abs(valA) / max) * 100)
    const pctB = Math.min(100, (Math.abs(valB) / max) * 100)
    const aWins = valA > valB
    const bWins = valB > valA

    return `
      <div class="compare-stat" data-reveal>
        <span class="compare-stat__value compare-stat__value--a ${aWins ? 'compare-stat__value--winner' : ''}">${valA}</span>
        <span class="compare-stat__label">${label}</span>
        <span class="compare-stat__value compare-stat__value--b ${bWins ? 'compare-stat__value--winner' : ''}">${valB}</span>
        <div class="compare-stat__bars">
          <div class="compare-stat__bar">
            <div class="compare-stat__bar-fill compare-stat__bar-fill--a" style="width: ${pctA}%;"></div>
          </div>
          <div class="compare-stat__divider"></div>
          <div class="compare-stat__bar">
            <div class="compare-stat__bar-fill compare-stat__bar-fill--b" style="width: ${pctB}%;"></div>
          </div>
        </div>
      </div>
    `
  }).join('')

  setTimeout(() => {
    initReveals()
    initCompareBars()
  }, 50)
}

async function init() {
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()
  pageTransitionIn()

  // Cargar equipos para los selects
  try {
    allTeams = await dataProvider.getTeams()
    const optionsHTML = allTeams
      .map(t => `<option value="${t.code}">${t.name} (${t.code})</option>`)
      .join('')

    document.getElementById('select-a').insertAdjacentHTML('beforeend', optionsHTML)
    document.getElementById('select-b').insertAdjacentHTML('beforeend', optionsHTML)
  } catch (err) {
    console.error('[Compare] Failed to load teams:', err)
  }

  // URL params ?a=BRA&b=ARG
  const params = new URLSearchParams(window.location.search)
  const aCode  = params.get('a')
  const bCode  = params.get('b')

  if (aCode) {
    document.getElementById('select-a').value = aCode
    teamA = allTeams.find(t => t.code === aCode.toUpperCase()) ?? null
  }
  if (bCode) {
    document.getElementById('select-b').value = bCode
    teamB = allTeams.find(t => t.code === bCode.toUpperCase()) ?? null
  }

  if (teamA && teamB) renderComparison()

  // Change listeners
  document.getElementById('select-a').addEventListener('change', e => {
    teamA = allTeams.find(t => t.code === e.target.value) ?? null
    if (teamA && teamB) renderComparison()
  })

  document.getElementById('select-b').addEventListener('change', e => {
    teamB = allTeams.find(t => t.code === e.target.value) ?? null
    if (teamA && teamB) renderComparison()
  })

  initReveals()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
