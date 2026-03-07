/**
 * TOURNAMENT SLIDER
 * Slider horizontal que muestra las 6 fases del Mundial 2026
 * desde el inicio (Grupos, Jun 11) hasta la Final (Jul 19).
 * Usa CSS Scroll Snap + navegación con flechas y dots.
 */

import { renderMatchCard } from './match-card.js'

// ── Datos estáticos de cada fase ─────────────────────────────────────────────
const STAGES = [
  {
    id: 'groups',
    num: '01',
    name: 'Group Stage',
    short: 'GS',
    dates: 'Jun 11 – Jul 2',
    teams: 48,
    matches: 72,
    extras: [{ label: 'Groups', value: '12' }, { label: 'Per group', value: '4' }],
    description:
      '12 groups of 4 teams play a full round-robin. The top 2 from each group plus the 8 best third-placed teams advance to the Round of 32.',
    stageKey: 'GROUP_STAGE',
    isNext: true,
  },
  {
    id: 'round-of-32',
    num: '02',
    name: 'Round of 32',
    short: 'R32',
    dates: 'Jul 4 – 7',
    teams: 32,
    matches: 16,
    extras: [],
    description:
      'The first knockout round. 16 matches across three host nations — one loss and your World Cup is over.',
    stageKey: 'ROUND_OF_32',
  },
  {
    id: 'round-of-16',
    num: '03',
    name: 'Round of 16',
    short: 'R16',
    dates: 'Jul 9 – 11',
    teams: 16,
    matches: 8,
    extras: [],
    description:
      '8 high-stakes matches. Upsets, comebacks and heroes are made here. Only the best 16 remain.',
    stageKey: 'ROUND_OF_16',
  },
  {
    id: 'quarter-finals',
    num: '04',
    name: 'Quarter-finals',
    short: 'QF',
    dates: 'Jul 13 – 14',
    teams: 8,
    matches: 4,
    extras: [],
    description:
      'The last 8. Every match is a potential classic. Four tickets to the semi-finals up for grabs.',
    stageKey: 'QUARTER_FINALS',
  },
  {
    id: 'semi-finals',
    num: '05',
    name: 'Semi-finals',
    short: 'SF',
    dates: 'Jul 17 – 18',
    teams: 4,
    matches: 2,
    extras: [{ label: 'Venues', value: 'MetLife · AT&T' }],
    description:
      'The last four nations standing. Two unforgettable nights — MetLife Stadium and AT&T Stadium host the world.',
    stageKey: 'SEMI_FINALS',
  },
  {
    id: 'final',
    num: '06',
    name: 'The Final',
    short: 'FINAL',
    dates: 'Jul 19',
    teams: 2,
    matches: 1,
    extras: [{ label: 'Venue', value: 'MetLife Stadium' }, { label: 'City', value: 'New York / NJ' }],
    description:
      'The greatest match in football. MetLife Stadium, New Jersey. One nation. One trophy. July 19, 2026.',
    stageKey: 'FINAL',
    isFinal: true,
  },
]

// ── HTML de un stat dentro de la tarjeta ────────────────────────────────────
function statItem(value, label) {
  return `<div class="ts-card__stat">
    <span class="ts-card__stat-value">${value}</span>
    <span class="ts-card__stat-label">${label}</span>
  </div>`
}

// ── HTML de una tarjeta de fase ──────────────────────────────────────────────
function renderStageCard(stage, matchesHtml = '') {
  const extras = stage.extras.map(e => statItem(e.value, e.label)).join('')
  const badge  = stage.isNext  ? '<span class="ts-card__badge ts-card__badge--next">Next up</span>' : ''
  const finalBadge = stage.isFinal ? '<span class="ts-card__badge ts-card__badge--final">★ Grand Final</span>' : ''

  return `
    <div class="ts-slide" data-stage="${stage.id}">
      <article class="ts-card ts-card--${stage.id}${stage.isNext ? ' ts-card--active' : ''}${stage.isFinal ? ' ts-card--final' : ''}">
        <span class="ts-card__bg-num" aria-hidden="true">${stage.num}</span>

        <header class="ts-card__header">
          <div class="ts-card__header-top">
            <span class="ts-card__short">${stage.short}</span>
            ${badge}${finalBadge}
          </div>
          <h3 class="ts-card__name">${stage.name}</h3>
          <time class="ts-card__dates">${stage.dates}</time>
        </header>

        <div class="ts-card__stats">
          ${statItem(stage.teams, 'Teams')}
          ${statItem(stage.matches, 'Matches')}
          ${extras}
        </div>

        <p class="ts-card__desc">${stage.description}</p>

        ${matchesHtml ? `<div class="ts-card__matches">${matchesHtml}</div>` : ''}
      </article>
    </div>`
}

// ── Inicialización ────────────────────────────────────────────────────────────
export async function initTournamentSlider(provider) {
  const track   = document.getElementById('ts-track')
  const dotsWrap = document.getElementById('ts-dots')
  const counter  = document.getElementById('ts-counter')
  const btnPrev  = document.getElementById('ts-prev')
  const btnNext  = document.getElementById('ts-next')

  if (!track) return

  // Obtener partidos del mock/API una sola vez
  let allMatches = []
  try { allMatches = await provider.getMatches() } catch (_) {}

  // Agrupar por etapa
  const byStage = {}
  for (const m of allMatches) {
    const k = m.stage?.id ?? 'groups'
    if (!byStage[k]) byStage[k] = []
    byStage[k].push(m)
  }

  // Generar slides
  const slides = STAGES.map(stage => {
    const stageMathces = byStage[stage.id] ?? []
    const matchesHtml  = stageMathces.length
      ? `<div class="ts-card__matches-inner">
           ${stageMathces.slice(0, 3).map(m => renderMatchCard(m, { compact: true })).join('')}
           ${stageMathces.length > 3 ? `<p class="ts-card__more">+${stageMathces.length - 3} more matches</p>` : ''}
         </div>`
      : ''
    return renderStageCard(stage, matchesHtml)
  })

  track.innerHTML = slides.join('')

  // Dots
  if (dotsWrap) {
    dotsWrap.innerHTML = STAGES.map((s, i) =>
      `<button class="ts-dot${i === 0 ? ' is-active' : ''}" data-index="${i}" aria-label="Go to ${s.name}"></button>`
    ).join('')
  }

  // ── Estado del slider ──────────────────────────────────────────────────────
  let current = 0
  const total = STAGES.length

  function updateUI() {
    if (counter) counter.textContent = `${current + 1} / ${total}`
    if (dotsWrap) {
      dotsWrap.querySelectorAll('.ts-dot').forEach((d, i) => {
        d.classList.toggle('is-active', i === current)
      })
    }
    if (btnPrev) btnPrev.disabled = current === 0
    if (btnNext) btnNext.disabled = current === total - 1
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, total - 1))
    const slideEl = track.querySelectorAll('.ts-slide')[current]
    if (slideEl) slideEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    updateUI()
  }

  // Botones
  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1))
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1))

  // Dots
  if (dotsWrap) {
    dotsWrap.addEventListener('click', e => {
      const dot = e.target.closest('.ts-dot')
      if (dot) goTo(Number(dot.dataset.index))
    })
  }

  // IntersectionObserver para sincronizar dot activo al hacer scroll manual
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          const slides = track.querySelectorAll('.ts-slide')
          const idx = [...slides].indexOf(entry.target)
          if (idx !== -1 && idx !== current) {
            current = idx
            updateUI()
          }
        }
      }
    }, { root: track, threshold: 0.5 })

    track.querySelectorAll('.ts-slide').forEach(s => io.observe(s))
  }

  updateUI()
}
