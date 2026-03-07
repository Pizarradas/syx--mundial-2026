/**
 * MODEL: Team
 * Contrato de dominio para un equipo.
 */

import {
  fallback, fallbackNum, fallbackArr, fallbackFlag
} from '../normalizers/field.normalizer.js'

export class Team {
  constructor(raw = {}) {
    this.id            = fallback(raw.id, 0)
    this.code          = fallback(raw.code, '???')
    this.name          = fallback(raw.name, 'Unknown Team')
    this.flag          = fallbackFlag(raw.flag)
    this.group         = fallback(raw.group, null)
    this.confederation = fallback(raw.confederation, null)
    this.coach         = fallback(raw.coach, null)
    this.ranking       = fallbackNum(raw.ranking, 0)
    this.badgeUrl      = raw.badgeUrl ?? null
    this.matches       = fallbackArr(raw.matches)

    // Stats derivadas (se pueden enriquecer con los partidos)
    this.stats = {
      played:          fallbackNum(raw.stats?.played, 0),
      won:             fallbackNum(raw.stats?.won, 0),
      drawn:           fallbackNum(raw.stats?.drawn, 0),
      lost:            fallbackNum(raw.stats?.lost, 0),
      goalsFor:        fallbackNum(raw.stats?.goalsFor, 0),
      goalsAgainst:    fallbackNum(raw.stats?.goalsAgainst, 0),
      goalDifference:  fallbackNum(raw.stats?.goalDifference, 0),
      points:          fallbackNum(raw.stats?.points, 0),
    }
  }

  get initials() {
    return this.code || this.name.slice(0, 3).toUpperCase()
  }

  get displayName() {
    return this.name
  }

  toJSON() {
    return { ...this }
  }
}
