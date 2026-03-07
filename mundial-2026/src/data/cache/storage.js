/**
 * CACHE: SessionStorage wrapper
 * TTL simple para evitar llamadas repetidas a la API.
 */

const PREFIX = 'mundial26_'
const DEFAULT_TTL = 5 * 60 * 1000 // 5 minutos

export const cache = {
  set(key, data, ttl = DEFAULT_TTL) {
    try {
      sessionStorage.setItem(PREFIX + key, JSON.stringify({
        data,
        expires: Date.now() + ttl
      }))
    } catch {
      // sessionStorage puede estar bloqueado (private mode, etc.)
    }
  },

  get(key) {
    try {
      const raw = sessionStorage.getItem(PREFIX + key)
      if (!raw) return null
      const { data, expires } = JSON.parse(raw)
      if (Date.now() > expires) {
        sessionStorage.removeItem(PREFIX + key)
        return null
      }
      return data
    } catch {
      return null
    }
  },

  clear() {
    try {
      Object.keys(sessionStorage)
        .filter(k => k.startsWith(PREFIX))
        .forEach(k => sessionStorage.removeItem(k))
    } catch {
      // silencioso
    }
  }
}
