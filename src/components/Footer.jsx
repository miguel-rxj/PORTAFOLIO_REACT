import PixelSnow from './PixelSnow'
import './Footer.css'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/miguel-rxj', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/miguel-21-rxj/', external: true },
  { label: 'Email', href: 'mailto:miguelmcsft@gmail.com' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__background" aria-hidden="true">
        <PixelSnow
          color="#ffffff"
          variant="snowflake"
          density={0.1}
          speed={1}
          wind={0.25}
          flakeSize={1}
          pixelSize={3}
          glow={0.8}
          mouseInteraction={true}
          accumulate
        />
      </div>
      <div className="footer__content">
        <div className="footer__navigation">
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
      </div>
    </footer>
  )
}

export default Footer
