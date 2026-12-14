// [Módulo 5 - Web APIs y Storage: acceso seguro a localStorage y sessionStorage]
// [Módulo 4 - Asincronía y Consumo de APIs: manejo defensivo de errores con try/catch]
const resolveStorage = (type) => {
  if (typeof window === 'undefined') return null
  try {
    return type === 'session' ? window.sessionStorage : window.localStorage
  } catch {
    return null
  }
}

/**
 * Guarda un valor serializado en JSON dentro de `localStorage` o `sessionStorage`
 * con soporte opcional de expiración por timestamp (`ttlMs`).
 *
 * @param {string} key - Clave de almacenamiento.
 * @param {unknown} value - Valor serializable en JSON.
 * @param {{ ttlMs?: number | null, type?: 'local' | 'session' }} [options]
 * @returns {boolean} `true` si se guardó correctamente.
 */
// [Módulo 5 - Web APIs y Storage: serialización JSON y expiración por timestamp en Storage]
export function setStorageItem(key, value, { ttlMs = null, type = 'local' } = {}) {
  const storage = resolveStorage(type)
  if (!storage || !key) return false

  const expiresAt = typeof ttlMs === 'number' && ttlMs > 0 ? Date.now() + ttlMs : null
  const payload = { value, expiresAt }

  try {
    storage.setItem(key, JSON.stringify(payload))
    return true
  } catch {
    return false
  }
}

/**
 * Lee y deserializa un valor desde `localStorage` o `sessionStorage`.
 * Si el dato expiró o falla el parseo, limpia la clave y retorna `fallback`.
 *
 * @template T
 * @param {string} key - Clave de almacenamiento.
 * @param {T} [fallback=null] - Valor por defecto si no existe o expiró.
 * @param {{ type?: 'local' | 'session' }} [options]
 * @returns {T}
 */
// [Módulo 5 - Web APIs y Storage: lectura y deserialización con JSON.parse]
// [Módulo 1 - Fundamentos y ES6+: nullish coalescing (??) para retornar el fallback]
export function getStorageItem(key, fallback = null, { type = 'local' } = {}) {
  const storage = resolveStorage(type)
  if (!storage || !key) return fallback

  try {
    const raw = storage.getItem(key)
    if (raw === null) return fallback

    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && 'value' in parsed) {
      if (typeof parsed.expiresAt === 'number' && Date.now() > parsed.expiresAt) {
        storage.removeItem(key)
        return fallback
      }
      return parsed.value ?? fallback
    }

    return parsed ?? fallback
  } catch {
    return fallback
  }
}

/**
 * Elimina una clave de `localStorage` o `sessionStorage` de forma segura.
 *
 * @param {string} key - Clave a eliminar.
 * @param {{ type?: 'local' | 'session' }} [options]
 * @returns {boolean}
 */
// [Módulo 5 - Web APIs y Storage: eliminación segura de claves en Web Storage]
export function removeStorageItem(key, { type = 'local' } = {}) {
  const storage = resolveStorage(type)
  if (!storage || !key) return false

  try {
    storage.removeItem(key)
    return true
  } catch {
    return false
  }
}

/**
 * Fabrica una interfaz acotada a un tipo de almacenamiento específico.
 *
 * @param {'local' | 'session'} type
 */
// [Módulo 6 - Funciones Avanzadas e Intl: factory function con closures sobre `type`]
// [Módulo 1 - Fundamentos y ES6+: módulos ES (export const)]
export const createStorageClient = (type = 'local') => ({
  get: (key, fallback = null) => getStorageItem(key, fallback, { type }),
  set: (key, value, ttlMs = null) => setStorageItem(key, value, { ttlMs, type }),
  remove: (key) => removeStorageItem(key, { type }),
})

export const localStore = createStorageClient('local')
export const sessionStore = createStorageClient('session')
