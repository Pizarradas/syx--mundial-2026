/**
 * DEVICE UTILITIES
 * Detección de capacidades del dispositivo para carga condicional.
 * Centralizado aquí para evitar duplicación y mantener una sola fuente de verdad.
 */

/**
 * Detecta si el viewport es mobile (< 768px).
 * Se evalúa en el momento de llamada — no reactivo.
 * Para decisiones de carga inicial (no para resize handlers).
 */
export const isMobile = () =>
  typeof window !== 'undefined' && window.innerWidth < 768

/**
 * Detecta si el usuario ha solicitado reducción de movimiento.
 * Respeta la preferencia del SO: Windows "Reducir movimiento",
 * macOS "Reducir movimiento", iOS/Android "Eliminate Motion".
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Detecta si el dispositivo tiene capacidad de hover precisa (mouse/trackpad).
 * Evita efectos hover en touchscreen.
 */
export const hasHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Detecta si la conexión es lenta (Save-Data o conexión 2G/slow-2G).
 * Útil para decidir si omitir vídeos o animaciones pesadas.
 */
export const isSlowConnection = () => {
  if (typeof navigator === 'undefined') return false
  const conn = navigator.connection ?? navigator.mozConnection ?? navigator.webkitConnection
  if (!conn) return false
  return conn.saveData === true ||
         conn.effectiveType === 'slow-2g' ||
         conn.effectiveType === '2g'
}
