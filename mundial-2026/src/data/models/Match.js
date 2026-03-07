/**
 * MODEL: Match
 * Contrato de dominio para un partido.
 * Los componentes UI solo consumen este modelo — nunca datos crudos de API.
 */

import {
  fallback, fallbackNum, fallbackFlag,
  normalizeStatus, normalizeStage,
  formatDate, formatTime, formatScore
} from '../normalizers/field.normalizer.js'

export class Match {
  constructor(raw = {}) {
    this.id         = fallback(raw.id, 0)
    this.stage      = normalizeStage(raw.stage)
    this.group      = fallback(raw.group, null)
    this.matchday   = raw.matchday ?? null
    this.utcDate    = fallback(raw.utcDate, null)
    this.dateLabel  = formatDate(raw.utcDate)
    this.timeLabel  = formatTime(raw.utcDate)
    this.status     = normalizeStatus(raw.status)
    this.venue      = fallback(raw.venue, 'TBD')
    this.city       = fallback(raw.city, null)

    this.homeTeam = {
      id:   fallback(raw.homeTeam?.id, 0),
      code: fallback(raw.homeTeam?.code, '???'),
      name: fallback(raw.homeTeam?.name, 'TBD'),
      flag: fallbackFlag(raw.homeTeam?.flag),
    }

    this.awayTeam = {
      id:   fallback(raw.awayTeam?.id, 0),
      code: fallback(raw.awayTeam?.code, '???'),
      name: fallback(raw.awayTeam?.name, 'TBD'),
      flag: fallbackFlag(raw.awayTeam?.flag),
    }

    const scoreRaw = raw.score ?? {}
    this.score = {
      home:       scoreRaw.home   ?? null,
      away:       scoreRaw.away   ?? null,
      display:    formatScore(scoreRaw.home, scoreRaw.away),
      winner:     fallback(scoreRaw.winner, null),
    }
  }

  get isLive()      { return this.status === 'live'      }
  get isFinished()  { return this.status === 'finished'  }
  get isScheduled() { return this.status === 'scheduled' }
  get isFinal()     { return this.stage.id === 'final'   }
  get isKnockout()  { return !['groups'].includes(this.stage.id) }

  get homeWon() { return this.score.winner === 'HOME' }
  get awayWon() { return this.score.winner === 'AWAY' }
  get isDraw()  { return this.score.winner === 'DRAW' }

  toJSON() {
    return { ...this }
  }
}
