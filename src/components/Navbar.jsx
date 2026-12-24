import { useEffect, useRef, useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  const closeMenu = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 600px)')
    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [])

  return (
    <header
      className="navbar"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
    >
      <div className="navbar__inner">
        <a href="#inicio" className="navbar__logo">
          <img src="/LogoXV.svg" alt="Miguel Dev" height="32" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="principal"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Cerrar' : 'Menú'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <nav id="principal" className={`navbar__links${open ? ' navbar__links--open' : ''}`} aria-label="Principal">
          <a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
          <a href="#contacto" onClick={closeMenu} className="btn btn--primary btn--sm">Contacto</a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
