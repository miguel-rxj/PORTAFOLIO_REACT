// [Módulo 1 - Fundamentos y ES6+: módulos ES (import)]
import { sessionStore } from './storage'

const DEFAULT_USERNAME = 'miguel-rxj'
const GITHUB_API_BASE = 'https://api.github.com'
const CACHE_PREFIX = 'github_activity_'
const CACHE_TTL_MS = 10 * 60 * 1000

/**
 * Transforma, filtra, ordena y resume repositorios de la API de GitHub
 * aplicando métodos puros de arrays y objetos.
 *
 * @param {Array<Record<string, any>>} rawRepos
 * @param {{ limit?: number }} [options]
 */
// [Módulo 2 - Métodos de Arrays y Objetos: .filter(), .map(), .sort(), .reduce() y Object.entries()]
// [Módulo 1 - Fundamentos y ES6+: nullish coalescing (??), spread operator y arrow functions]
export function processRepositories(rawRepos, { limit = 6 } = {}) {
  const list = Array.isArray(rawRepos) ? rawRepos : []

  // [Módulo 2 - Métodos de Arrays y Objetos: filtrar repositorios activos y mapear propiedades]
  const activeRepos = list
    .filter((repo) => repo && !repo.fork && !repo.archived)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description ?? 'Repositorio sin descripción.',
      htmlUrl: repo.html_url,
      homepage: repo.homepage ? repo.homepage : null,
      language: repo.language ?? 'Otros',
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      updatedAt: repo.pushed_at ?? repo.updated_at ?? null,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
    }))

  // [Módulo 2 - Métodos de Arrays y Objetos: copia inmutable con spread y ordenamiento con .sort()]
  const sortedRepos = [...activeRepos].sort((a, b) => {
    if (b.stars !== a.stars) return b.stars - a.stars
    return new Date(b.updatedAt ?? 0).getTime() - new Date(a.updatedAt ?? 0).getTime()
  })

  // [Módulo 2 - Métodos de Arrays y Objetos: agregación de estadísticas con .reduce()]
  const summary = activeRepos.reduce(
    (acc, repo) => {
      acc.totalRepos += 1
      acc.totalStars += repo.stars
      acc.totalForks += repo.forks
      acc.languages[repo.language] = (acc.languages[repo.language] ?? 0) + 1
      return acc
    },
    { totalRepos: 0, totalStars: 0, totalForks: 0, languages: {} },
  )

  // [Módulo 2 - Métodos de Arrays y Objetos: Object.entries() y destructuring de tuplas]
  const topLanguages = Object.entries(summary.languages)
    .sort(([, countA], [, countB]) => countB - countA)
    .map(([name, count]) => ({ name, count }))

  return {
    repos: sortedRepos.slice(0, Math.max(1, limit)),
    stats: {
      totalRepos: summary.totalRepos,
      totalStars: summary.totalStars,
      totalForks: summary.totalForks,
      topLanguages,
    },
  }
}

/**
 * Obtiene la actividad de repositorios públicos de un usuario en GitHub
 * con soporte de cancelación (`AbortController`) y caché en `sessionStorage`.
 *
 * @param {string} [username='miguel-rxj']
 * @param {{ signal?: AbortSignal, limit?: number, forceRefresh?: boolean }} [options]
 */
// [Módulo 4 - Asincronía y Consumo de APIs: fetch(), async/await, manejo JSON y AbortController]
// [Módulo 5 - Web APIs y Storage: lectura y escritura de caché temporal en sessionStorage]
export async function fetchGitHubActivity(
  username = DEFAULT_USERNAME,
  { signal, limit = 6, forceRefresh = false } = {},
) {
  const cleanUser = String(username || DEFAULT_USERNAME).trim()
  // [Módulo 1 - Fundamentos y ES6+: template literals para claves y URLs dinámicas]
  const cacheKey = `${CACHE_PREFIX}${cleanUser}_${limit}`

  if (!forceRefresh) {
    const cached = sessionStore.get(cacheKey, null)
    if (cached) {
      return { ...cached, fromCache: true }
    }
  }

  const endpoint = `${GITHUB_API_BASE}/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=30&type=owner`
  const response = await fetch(endpoint, {
    signal,
    headers: {
      Accept: 'application/vnd.github+json',
    },
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`No se encontró el usuario "${cleanUser}" en GitHub.`)
    }
    if (response.status === 403 || response.status === 429) {
      throw new Error('Se alcanzó el límite temporal de peticiones de la API de GitHub.')
    }
    throw new Error(`Error al consultar GitHub (HTTP ${response.status}).`)
  }

  const rawData = await response.json()
  const processed = processRepositories(rawData, { limit })
  const payload = {
    username: cleanUser,
    fetchedAt: new Date().toISOString(),
    ...processed,
  }

  sessionStore.set(cacheKey, payload, CACHE_TTL_MS)
  return { ...payload, fromCache: false }
}
