/**
 * MATCH STORY — App script
 */

import '../styles/main.scss'
import { initThemeSwitcher }  from '@comp/shared/theme-switcher.js'
import { initNav }            from '@comp/shared/nav.js'
import { initReveals, initScrollProgress, initNavScroll } from '@story/gsap/reveal.js'
import { pageTransitionIn }   from '@story/gsap/timeline-anim.js'
import { dataProvider }       from '@data/index.js'
import { renderMatchCard }    from '@comp/tournament/match-card.js'
import { flagHtml }           from '@data/normalizers/flag-utils.js'

const STORIES = {
  finished: [
    "A match that delivered exactly what the tournament needed — clarity and conviction.",
    "The scoreline tells one story, but the performance wrote another.",
    "Every knockout demands a winner. Tonight, there was no doubt.",
  ],
  scheduled: [
    "The anticipation builds. Two nations preparing for the most consequential 90 minutes of their campaign.",
    "Form says one thing. History says another. On the pitch, only the ball decides.",
    "This fixture has been circled since the draw. Now it's time to deliver.",
  ],
  live: [
    "Live and unfolding — every moment could rewrite the narrative.",
  ],
}

function getStory(match) {
  const pool = STORIES[match.status] || STORIES.scheduled
  const idx  = match.id % pool.length
  return pool[idx]
}

function renderMatchDetail(match) {
  document.getElementById('match-selector-section').style.display = 'none'
  document.getElementById('match-detail').style.display = 'block'

  // Title
  document.getElementById('match-page-title').textContent =
    `${match.homeTeam.name} vs ${match.awayTeam.name}`
  document.getElementById('breadcrumb-match').textContent =
    `${match.homeTeam.code} vs ${match.awayTeam.code}`

  // Banner
  const banner = document.getElementById('match-banner')
  banner.innerHTML = `
    <div class="featured-match-banner__team featured-match-banner__team--home">
      <span class="featured-match-banner__flag">${flagHtml(match.homeTeam.code, match.homeTeam.name)}</span>
      <span class="featured-match-banner__name">${match.homeTeam.name}</span>
    </div>
    <div class="featured-match-banner__center">
      ${match.score.display
        ? `<span style="font-family:var(--semantic-font-family-heading);font-size:calc(14*var(--base-measure));font-weight:700;color:var(--semantic-color-text-inverse);line-height:1;">${match.score.display}</span>`
        : `<span class="featured-match-banner__vs">vs</span>`
      }
      <span class="match-card__status match-card__status--${match.status}" style="margin-top:var(--layout-gap-1);">
        ${{ live: 'Live', finished: 'Full Time', scheduled: match.timeLabel || 'Upcoming' }[match.status] || ''}
      </span>
      <span class="featured-match-banner__meta">${match.dateLabel}</span>
    </div>
    <div class="featured-match-banner__team featured-match-banner__team--away">
      <span class="featured-match-banner__flag">${flagHtml(match.awayTeam.code, match.awayTeam.name)}</span>
      <span class="featured-match-banner__name">${match.awayTeam.name}</span>
    </div>
  `

  // Metadata strip
  const strip = document.getElementById('match-meta-strip')
  strip.innerHTML = [
    { value: match.stage.name,  label: 'Stage'  },
    match.group ? { value: `Group ${match.group}`, label: 'Group' } : null,
    { value: match.dateLabel,   label: 'Date'   },
    { value: match.venue,       label: 'Venue'  },
    { value: match.city ?? '—', label: 'City'   },
  ].filter(Boolean).map(({ value, label }) => `
    <div class="data-strip__item">
      <span class="data-strip__value" style="font-size: calc(4*var(--base-measure)); font-weight: 600;">${value}</span>
      <span class="data-strip__label">${label}</span>
    </div>
  `).join('')

  // Editorial framing
  document.getElementById('match-stage-label').textContent = match.stage.name
  document.getElementById('match-story-headline').textContent =
    `${match.homeTeam.name} ${match.score.display ? match.score.display : 'vs'} ${match.awayTeam.name}`
  document.getElementById('match-story-body').textContent = getStory(match)

  // Links a equipos
  const links = document.getElementById('match-team-links')
  links.innerHTML = `
    <a href="team.html?team=${match.homeTeam.code}" class="btn btn--secondary">
      ${flagHtml(match.homeTeam.code, match.homeTeam.name)} ${match.homeTeam.name}
    </a>
    <a href="team.html?team=${match.awayTeam.code}" class="btn btn--secondary">
      ${flagHtml(match.awayTeam.code, match.awayTeam.name)} ${match.awayTeam.name}
    </a>
    <a href="compare.html?a=${match.homeTeam.code}&b=${match.awayTeam.code}" class="btn btn--primary">Compare →</a>
  `

  setTimeout(initReveals, 100)
}

async function init() {
  initThemeSwitcher()
  initNav()
  initScrollProgress()
  initNavScroll()
  pageTransitionIn()

  const params   = new URLSearchParams(window.location.search)
  const matchId  = params.get('id')

  if (matchId) {
    try {
      const match = await dataProvider.getMatch(matchId)
      if (match) {
        renderMatchDetail(match)
        return
      }
    } catch {
      // Fallback al picker
    }
  }

  // Mostrar picker
  try {
    const matches = await dataProvider.getMatches()
    const picker  = document.getElementById('match-picker')
    picker.innerHTML = matches.map(m => `
      <button style="background:none;border:none;cursor:pointer;text-align:left;padding:0;" data-match-id="${m.id}" aria-label="View ${m.homeTeam.name} vs ${m.awayTeam.name}">
        ${renderMatchCard(m, { compact: true })}
      </button>
    `).join('')

    picker.querySelectorAll('[data-match-id]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const match = await dataProvider.getMatch(btn.dataset.matchId)
        if (match) {
          renderMatchDetail(match)
          history.replaceState({}, '', `?id=${match.id}`)
        }
      })
    })
  } catch (err) {
    console.error('[Match] Failed to load matches:', err)
  }

  initReveals()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
