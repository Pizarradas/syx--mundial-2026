/**
 * VENUES MAP — FIFA World Cup 2026
 * Mapa interactivo Leaflet.js — CircleMarker puro, sin divIcon.
 */

import '../styles/main.scss'
import 'leaflet/dist/leaflet.css'    // procesado por Vite, garantizado antes del script
import L from 'leaflet'

import { VENUES, TOTAL_CAPACITY } from '@data/venues-data.js'

// ─── Colores por país ─────────────────────────────────────────────────────
const C = {
  usa:    '#1d4ed8',
  canada: '#dc2626',
  mexico: '#d97706',
}
const GLOW = {
  usa:    '#3b82f6',
  canada: '#f87171',
  mexico: '#fbbf24',
}

// ─── Panel lateral ────────────────────────────────────────────────────────
const COUNTRY_ISO = { usa: 'us', canada: 'ca', mexico: 'mx' }

function countryFlagImg(country, label) {
  const iso = COUNTRY_ISO[country]
  if (!iso) return ''
  return `<img src="${import.meta.env.BASE_URL}flags/${iso}.svg" class="flag-svg" alt="${label} flag" loading="lazy" width="32" height="22">`
}

function buildPanel(venue) {
  const flag  = countryFlagImg(venue.country, venue.countryLabel)
  const fill  = C[venue.country]
  const glow  = GLOW[venue.country]

  const phases = venue.phases
    .map(p => `<span class="venue-panel__phase-tag">${p}</span>`)
    .join('')

  const notableHtml = (venue.notableEvents ?? [])
    .map(ev => `
      <li class="venue-panel__event-item">
        <span class="venue-panel__event-dot" style="background:${fill}"></span>
        <span>${ev}</span>
      </li>`)
    .join('')

  const renovated = venue.renovated
    ? `<span class="venue-panel__meta-item">
         <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 1L11 3.5 12.5 5 15 2.5 13.5 1zM1 11.5V15h3.5l6-6-3.5-3.5-6 6z"/></svg>
         Renovado ${venue.renovated}
       </span>`
    : ''

  return `
    <div class="venue-panel__header" style="--pin-color:${fill};--pin-glow:${glow}">
      <div class="venue-panel__header-bg"></div>
      <div class="venue-panel__country-badge">
        <span class="venue-panel__country-flag">${flag}</span>
        <span class="venue-panel__country-label">${venue.countryLabel}</span>
      </div>
      <h2 class="venue-panel__name">${venue.name}</h2>
      <p class="venue-panel__location">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a5 5 0 0 0-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>
        ${venue.city}${venue.state ? ', ' + venue.state : ''}
      </p>
    </div>

    <div class="venue-panel__body">

      ${venue.highlight ? `
      <div class="venue-panel__highlight" style="--pin-color:${fill}">
        <span class="venue-panel__highlight-icon">★</span>
        <span>${venue.highlight}</span>
      </div>` : ''}

      <p class="venue-panel__description">${venue.description}</p>

      <!-- ── Stats grid ────────────────────────── -->
      <div class="venue-panel__stats">
        <div class="venue-panel__stat">
          <span class="venue-panel__stat-value">${venue.capacity.toLocaleString()}</span>
          <span class="venue-panel__stat-label">Capacidad</span>
        </div>
        <div class="venue-panel__stat">
          <span class="venue-panel__stat-value">${venue.matches}</span>
          <span class="venue-panel__stat-label">Partidos</span>
        </div>
        <div class="venue-panel__stat">
          <span class="venue-panel__stat-value">${venue.altitude} m</span>
          <span class="venue-panel__stat-label">Altitud</span>
        </div>
        <div class="venue-panel__stat">
          <span class="venue-panel__stat-value">${venue.opened}</span>
          <span class="venue-panel__stat-label">Inaugurado</span>
        </div>
      </div>

      <!-- ── Metadatos ─────────────────────────── -->
      <div class="venue-panel__meta">
        <span class="venue-panel__meta-item">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm.5 3v4.25l3 1.75-.5.87L7.5 9V4h1z"/></svg>
          ${venue.roofType}
        </span>
        <span class="venue-panel__meta-item">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 11l2-6h8l2 6H2zm1.5-1h9l-1.5-4h-6L3.5 10zM1 12h14v1.5H1V12z"/></svg>
          ${venue.surface}
        </span>
        <span class="venue-panel__meta-item">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 1H3a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V6L9 1zm0 1.5L13.5 6H9V2.5zM4 9h8v1H4V9zm0 2.5h8v1H4v-1zm0-5h4v1H4V6.5z"/></svg>
          Arq. ${venue.architect}
        </span>
        ${renovated}
        ${venue.team ? `
        <span class="venue-panel__meta-item">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a3.5 3.5 0 1 1 0 7A3.5 3.5 0 0 1 8 1zm-5 9.5h10c.83 0 1.5.67 1.5 1.5v.5c0 1.5-2.5 3-6.5 3S2 13 2 11.5V12c0-.83.67-1.5 1.5-1.5z"/></svg>
          ${venue.team}
        </span>` : ''}
        ${venue.airport ? `
        <span class="venue-panel__meta-item">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M15 12.5H1v1h14v-1zm-1-2.8l-5-1.4V4a2 2 0 0 0-4 0v4.3l-5 1.4-.3 1.3 5-1V11l-1.5 1V13l2.8-.75L8 13l2.8.75V12L9.5 11V9.5l5 1-.5-1.3z"/></svg>
          ${venue.airport}
        </span>` : ''}
      </div>

      <!-- ── Fases ──────────────────────────────── -->
      <div class="venue-panel__phases">${phases}</div>

      <!-- ── Eventos históricos ─────────────────── -->
      ${notableHtml ? `
      <div class="venue-panel__events">
        <h3 class="venue-panel__events-title">Momentos históricos</h3>
        <ul class="venue-panel__events-list">${notableHtml}</ul>
      </div>` : ''}

      <!-- ── Dato curioso ───────────────────────── -->
      ${venue.funFact ? `
      <div class="venue-panel__fun-fact" style="--pin-color:${fill}">
        <span class="venue-panel__fun-fact-icon">💡</span>
        <p>${venue.funFact}</p>
      </div>` : ''}

      <!-- ── CTA ───────────────────────────────── -->
      ${venue.mapsUrl ? `
      <a class="venue-panel__maps-btn btn btn--secondary" href="${venue.mapsUrl}" target="_blank" rel="noopener">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1a5 5 0 0 0-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>
        Ver en Google Maps
      </a>` : ''}

    </div>`
}

