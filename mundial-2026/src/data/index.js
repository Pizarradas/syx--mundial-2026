/**
 * DATA LAYER — Punto de entrada público
 * Los componentes solo importan desde aquí.
 * La implementación concreta (API vs mock) es transparente.
 */

export { footballDataProvider as dataProvider } from './providers/football-data.js'
export { Match }   from './models/Match.js'
export { Team }    from './models/Team.js'
export { cache }   from './cache/storage.js'
export * from './normalizers/field.normalizer.js'
