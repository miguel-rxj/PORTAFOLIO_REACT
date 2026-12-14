/**
 * Crea una versión debounced de `fn` que retrasa su ejecución hasta que
 * transcurran `delay` ms desde la última invocación.
 *
 * @template {(...args: any[]) => any} T
 * @param {T} fn - Función a controlar.
 * @param {number} [delay=300] - Tiempo de espera en milisegundos.
 * @returns {T & { cancel: () => void }} Función debounced con método `.cancel()`.
 */
// [Módulo 6 - Funciones Avanzadas e Intl: closures, debounce y parámetros rest]
export function debounce(fn, delay = 300) {
  if (typeof fn !== 'function') {
    throw new TypeError('debounce esperaba una función como primer argumento.')
  }

  // [Módulo 6 - Funciones Avanzadas e Intl: variable privada capturada por closure]
  let timerId = null

  // [Módulo 1 - Fundamentos y ES6+: rest parameters (...args) para reenviar argumentos]
  const debounced = function (...args) {
    if (timerId !== null) {
      window.clearTimeout(timerId)
    }

    timerId = window.setTimeout(() => {
      timerId = null
      fn.apply(this, args)
    }, Math.max(0, delay))
  }

  // [Módulo 6 - Funciones Avanzadas e Intl: método adjunto que accede al closure]
  debounced.cancel = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId)
      timerId = null
    }
  }

  return debounced
}

/**
 * Crea una versión throttled de `fn` que como máximo se ejecuta una vez
 * cada `limit` ms, conservando la última llamada pendiente (trailing edge).
 *
 * @template {(...args: any[]) => any} T
 * @param {T} fn - Función a limitar.
 * @param {number} [limit=200] - Intervalo mínimo entre ejecuciones en ms.
 * @returns {T & { cancel: () => void }} Función throttled con método `.cancel()`.
 */
// [Módulo 6 - Funciones Avanzadas e Intl: closures, throttle y control de frecuencia]
export function throttle(fn, limit = 200) {
  if (typeof fn !== 'function') {
    throw new TypeError('throttle esperaba una función como primer argumento.')
  }

  // [Módulo 6 - Funciones Avanzadas e Intl: estado interno persistente mediante closure]
  const wait = Math.max(0, limit)
  let lastRun = 0
  let timerId = null

  // [Módulo 1 - Fundamentos y ES6+: rest parameters (...args) y arrow functions]
  const throttled = function (...args) {
    const now = Date.now()
    const remaining = wait - (now - lastRun)

    if (remaining <= 0) {
      if (timerId !== null) {
        window.clearTimeout(timerId)
        timerId = null
      }
      lastRun = now
      fn.apply(this, args)
      return
    }

    if (timerId === null) {
      timerId = window.setTimeout(() => {
        lastRun = Date.now()
        timerId = null
        fn.apply(this, args)
      }, remaining)
    }
  }

  throttled.cancel = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId)
      timerId = null
    }
  }

  return throttled
}
