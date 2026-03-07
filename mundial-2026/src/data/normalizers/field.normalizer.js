/**
 * FIELD NORMALIZER
 * Manejo graceful de campos faltantes en datos externos.
 * Los componentes UI nunca deben recibir undefined o null raw.
 */

export const fallback = (value, defaultValue = '—') =>
  value !== null && value !== undefined && value !== '' ? value : defaultValue

export const fallbackNum = (value, defaultValue = 0) =>
  typeof value === 'number' && !isNaN(value) ? value : defaultValue

export const fallbackArr = (value) =>
  Array.isArray(value) ? value : []

export const fallbackFlag = (flag) =>
  fallback(flag, '')

export const normalizeStatus = (status) => {
  const map = {
    FINISHED:  'finished',
    LIVE:      'live',
    IN_PLAY:   'live',
    PAUSED:    'live',
    SCHEDULED: 'scheduled',
    TIMED:     'scheduled',
    POSTPONED: 'postponed',
    CANCELLED: 'cancelled',
    SUSPENDED: 'suspended',
  }
  return map[status] ?? 'scheduled'
}

export const normalizeStage = (stageId) => {
  const map = {
    GROUP_STAGE:    { id: 'groups', name: 'Group Stage', short: 'Groups' },
    ROUND_OF_32:    { id: 'r32',    name: 'Round of 32', short: 'R32'    },
    ROUND_OF_16:    { id: 'r16',    name: 'Round of 16', short: 'R16'    },
    QUARTER_FINALS: { id: 'qf',     name: 'Quarter-finals', short: 'QF' },
    SEMI_FINALS:    { id: 'sf',     name: 'Semi-finals',  short: 'SF'   },
    THIRD_PLACE:    { id: 'r16',    name: 'Third Place',  short: '3rd'  },
    FINAL:          { id: 'final',  name: 'Final',        short: 'Final' },
  }
  return map[stageId] ?? { id: 'groups', name: stageId ?? 'Unknown', short: '?' }
}

export const formatDate = (utcDate) => {
  if (!utcDate) return '—'
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric'
    }).format(new Date(utcDate))
  } catch {
    return utcDate
  }
}

export const formatTime = (utcDate) => {
  if (!utcDate) return '—'
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
    }).format(new Date(utcDate))
  } catch {
    return '—'
  }
}

export const formatScore = (home, away) => {
  if (home === null || away === null) return null
  return `${fallbackNum(home)} – ${fallbackNum(away)}`
}
