// [Módulo 1 - Fundamentos y ES6+: módulos ES (import/export) y destructuring]
import { useEffect, useMemo, useRef, useState } from 'react'
import Scanner from './Scanner'
import { formatCompactNumber, formatDate, formatRelativeTime } from '../utils/formatters'
import { fetchGitHubActivity } from '../utils/github'

const GITHUB_USER = 'miguel-rxj'

// [Módulo 1 - Fundamentos y ES6+: destructuring de props con valores por defecto]
function GitHubActivity({ username = GITHUB_USER, limit = 6 }) {
  const [state, setState] = useState({
    status: 'loading',
    data: null,
    error: null,
  })
  const [selectedLanguage, setSelectedLanguage] = useState('Todos')
  const controllerRef = useRef(null)

  // [Módulo 4 - Asincronía y Consumo de APIs: Promesas, AbortController y cancelación al desmontar]
  useEffect(() => {
    const controller = new AbortController()
    controllerRef.current = controller

    fetchGitHubActivity(username, { signal: controller.signal, limit })
      .then((data) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', data, error: null })
        }
      })
      .catch((error) => {
        // [Módulo 1 - Fundamentos y ES6+: optional chaining (?.) y nullish coalescing (??)]
        if (error?.name === 'AbortError' || controller.signal.aborted) return
        setState({
          status: 'error',
          data: null,
          error: error?.message ?? 'No se pudo cargar la actividad de GitHub.',
        })
      })

    return () => {
      controllerRef.current?.abort()
    }
  }, [username, limit])

  // [Módulo 4 - Asincronía y Consumo de APIs: async/await, try/catch y AbortController]
  // [Módulo 3 - Eventos, Formularios y RegEx: manejador de evento click para recarga manual]
  const handleRefresh = async () => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setState((prev) => ({ ...prev, status: 'loading', error: null }))

    try {
      const data = await fetchGitHubActivity(username, {
        signal: controller.signal,
        limit,
        forceRefresh: true,
      })
      if (!controller.signal.aborted) {
        setState({ status: 'success', data, error: null })
      }
    } catch (error) {
      if (error?.name === 'AbortError' || controller.signal.aborted) return
      setState({
        status: 'error',
        data: null,
        error: error?.message ?? 'No se pudo actualizar la actividad de GitHub.',
      })
    }
  }

  // [Módulo 2 - Métodos de Arrays y Objetos: .map() y spread operator para armar filtros]
  // [Módulo 1 - Fundamentos y ES6+: optional chaining (?.) y nullish coalescing (??)]
  const languageFilters = useMemo(() => {
    const top = state.data?.stats?.topLanguages ?? []
    return ['Todos', ...top.map((item) => item?.name).filter(Boolean)]
  }, [state.data])

  // [Módulo 2 - Métodos de Arrays y Objetos: .filter() para filtrar repositorios por lenguaje]
  const visibleRepos = useMemo(() => {
    const repos = Array.isArray(state.data?.repos)
      ? state.data.repos.filter(Boolean)
      : []
    if (selectedLanguage === 'Todos') return repos
    return repos.filter((repo) => (repo.language || 'Otros') === selectedLanguage)
  }, [state.data, selectedLanguage])

  const stats = state.data?.stats

  const handleCardPointerMove = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--x', `${event.clientX - rect.left}px`)
    card.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <section
      id="github"
      aria-labelledby="github-title"
      style={{ position: 'relative', width: '100%', overflow: 'hidden' }}
    >
      <div
        className="scanner-backdrop"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          overflow: 'hidden',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <Scanner
          color1="#0070f3"
          color2="#5227FF"
          color3="#93c5fd"
          opacity={0.75}
          glow={0.55}
          scanDirection="vertical"
          mouseInteraction={false}
          clickEffect="none"
        />
      </div>

      <div className="section" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section__header">
        <span className="badge">GitHub en vivo</span>
        <h2 id="github-title" className="section__title">
          Actividad y repositorios recientes.
        </h2>
        <p className="section__subtitle">
          Datos obtenidos en tiempo real desde la API pública de GitHub para{' '}
          <span className="mono" translate="no">@{username}</span>, con caché temporal en{' '}
          <span className="mono" translate="no">sessionStorage</span>.
        </p>

        <div className="card__actions" style={{ paddingTop: 0, marginTop: 0 }}>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={handleRefresh}
            disabled={state.status === 'loading'}
          >
            {state.status === 'loading' ? 'Sincronizando…' : 'Actualizar datos'}
          </button>
          <a
            href={`https://github.com/${encodeURIComponent(username)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost btn--sm"
          >
            Ver perfil <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* [Módulo 2 - Métodos de Arrays y Objetos: .map() para renderizar placeholders de carga] */}
      {state.status === 'loading' && !state.data ? (
        <div className="projects__grid" role="status" aria-live="polite" aria-label="Cargando repositorios de GitHub">
          {[1, 2, 3].map((item) => (
            <article key={item} className="card" style={{ minHeight: '220px' }}>
              <span className="pill mono" style={{ alignSelf: 'flex-start' }}>Cargando…</span>
              <p className="card__text">Consultando repositorios públicos en GitHub…</p>
            </article>
          ))}
        </div>
      ) : null}

      {state.status === 'error' ? (
        <article className="card" role="alert" style={{ borderColor: 'var(--border)' }}>
          <h3 className="card__title">No se pudo conectar con GitHub</h3>
          <p className="card__text">{state.error}</p>
          <div className="card__actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={handleRefresh}>
              Reintentar
            </button>
          </div>
        </article>
      ) : null}

      {/* [Módulo 6 - Funciones Avanzadas e Intl: formateo compacto y de fechas con Intl API] */}
      {/* [Módulo 2 - Métodos de Arrays y Objetos: .map() sobre topLanguages, filtros y repos] */}
      {state.data ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="skills__grid">
            <article className="card github__repos-card" onPointerMove={handleCardPointerMove}>
              <span className="card__title mono">Repositorios activos</span>
              <p className="section__title" style={{ margin: 0 }}>
                {formatCompactNumber(stats?.totalRepos ?? 0)}
              </p>
              <p className="card__text">
                {state.data.fromCache ? 'Lectura desde caché local' : 'Sincronizado ahora'} ·{' '}
                {formatDate(state.data.fetchedAt)}
              </p>
            </article>

            <article className="card">
              <span className="card__title mono">Lenguajes detectados</span>
              <ul className="pill-list">
                {(stats?.topLanguages ?? [])
                  .filter((item) => item?.name)
                  .slice(0, 5)
                  .map(({ name, count }) => (
                    <li key={name} className="pill mono" translate="no">
                      {name} ({count ?? 0})
                    </li>
                  ))}
              </ul>
            </article>
          </div>

          {languageFilters.length > 2 ? (
            <div className="pill-list" role="group" aria-label="Filtrar repositorios por lenguaje">
              {languageFilters.map((lang) => {
                const isActive = selectedLanguage === lang
                return (
                  <button
                    key={lang}
                    type="button"
                    className="pill mono"
                    aria-pressed={isActive}
                    onClick={() => setSelectedLanguage(lang)}
                    style={
                      isActive
                        ? {
                            borderColor: 'var(--accent)',
                            color: 'var(--text)',
                            background: 'var(--surface-soft)',
                          }
                        : undefined
                    }
                  >
                    {lang}
                  </button>
                )
              })}
            </div>
          ) : null}

          <div className="projects__grid">
            {visibleRepos.length > 0 ? (
              visibleRepos.map((repo) => {
                const name = repo.name || 'Repositorio sin nombre'
                const description = repo.description?.trim() || 'Repositorio sin descripción.'
                const language = repo.language || 'Otros'

                return (
                  <article key={repo.id ?? repo.htmlUrl ?? name} className="card card--hover">
                    <h3
                      className="card__title"
                      translate="no"
                      style={{ overflowWrap: 'anywhere', minWidth: 0 }}
                    >
                      {name}
                    </h3>
                    <p className="card__text">{description}</p>

                    <ul className="pill-list">
                      <li className="pill mono" translate="no">{language}</li>
                      <li
                        className="pill"
                        title={repo.updatedAt ? formatDate(repo.updatedAt) : undefined}
                      >
                        {formatRelativeTime(repo.updatedAt)}
                      </li>
                    </ul>

                    <div className="card__actions">
                      {repo.homepage ? (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--primary btn--sm"
                        >
                          Ver demo
                        </a>
                      ) : null}
                      {repo.htmlUrl ? (
                        <a
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--ghost btn--sm"
                        >
                          Código <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                )
              })
            ) : (
              <article className="card">
                <h3 className="card__title">Sin repositorios para mostrar</h3>
                <p className="card__text">
                  {selectedLanguage === 'Todos'
                    ? 'No se encontraron repositorios públicos para este perfil. Prueba a actualizar los datos.'
                    : `No hay repositorios en ${selectedLanguage}. Prueba con otro lenguaje.`}
                </p>
              </article>
            )}
          </div>
        </div>
      ) : null}
      </div>
    </section>
  )
}

export default GitHubActivity
