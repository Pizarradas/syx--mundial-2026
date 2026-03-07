/**
 * PROVIDER: Mock Data
 * Sirve datos locales JSON cuando no hay API key configurada.
 * Simula la misma interfaz que el provider de football-data.org.
 */

import teamsRaw       from '../mock/teams.json'
import matchesRaw     from '../mock/matches.json'
import tournamentRaw  from '../mock/tournament.json'
import standingsRaw   from '../mock/standings.json'
import { Match }      from '../models/Match.js'
import { Team }       from '../models/Team.js'

// Enriquecer equipos con standings si disponibles
function enrichTeamWithStandings(team) {
  for (const groupKey of Object.keys(standingsRaw)) {
    const standing = standingsRaw[groupKey].find(s => s.teamId === team.id)
    if (standing) {
      return new Team({ ...team, stats: standing })
    }
  }
  return new Team(team)
}

export const mockProvider = {
  async getTournament() {
    return tournamentRaw
  },

  async getTeams() {
    return teamsRaw.map(t => enrichTeamWithStandings(t))
  },

  async getTeam(idOrCode) {
    const raw = teamsRaw.find(t =>
      t.id === Number(idOrCode) || t.code === String(idOrCode).toUpperCase()
    )
    if (!raw) return null
    const team = enrichTeamWithStandings(raw)
    // Añadir partidos del equipo
    team.matches = matchesRaw
      .filter(m => m.homeTeam.id === team.id || m.awayTeam.id === team.id)
      .map(m => new Match(m))
    return team
  },

  async getMatches({ stage, group, status } = {}) {
    let results = matchesRaw.map(m => new Match(m))

    if (stage)  results = results.filter(m => m.stage.id === stage || m.stage.id === 'groups' && stage === 'GROUP_STAGE')
    if (group)  results = results.filter(m => m.group === group)
    if (status) results = results.filter(m => m.status === status.toLowerCase())

    return results
  },

  async getMatch(id) {
    const raw = matchesRaw.find(m => m.id === Number(id))
    return raw ? new Match(raw) : null
  },

  async getStandings(group) {
    if (group) return standingsRaw[group] ?? []
    return standingsRaw
  },

  async getFeaturedMatches() {
    // Partidos más relevantes para el hero: knockout o live
    const all = matchesRaw.map(m => new Match(m))
    const knockout = all.filter(m => m.isKnockout)
    const live     = all.filter(m => m.isLive)
    return [...live, ...knockout].slice(0, 3)
  }
}
