// [Módulo 3 - Eventos, Formularios y RegEx: expresiones regulares de validación y limpieza]
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const HTML_TAG_REGEX = /<[^>]*>/g
const MULTI_SPACE_REGEX = /[ \t]{2,}/g
const NAME_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ' -]{2,80}$/

// [Módulo 2 - Métodos de Arrays y Objetos: Array.from() y .filter() para depurar caracteres]
const stripControlChars = (text) =>
  Array.from(text)
    .filter((char) => {
      const code = char.charCodeAt(0)
      return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127)
    })
    .join('')

/**
 * Limpia una cadena de texto eliminando etiquetas HTML, caracteres de control
 * y espacios redundantes.
 *
 * @param {unknown} value - Valor de entrada.
 * @param {Object} [options]
 * @param {number} [options.maxLength] - Longitud máxima opcional.
 * @param {boolean} [options.preserveNewlines=false] - Si mantiene saltos de línea.
 * @returns {string} Texto sanitizado.
 */
// [Módulo 3 - Eventos, Formularios y RegEx: sanitización pura de entradas de texto]
// [Módulo 1 - Fundamentos y ES6+: destructuring de opciones y nullish coalescing (??)]
export function sanitizeText(value, { maxLength, preserveNewlines = false } = {}) {
  let clean = stripControlChars(String(value ?? '')).replace(HTML_TAG_REGEX, '')

  clean = preserveNewlines
    ? clean.replace(/\r\n?/g, '\n').replace(MULTI_SPACE_REGEX, ' ')
    : clean.replace(/\s+/g, ' ')

  clean = clean.trim()

  if (typeof maxLength === 'number' && maxLength > 0 && clean.length > maxLength) {
    clean = clean.slice(0, maxLength).trim()
  }

  return clean
}

/**
 * Valida si un correo electrónico cumple un formato estándar.
 *
 * @param {unknown} email - Correo a validar.
 * @returns {boolean} `true` si el formato es válido.
 */
// [Módulo 3 - Eventos, Formularios y RegEx: validación de correo con RegEx.test()]
export function validateEmail(email) {
  const normalized = sanitizeText(email, { maxLength: 254 }).toLowerCase()
  if (!normalized || normalized.length > 254) return false
  return EMAIL_REGEX.test(normalized)
}

/**
 * Sanitiza y valida todos los campos de un formulario de contacto.
 *
 * @param {{ name?: unknown, email?: unknown, subject?: unknown, message?: unknown }} fields
 * @returns {{
 *   isValid: boolean,
 *   errors: Record<string, string>,
 *   data: { name: string, email: string, subject: string, message: string }
 * }}
 */
// [Módulo 3 - Eventos, Formularios y RegEx: validación integral de formulario y sanitización]
export function validateContactForm(fields = {}) {
  const data = {
    name: sanitizeText(fields.name, { maxLength: 80 }),
    email: sanitizeText(fields.email, { maxLength: 254 }).toLowerCase(),
    subject: sanitizeText(fields.subject, { maxLength: 120 }),
    message: sanitizeText(fields.message, { maxLength: 1500, preserveNewlines: true }),
  }

  const errors = {}

  if (!data.name) {
    errors.name = 'Ingresa tu nombre.'
  } else if (!NAME_REGEX.test(data.name)) {
    errors.name = 'Usa entre 2 y 80 caracteres alfabéticos válidos.'
  }

  if (!data.email) {
    errors.email = 'Ingresa tu correo electrónico.'
  } else if (!validateEmail(data.email)) {
    errors.email = 'El formato del correo electrónico no es válido.'
  }

  if (data.subject && data.subject.length < 3) {
    errors.subject = 'El asunto debe tener al menos 3 caracteres.'
  }

  if (!data.message) {
    errors.message = 'Escribe un mensaje antes de enviar.'
  } else if (data.message.length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres.'
  }

  // [Módulo 2 - Métodos de Arrays y Objetos: Object.keys() para comprobar si hay errores]
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data,
  }
}