// ─── Mapa ─────────────────────────────────────────────────────────────────
// Geometría de Natural Earth (dominio público) servida con la propia web.
// Los colores están en _venues-map.scss (.basemap-*).
async function addBasemap(map) {
  // Panel propio, por debajo de los marcadores
  map.createPane('basemap').style.zIndex = 250

  const { default: geo } = await import('@data/basemap/americas.json')
  const renderer = L.svg({ pane: 'basemap', padding: 0.5 })

  ;['neighbours', 'hosts', 'lakes'].forEach(name => {
    L.geoJSON(geo[name], {
      pane:        'basemap',
      renderer,
      interactive: false,
      style:       { className: `basemap-${name}`, weight: 1 },
      attribution: '<a href="https://www.naturalearthdata.com">Natural Earth</a>',
    }).addTo(map)
  })
}

function initMap() {
  const mapEl = document.getElementById('venues-map')
  if (!mapEl) return

  // Guard: Leaflet marca el elemento con _leaflet_id una vez inicializado
  if (mapEl._leaflet_id) return

  // Altura: 75 % del viewport, mínimo 520 px
  mapEl.style.height = Math.max(Math.round(window.innerHeight * 0.75), 520) + 'px'

  const map = L.map(mapEl, {
    center:             [37, -95],
    zoom:               4,
    minZoom:            window.innerWidth < 800 ? 3 : 4,
    maxZoom:            7,      // detalle máximo de la geometría local
    maxBounds:          [[-58, -180], [84, -10]],
    zoomControl:        true,
    attributionControl: true,
  })

  // Mapa base propio (sin teselas ni API key). Va en segundo plano:
  // si fallara, los marcadores siguen funcionando.
  addBasemap(map).catch(e => console.warn('[venues] basemap error:', e))

  // ── Marcadores ──────────────────────────────────────────────────────
  const byCountry = { usa: [], canada: [], mexico: [] }

  const panel     = document.getElementById('venue-panel')
  const panelBody = document.getElementById('venue-panel-body')

  VENUES.forEach(venue => {
    const lat = venue.coords[0]
    const lng = venue.coords[1]
    const r   = venue.isFinal ? 13 : venue.isOpening ? 11 : 8
    const col = C[venue.country] ?? '#888'

    const marker = L.circleMarker(L.latLng(lat, lng), {
      radius:      r,
      fillColor:   col,
      fillOpacity: 0.85,
      color:       '#fff',
      weight:      1.8,
      opacity:     0.9,
    }).addTo(map)

    const finalBadge = venue.isFinal   ? '<span class="vtt-badge vtt-badge--final">FINAL</span>'
                     : venue.isOpening ? '<span class="vtt-badge vtt-badge--opening">INAUGURACIÓN</span>'
                     : ''
    marker.bindTooltip(`
      <div class="venue-tooltip">
        ${finalBadge}
        <strong class="vtt-name">${venue.name}</strong>
        <span class="vtt-city">${venue.city}</span>
        <div class="vtt-stats">
          <span>${venue.capacity.toLocaleString()} esp.</span>
          <span>${venue.matches} partidos</span>
          <span>${venue.altitude} m alt.</span>
        </div>
      </div>`,
      { direction: 'top', offset: L.point(0, -r - 6), className: 'venue-tooltip-wrap' }
    )

    marker.on('mouseover', () => marker.setStyle({ radius: r + 4, fillOpacity: 1 }))
    marker.on('mouseout',  () => marker.setStyle({ radius: r, fillOpacity: 0.85 }))

    marker.on('click', () => {
      if (panelBody) panelBody.innerHTML = buildPanel(venue)
      if (panel)     panel.classList.add('is-open')
      map.panTo(L.latLng(lat, lng))
    })

    if (byCountry[venue.country]) byCountry[venue.country].push(marker)
  })

  // ── Filtros ──────────────────────────────────────────────────────────
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('is-active'))
      btn.classList.add('is-active')

      const filter = btn.dataset.filter
      const all    = Object.values(byCountry).flat()

      // Ocultar / mostrar según filtro
      all.forEach(m => map.removeLayer(m))
      const show = filter === 'all' ? all : (byCountry[filter] ?? [])
      show.forEach(m => map.addLayer(m))

      if (filter !== 'all' && show.length) {
        const bounds = L.latLngBounds(show.map(m => m.getLatLng()))
        map.fitBounds(bounds.pad(0.4))
      } else {
        map.setView([37, -95], 4)
      }

      if (panel) panel.classList.remove('is-open')
    })
  })

  // ── Cerrar panel ─────────────────────────────────────────────────────
  document.getElementById('venue-panel-close')?.addEventListener('click', () => {
    panel?.classList.remove('is-open')
  })

  // Corregir tamaño tras animaciones CSS
  setTimeout(() => map.invalidateSize(), 300)
}

// ─── Bootstrap ────────────────────────────────────────────────────────────
// Importamos nav/theme de forma independiente para que un fallo en GSAP
// no impida que el mapa se inicialice.
async function init() {
  try {
    const { initThemeSwitcher } = await import('@comp/shared/theme-switcher.js')
    const { initNav }           = await import('@comp/shared/nav.js')
    initNav()
    initThemeSwitcher()
  } catch (e) {
    console.warn('[venues] nav/theme init error:', e)
  }

  try {
    const { initReveals, initScrollProgress, initNavScroll } = await import('@story/gsap/reveal.js')
    initReveals()
    initScrollProgress()
    initNavScroll()
  } catch (e) {
    // Si GSAP falla, forzamos visibilidad de los elementos con data-reveal
    console.warn('[venues] GSAP init error:', e)
    document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach(el => {
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
  }

  // El mapa se inicializa siempre, aunque lo anterior falle
  initMap()

  // Stats del hero
  const el = document.getElementById('stat-total-cap')
  if (el) el.textContent = TOTAL_CAPACITY.toLocaleString()
}

document.addEventListener('DOMContentLoaded', init)
