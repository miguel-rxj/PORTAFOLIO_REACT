import { useEffect, useId, useRef, useState } from 'react'

function CodeBlock({ title = 'terminal', code }) {
  const [status, setStatus] = useState('idle')
  const titleId = useId()
  const resetTimer = useRef(null)

  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  const handleCopy = async () => {
    window.clearTimeout(resetTimer.current)
    setStatus('copying')
    try {
      await navigator.clipboard.writeText(code)
      setStatus('copied')
      resetTimer.current = window.setTimeout(() => setStatus('idle'), 1500)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__header">
        <div className="code-block__dots" aria-hidden="true">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <span className="code-block__title mono" id={titleId} translate="no">{title}</span>
        <button type="button" className="code-block__copy" onClick={handleCopy} disabled={status === 'copying'} aria-label={`Copiar código de ${title}`}>
          {status === 'copying' ? 'Copiando…' : status === 'copied' ? 'Copiado' : 'Copiar'}
        </button>
      </div>

      <p className={status === 'error' ? 'code-block__error' : 'visually-hidden'} aria-live="polite" aria-atomic="true">
        {status === 'error' ? 'No se pudo copiar. Selecciona el código y cópialo manualmente, o permite el acceso al portapapeles e inténtalo de nuevo.' : status === 'copied' ? 'Código copiado.' : ''}
      </p>
      <pre className="code-block__body mono" aria-labelledby={titleId} tabIndex={0}>
        <code translate="no">{code}</code>
      </pre>
    </div>
  )
}

export default CodeBlock
