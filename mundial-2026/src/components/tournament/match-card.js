/**
 * MATCH CARD COMPONENT
 * Renderiza tarjetas de partido en el DOM.
 */

import { formatDate, formatTime } from '@data/normalizers/field.normalizer.js'
import { flagHtml }              from '@data/normalizers/flag-utils.js'

/**
 * Genera el HTML de una match-card a partir de un modelo Match.
 * @param {Match} match
 * @param {Object} options
 * @returns {string} HTML string
 */
// Icono de interrogación para equipos aún sin determinar
const TBD_ICON = `<svg class="match-card__tbd-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
  <circle cx="12" cy="12" r="10"/>
  <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4"/>
  <circle cx="12" cy="18" r="0.5" fill="currentColor"/>
</svg>`

function teamBlock(team, side) {
  const isTBD = team.code === 'TBD' || team.code === '???'
  return `
    <div class="match-card__team match-card__team--${side}${isTBD ? ' match-card__team--tbd' : ''}">
      <span class="match-card__flag">${isTBD ? TBD_ICON : flagHtml(team.code, team.name)}</span>
      <span class="match-card__team-name">${isTBD ? 'To be determined' : team.name}</span>
      ${!isTBD ? `<span class="match-card__team-code">${team.code}</span>` : ''}
    </div>`
}

export function renderMatchCard(match, options = {}) {
  const { compact = false, featured = false } = options
  const modifiers = [
    compact  ? 'match-card--compact'  : '',
    featured ? 'match-card--featured' : '',
  ].filter(Boolean).join(' ')

  const stageClass = match.stage?.id ?? 'groups'
  const scoreDisplay = match.score.display
    ? `<span class="match-card__score-display ${match.isLive ? 'match-card__score-display--live' : ''}">
         ${match.score.home}<span class="match-card__score-separator"> – </span>${match.score.away}
       </span>`
    : `<span class="match-card__vs">vs</span>`

  return `
    <article class="match-card ${modifiers}" data-match-id="${match.id}">
      <header class="match-card__header">
        <span class="stage-pill stage-pill--${stageClass}">
          ${match.stage.short}${match.group ? ` · Group ${match.group}` : ''}
        </span>
        <time class="match-card__date" datetime="${match.utcDate ?? ''}">
          ${match.dateLabel}
        </time>
      </header>

      <div class="match-card__body">
        ${teamBlock(match.homeTeam, 'home')}
        <div class="match-card__score">${scoreDisplay}</div>
        ${teamBlock(match.awayTeam, 'away')}
      </div>

      ${!compact ? `
      <footer class="match-card__footer">
        <span class="match-card__venue">
          <svg class="match-card__venue-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a5 5 0 0 0-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>
          ${match.venue}${match.city ? `, ${match.city}` : ''}
        </span>
        <span class="match-card__status match-card__status--${match.status}">
          ${{ live: 'Live', finished: 'Full Time', scheduled: match.timeLabel || 'Upcoming' }[match.status] ?? match.status}
        </span>
      </footer>` : ''}
    </article>
  `
}

/**
 * Renderiza una lista de match-cards en un contenedor.
 */
export function renderMatchList(matches, container, options = {}) {
  if (!container) return
  container.innerHTML = matches.length
    ? matches.map(m => renderMatchCard(m, options)).join('')
    : `<div class="empty-state">
         <div class="empty-state__icon" aria-hidden="true">
           <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="16" cy="16" r="13"/><path d="M16 3a13 13 0 0 1 8 20M8 23A13 13 0 0 1 16 3M16 29a13 13 0 0 1-8-20M24 9A13 13 0 0 1 16 29"/></svg>
         </div>
         <p class="empty-state__title">No matches found</p>
         <p class="empty-state__text">Try adjusting your filters.</p>
       </div>`
}
