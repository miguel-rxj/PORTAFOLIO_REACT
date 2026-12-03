import LaserFlow from './LaserFlow'
import './Footer.css'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Skills', href: '#skills' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/miguel-rxj', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/miguel-21-rxj/', external: true },
  { label: 'Email', href: 'mailto:miguelmcsft@gmail.com' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__background" aria-hidden="true">
        <LaserFlow
          beamPosition={0.7}
          surfaceLevel={0.85}
          color="#ffffff"
          intensity={1.8}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          seed={1}
          dpr={1}
        />
      </div>
      <div className="footer__navigation">
        <nav aria-labelledby="footer-quick-title">
          <h2 id="footer-quick-title" className="footer__heading mono">Accesos rápidos</h2>
          <ul className="footer__links">
            {quickLinks.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-social-title">
          <h2 id="footer-social-title" className="footer__heading mono">Conectemos</h2>
          <ul className="footer__links">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  {link.label}
                  {link.external ? <><span aria-hidden="true"> ↗</span><span className="visually-hidden"> (se abre en otra pestaña)</span></> : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="footer__meta">
        <p>© {new Date().getFullYear()} Miguel Dev. Todos los derechos reservados.</p>
        <p className="mono">Hecho con React + Vite</p>
      </div>
    </footer>
  )
}

export default Footer
