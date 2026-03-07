/**
 * PROVIDER: football-data.org API v4
 * Solo se activa cuando VITE_FD_API_KEY está configurada.
 * Fallback automático a mockProvider si falla.
 */

import { cache }        from '../cache/storage.js'
import { Match }        from '../models/Match.js'
import { Team }         from '../models/Team.js'
import { mockProvider } from './mock.provider.js'

const BASE_URL   = 'https://api.football-data.org/v4'
const WC_2026_ID = 2000
const API_KEY    = import.meta.env.VITE_FD_API_KEY

// Si no hay API key, usa siempre el mock
const USE_MOCK = !API_KEY || import.meta.env.VITE_DATA_MODE === 'mock'

async function apiFetch(path) {
  const cacheKey = path.replace(/\//g, '_')
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'X-Auth-Token': API_KEY }
  })

  if (!res.ok) throw new Error(`API ${res.status}: ${path}`)

  const data = await res.json()
  cache.set(cacheKey, data)
  return data
}

// Mappers básicos football-data → modelos propios
function mapFDTeam(fdTeam) {
  return new Team({
    id:   fdTeam.id,
    code: fdTeam.tla ?? fdTeam.shortName?.slice(0, 3).toUpperCase(),
    name: fdTeam.name ?? fdTeam.shortName,
    flag: fdTeam.flag ?? '',
  })
}

function mapFDMatch(fdMatch) {
  return new Match({
    id:      fdMatch.id,
    stage:   fdMatch.stage,
    group:   fdMatch.group,
    utcDate: fdMatch.utcDate,
    status:  fdMatch.status,
    venue:   fdMatch.venue?.name,
    homeTeam: {
      id:   fdMatch.homeTeam.id,
      code: fdMatch.homeTeam.tla,
      name: fdMatch.homeTeam.shortName ?? fdMatch.homeTeam.name,
      flag: '',
    },
    awayTeam: {
      id:   fdMatch.awayTeam.id,
      code: fdMatch.awayTeam.tla,
      name: fdMatch.awayTeam.shortName ?? fdMatch.awayTeam.name,
      flag: '',
    },
    score: {
      home:   fdMatch.score?.fullTime?.home,
      away:   fdMatch.score?.fullTime?.away,
      winner: fdMatch.score?.winner,
    }
  })
}

export const footballDataProvider = {
  async getTournament() {
    if (USE_MOCK) return mockProvider.getTournament()
    try {
      const data = await apiFetch(`/competitions/${WC_2026_ID}`)
      return data
    } catch {
      return mockProvider.getTournament()
    }
  },

  async getTeams() {
    if (USE_MOCK) return mockProvider.getTeams()
    try {
      const data = await apiFetch(`/competitions/${WC_2026_ID}/teams`)
      return data.teams.map(mapFDTeam)
    } catch {
      return mockProvider.getTeams()
    }
  },

  async getTeam(idOrCode) {
    if (USE_MOCK) return mockProvider.getTeam(idOrCode)
    try {
      const data = await apiFetch(`/teams/${idOrCode}`)
      return mapFDTeam(data)
    } catch {
      return mockProvider.getTeam(idOrCode)
    }
  },

  async getMatches(filters = {}) {
    if (USE_MOCK) return mockProvider.getMatches(filters)
    try {
      const data = await apiFetch(`/competitions/${WC_2026_ID}/matches`)
      return data.matches.map(mapFDMatch)
    } catch {
      return mockProvider.getMatches(filters)
    }
  },

  async getMatch(id) {
    if (USE_MOCK) return mockProvider.getMatch(id)
    try {
      const data = await apiFetch(`/matches/${id}`)
      return mapFDMatch(data)
    } catch {
      return mockProvider.getMatch(id)
    }
  },

  async getStandings(group) {
    if (USE_MOCK) return mockProvider.getStandings(group)
    try {
      const data = await apiFetch(`/competitions/${WC_2026_ID}/standings`)
      if (group) return data.standings.find(s => s.group === group)?.table ?? []
      return data.standings
    } catch {
      return mockProvider.getStandings(group)
    }
  },

  async getFeaturedMatches() {
    if (USE_MOCK) return mockProvider.getFeaturedMatches()
    try {
      const data = await apiFetch(`/competitions/${WC_2026_ID}/matches?status=LIVE`)
      if (data.matches?.length) return data.matches.map(mapFDMatch).slice(0, 3)
      return mockProvider.getFeaturedMatches()
    } catch {
      return mockProvider.getFeaturedMatches()
    }
  }
}
