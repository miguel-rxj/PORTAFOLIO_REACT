import { useEffect, useMemo, useRef, useState } from 'react'
import Scanner from './Scanner'
import cssIcon from '../assets/icons/css.svg'
import javascriptIcon from '../assets/icons/javascript.svg'
import pythonIcon from '../assets/icons/python.svg'
import { screenshotColumns } from '../data/screenshots'
import { formatCompactNumber, formatDate, formatRelativeTime } from '../utils/formatters'
import { fetchGitHubActivity } from '../utils/github'
import './GitHubActivity.css'

const GITHUB_USER = 'miguel-rxj'
const FETCH_LIMIT = 30
const MARQUEE_DIRECTIONS = ['up', 'down']
const LANGUAGE_ICONS = {
  JavaScript: javascriptIcon,
  Python: pythonIcon,
  CSS: cssIcon,
}

function CodeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
      <path d="m14 4-4 16" />
    </svg>
  )
}

function LanguageIcon({ name }) {
  const icon = LANGUAGE_ICONS[name]
  if (!icon) return <CodeIcon />
  return <img src={icon} alt="" width="20" height="20" />
}

function MarqueeGroup({ items, duplicate = false }) {
  return (
    <div className="gh-marquee__group" aria-hidden={duplicate ? 'true' : undefined}>
      {items.map((item) => (
        <img
          key={`${duplicate ? 'dup' : 'main'}-${item.src}`}
          className="gh-marquee__img"
          src={item.src}
          alt={duplicate ? '' : item.alt}
          width="160"
          height="160"
          decoding="async"
          style={{ objectPosition: item.position }}
        />
      ))}
    </div>
  )
}

function MarqueeColumn({ items, direction }) {
  return (
    <div className={`gh-marquee gh-marquee--${direction}`}>
      <div className="gh-marquee__track">
        <MarqueeGroup items={items} />
        <MarqueeGroup items={items} duplicate />
      </div>
    </div>
  )
}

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

    fetchGitHubActivity(username, { signal: controller.signal, limit: FETCH_LIMIT })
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
  }, [username])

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
        limit: FETCH_LIMIT,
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
  const topLanguages = useMemo(() => {
    const list = state.data?.stats?.topLanguages
    return Array.isArray(list) ? list.filter((item) => item?.name) : []
  }, [state.data])

  const languageFilters = useMemo(
    () => ['Todos', ...topLanguages.map((item) => item.name)],
    [topLanguages],
  )

  // [Módulo 2 - Métodos de Arrays y Objetos: .filter() para filtrar repositorios por lenguaje]
  const visibleRepos = useMemo(() => {
    const repos = Array.isArray(state.data?.repos)
      ? state.data.repos.filter(Boolean)
      : []
    const filtered =
      selectedLanguage === 'Todos'
        ? repos
        : repos.filter((repo) => (repo.language || 'Otros') === selectedLanguage)
    return filtered.slice(0, Math.max(1, limit))
  }, [state.data, selectedLanguage, limit])

  const stats = state.data?.stats
  const hasData = Boolean(state.data)
  const isLoading = state.status === 'loading'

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
        <div className="gh-hero">
          <div className="section__header gh-hero__content">
            <span className="badge">GitHub en vivo</span>
            <h2 id="github-title" className="section__title gh-hero__title">
              Actividad y repositorios recientes.
            </h2>
            <p className="gh-hero__subtitle">
              Datos obtenidos en tiempo real desde la API pública de GitHub para{' '}
              <span className="mono" translate="no">@{username}</span>, con caché temporal en{' '}
              <span className="mono" translate="no">sessionStorage</span>.
            </p>

            {hasData ? (
              <>
                <div className="gh-hero__summary">
                  <div className="gh-hero__total">
                    <span className="gh-hero__total-value">
                      {formatCompactNumber(stats?.totalRepos ?? 0)}
                    </span>
                    <span className="gh-hero__total-label">repositorios activos</span>
                  </div>
                  <p className="gh-hero__meta">
                    {state.data.fromCache ? 'Lectura desde caché local' : 'Sincronizado ahora'} ·{' '}
                    {formatDate(state.data.fetchedAt)}
                  </p>
                </div>

                {topLanguages.length > 0 ? (
                  <ul className="gh-hero__languages" aria-label="Lenguajes detectados">
                    {topLanguages.map(({ name, count }) => {
                      const numericCount = Number(count)
                      const total = Number.isFinite(numericCount) ? numericCount : 0
                      return (
                        <li key={name} className="gh-hero__language">
                          <span className="gh-hero__language-icon" aria-hidden="true">
                            <LanguageIcon name={name} />
                          </span>
                          <span className="gh-hero__language-text">
                            <span className="gh-hero__language-name" translate="no">
                              {name}
                            </span>
                            <span className="gh-hero__language-count">
                              {total} {total === 1 ? 'repositorio' : 'repositorios'}
                            </span>
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="gh-hero__meta">Sin lenguajes detectados.</p>
                )}
              </>
            ) : (
              <div
                className="gh-hero__summary"
                role={isLoading ? 'status' : undefined}
                aria-live={isLoading ? 'polite' : undefined}
              >
                <div className="gh-hero__total">
                  <span className="gh-hero__total-value">{isLoading ? '…' : '—'}</span>
                  <span className="gh-hero__total-label">repositorios activos</span>
                </div>
                <p className="gh-hero__meta">
                  {isLoading
                    ? 'Consultando actividad de GitHub…'
                    : 'No se pudieron cargar los datos de GitHub.'}
                </p>

                {isLoading ? (
                  <div className="gh-hero__languages" aria-hidden="true">
                    {[0, 1, 2, 3].map((item) => (
                      <div key={item} className="gh-hero__language">
                        <span className="gh-hero__language-icon" />
                        <span className="gh-hero__language-text">
                          <span className="gh-hero__placeholder" />
                          <span className="gh-hero__placeholder gh-hero__placeholder--short" />
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            )}

            <div className="gh-hero__actions">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={handleRefresh}
                disabled={isLoading}
              >
                {isLoading ? 'Sincronizando…' : 'Actualizar datos'}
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

          <div className="gh-hero__marquees">
            {screenshotColumns.map((items, index) => (
              <MarqueeColumn
                key={index}
                items={items}
                direction={MARQUEE_DIRECTIONS[index] ?? 'up'}
              />
            ))}
          </div>
        </div>

        {/* [Módulo 2 - Métodos de Arrays y Objetos: .map() para renderizar placeholders de carga] */}
        {isLoading && !hasData ? (
          <div
            className="projects__grid"
            role="status"
            aria-live="polite"
            aria-label="Cargando repositorios de GitHub"
          >
            {[1, 2, 3].map((item) => (
              <article key={item} className="card" style={{ minHeight: '220px' }}>
                <span className="pill mono" style={{ alignSelf: 'flex-start' }}>
                  Cargando…
                </span>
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
        {hasData ? (
          <div className="gh-results">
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
                  const description =
                    repo.description?.trim() || 'Repositorio sin descripción.'
                  const language = repo.language || 'Otros'

                  return (
                    <article
                      key={repo.id ?? repo.htmlUrl ?? name}
                      className="card card--hover"
                    >
                      <h3
                        className="card__title"
                        translate="no"
                        style={{ overflowWrap: 'anywhere', minWidth: 0 }}
                      >
                        {name}
                      </h3>
                      <p className="card__text">{description}</p>

                      <ul className="pill-list">
                        <li className="pill mono" translate="no">
                          {language}
                        </li>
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
