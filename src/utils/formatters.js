// [Módulo 6 - Funciones Avanzadas e Intl: configuración de locale y tabla de unidades]
const DEFAULT_LOCALE = 'es-PE'

const RELATIVE_TIME_UNITS = [
  { unit: 'year', seconds: 31_536_000 },
  { unit: 'month', seconds: 2_592_000 },
  { unit: 'week', seconds: 604_800 },
  { unit: 'day', seconds: 86_400 },
  { unit: 'hour', seconds: 3_600 },
  { unit: 'minute', seconds: 60 },
  { unit: 'second', seconds: 1 },
]

// [Módulo 6 - Funciones Avanzadas e Intl: función pura auxiliar para validar fechas]
const parseValidDate = (input) => {
  if (input === null || input === undefined || input === '') return null
  const date = input instanceof Date ? input : new Date(input)
  return Number.isNaN(date.getTime()) ? null : date
}

/**
 * Formatea una fecha usando `Intl.DateTimeFormat` en español (`es-PE`).
 *
 * @param {string | number | Date} dateInput
 * @param {Intl.DateTimeFormatOptions} [options]
 * @returns {string}
 */
// [Módulo 6 - Funciones Avanzadas e Intl: formateo de fechas con Intl.DateTimeFormat]
export function formatDate(
  dateInput,
  options = { day: '2-digit', month: 'short', year: 'numeric' },
) {
  const date = parseValidDate(dateInput)
  if (!date) return 'Fecha no disponible'
  return new Intl.DateTimeFormat(DEFAULT_LOCALE, options).format(date)
}

/**
 * Formatea un número entero o decimal usando `Intl.NumberFormat` (`es-PE`).
 *
 * @param {number | string} value
 * @param {Intl.NumberFormatOptions} [options]
 * @returns {string}
 */
// [Módulo 6 - Funciones Avanzadas e Intl: formateo numérico con Intl.NumberFormat]
export function formatNumber(value, options = {}) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return '0'
  return new Intl.NumberFormat(DEFAULT_LOCALE, options).format(numeric)
}

/**
 * Formatea cifras grandes de manera compacta (ej. `1.2 k`).
 *
 * @param {number | string} value
 * @returns {string}
 */
// [Módulo 6 - Funciones Avanzadas e Intl: notación compacta con Intl.NumberFormat]
export function formatCompactNumber(value) {
  return formatNumber(value, { notation: 'compact', maximumFractionDigits: 1 })
}

/**
 * Formatea la diferencia temporal respecto a `now` con `Intl.RelativeTimeFormat`.
 *
 * @param {string | number | Date} dateInput
 * @param {Date} [now=new Date()]
 * @returns {string}
 */
// [Módulo 6 - Funciones Avanzadas e Intl: tiempos relativos con Intl.RelativeTimeFormat]
export function formatRelativeTime(dateInput, now = new Date()) {
  const date = parseValidDate(dateInput)
  if (!date) return 'Fecha no disponible'

  const diffSeconds = Math.round((date.getTime() - now.getTime()) / 1000)
  const formatter = new Intl.RelativeTimeFormat(DEFAULT_LOCALE, { numeric: 'auto' })

  for (const { unit, seconds } of RELATIVE_TIME_UNITS) {
    if (Math.abs(diffSeconds) >= seconds || unit === 'second') {
      return formatter.format(Math.round(diffSeconds / seconds), unit)
    }
  }

  return formatter.format(0, 'second')
}
