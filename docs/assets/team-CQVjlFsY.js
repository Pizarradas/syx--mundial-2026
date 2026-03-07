/**
 * TEAM DETAIL — App script
 */

import '../styles/main.scss'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll } from '@story/gsap/reveal.js'
import { pageTransitionIn }   from '@story/gsap/timeline-anim.js'
import { dataProvider }       from '@data/index.js'
import { renderMatchList }    from '@comp/tournament/match-card.js'
import { flagHtml }           from '@data/normalizers/flag-utils.js'

async function showTeamDetail(team) {
  // Mostrar section de detalle, ocultar selector
  document.getElementById('team-selector-section').style.display = 'none'
  document.getElementById('team-detail').style.display = 'block'

  // Header
  document.getElementById('team-flag').innerHTML    = flagHtml(team.code, team.name)
  document.getElementById('team-code').textContent  = team.code
  document.getElementById('team-name').textContent  = team.name
  document.getElementById('team-group').textContent =
    team.group ? `Group ${team.group} · ${team.confederation ?? ''}` : team.confederation ?? ''
  document.getElementById('breadcrumb-team').textContent = team.name
  document.getElementById('page-title').textContent = team.name

  // Compare link
  const compareLink = document.getElementById('compare-link')
  if (compareLink) compareLink.href = `compare.html?a=${team.code}`

  // Header stats
  const statsWrap = document.getElementById('team-header-stats')
  if (statsWrap) {
    const s = team.stats
    statsWrap.innerHTML = [
      { value: s.points,         label: 'Points'    },
      { value: s.played,         label: 'Played'    },
      { value: `${s.won}/${s.drawn}/${s.lost}`, label: 'W/D/L' },
      { value: `${s.goalsFor}–${s.goalsAgainst}`, label: 'Goals' },
    ].map(({ value, label }) => `
      <div class="team-header__stat">
        <span class="team-header__stat-value">${value}</span>
        <span class="team-header__stat-label">${label}</span>
      </div>
    `).join('')
  }

  // Stats strip
  const strip = document.getElementById('stats-strip')
  if (strip) {
    const s = team.stats
    strip.innerHTML = [
      { value: s.points,        label: 'Points',     sub: null },
      { value: s.won,           label: 'Wins',       sub: null, cls: 'data-strip__value--win'  },
      { value: s.drawn,         label: 'Draws',      sub: null, cls: 'data-strip__value--draw' },
      { value: s.lost,          label: 'Losses',     sub: null, cls: 'data-strip__value--loss' },
      { value: s.goalsFor,      label: 'Goals For',  sub: null },
      { value: s.goalsAgainst,  label: 'Goals Ag.',  sub: null },
      { value: (s.goalDifference >= 0 ? '+' : '') + s.goalDifference, label: 'Goal Diff.', sub: null },
    ].map(({ value, label, sub, cls = '' }) => `
      <div class="data-strip__item">
        <span class="data-strip__value ${cls}">${value}</span>
        <span class="data-strip__label">${label}</span>
        ${sub ? `<span class="data-strip__sub">${sub}</span>` : ''}
      </div>
    `).join('')
  }

  // Match history
  const matchContainer = document.getElementById('team-matches')
  if (matchContainer) {
    renderMatchList(team.matches || [], matchContainer)
  }

  setTimeout(initReveals, 100)
}

async function loadTeamGrid() {
  const grid = document.getElementById('team-grid')
  if (!grid) return
  try {
    const teams = await dataProvider.getTeams()
    grid.innerHTML = teams.map(t => `
      <button class="match-card" style="cursor: pointer; text-align: left; background: none; border: 1px solid var(--mun-match-card-border); display: flex; flex-direction: column; align-items: center; gap: calc(2 * var(--base-measure)); padding: var(--layout-pad-3);"
        data-team-code="${t.code}" aria-label="View ${t.name}">
        <span class="team-grid__flag">${flagHtml(t.code, t.name)}</span>
        <span style="font-family: var(--semantic-font-family-heading); font-weight: 700; font-size: calc(3.5 * var(--base-measure)); text-align: center;">${t.name}</span>
        <span class="stage-pill stage-pill--groups">Group ${t.group ?? '?'}</span>
      </button>
    `).join('')

    grid.querySelectorAll('[data-team-code]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.teamCode
        const team = await dataProvider.getTeam(code)
        if (team) {
          showTeamDetail(team)
          history.replaceState({}, '', `?team=${code}`)
        }
      })
    })
  } catch (err) {
    console.error('[Team] Failed to load teams:', err)
  }
}

async function init() {
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()
  pageTransitionIn()

  // Si hay ?team=XXX en la URL, cargar ese equipo directamente
  const params     = new URLSearchParams(window.location.search)
  const teamParam  = params.get('team')

  if (teamParam) {
    try {
      const team = await dataProvider.getTeam(teamParam)
      if (team) {
        await showTeamDetail(team)
        return
      }
    } catch {
      // Fallback al selector
    }
  }

  await loadTeamGrid()
  setTimeout(initReveals, 100)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
