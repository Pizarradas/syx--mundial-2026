/**
 * FLAG UTILS
 * Convierte el código FIFA de 3 letras al código ISO 2 letras
 * para resolver la ruta del SVG en /flags/<iso2>.svg
 *
 * Cubre todos los posibles clasificados al Mundial 2026 (48 naciones)
 * más selecciones habituales de fase de grupos.
 */

const FIFA_TO_ISO = {
  // Naciones anfitrionas
  USA: 'us', MEX: 'mx', CAN: 'ca',
  // CONMEBOL
  BRA: 'br', ARG: 'ar', URU: 'uy', COL: 'co', CHI: 'cl',
  PER: 'pe', ECU: 'ec', PAR: 'py', BOL: 'bo', VEN: 've',
  // UEFA
  FRA: 'fr', ESP: 'es', GER: 'de', ENG: 'gb-eng', POR: 'pt',
  NED: 'nl', ITA: 'it', BEL: 'be', CRO: 'hr', DEN: 'dk',
  SUI: 'ch', AUT: 'at', POL: 'pl', SRB: 'rs', TUR: 'tr',
  UKR: 'ua', SCO: 'gb-sct', WAL: 'gb-wls', NIR: 'gb-nir',
  SVK: 'sk', SVN: 'si', GRE: 'gr', HUN: 'hu', CZE: 'cz',
  ROU: 'ro', NOR: 'no', SWE: 'se', FIN: 'fi', ISL: 'is',
  ALB: 'al', BOS: 'ba', MKD: 'mk', MNE: 'me', GEO: 'ge',
  // AFC
  JPN: 'jp', KOR: 'kr', AUS: 'au', IRN: 'ir', SAU: 'sa',
  QAT: 'qa', UAE: 'ae', IRQ: 'iq', JOR: 'jo', BHR: 'bh',
  KUW: 'kw', OMA: 'om', CHN: 'cn', THA: 'th', VIE: 'vn',
  IND: 'in', PAK: 'pk', IDN: 'id', MAS: 'my', PHI: 'ph',
  // CAF
  MAR: 'ma', SEN: 'sn', EGY: 'eg', NGA: 'ng', CMR: 'cm',
  GHA: 'gh', CIV: 'ci', TUN: 'tn', ALG: 'dz', RWA: 'rw',
  ETH: 'et', TAN: 'tz', ZIM: 'zw', NAM: 'na', MOZ: 'mz',
  ANG: 'ao', UGA: 'ug', KEN: 'ke', ZAM: 'zm', ZAF: 'za',
  // CONCACAF
  CRC: 'cr', PAN: 'pa', HON: 'hn', GTM: 'gt',
  SLV: 'sv', JAM: 'jm', HAI: 'ht', TRI: 'tt', CUB: 'cu',
  // OFC
  NZL: 'nz', FIJ: 'fj', SOL: 'sb', VAN: 'vu', TAH: 'pf',
  // Fallback para códigos alternativos API
  GEA: 'de', KVX: 'xk',
}

/**
 * Devuelve la URL del SVG para el código FIFA de 3 letras.
 * @param {string} code — código FIFA de 3 letras (ej. 'MEX', 'USA')
 * @returns {string|null}
 */
export function flagUrl(code) {
  if (!code || code === '???') return null
  const iso = FIFA_TO_ISO[code.toUpperCase()]
  return iso ? `${import.meta.env.BASE_URL}flags/${iso}.svg` : null
}

/**
 * Genera el HTML de la bandera como <img> SVG.
 * Si el SVG no existe, muestra el código del país como texto accesible.
 *
 * @param {string} code   — código FIFA de 3 letras (ej. 'MEX', 'USA')
 * @param {string} label  — nombre del equipo para aria-label
 * @returns {string} HTML string — nunca emojis
 */
export function flagHtml(code, label) {
  const url = flagUrl(code)
  if (url) {
    return `<img src="${url}" class="flag-svg" alt="${label ?? code} flag" loading="lazy" width="28" height="20">`
  }
  // Fallback neutro: código de país en texto, sin emoji
  const display = (code && code !== '???') ? code.toUpperCase() : '?'
  return `<span class="flag-placeholder" aria-label="${label ?? display}">${display}</span>`
}
