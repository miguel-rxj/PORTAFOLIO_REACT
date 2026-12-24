import PixelCard from './PixelCard'
import './Contact.css'

const enlaces = [
  { etiqueta: 'Email', valor: 'miguelmcsft@gmail.com', href: 'mailto:miguelmcsft@gmail.com' },
  { etiqueta: 'LinkedIn', valor: '/in/miguel-21-rxj/', href: 'https://www.linkedin.com/in/miguel-21-rxj/', external: true },
  { etiqueta: 'GitHub', valor: 'miguel-rxj', href: 'https://github.com/miguel-rxj', external: true },
]

const PIXEL_COLORS = ['#f8fafc', '#f1f5f9', '#cbd5e1']

function Contact() {
  return (
    <section id="contacto" className="section contact">
      <div className="section__header">
        <span className="badge">Contacto</span>
        <h2 className="section__title">Trabajemos juntos.</h2>
        <p className="section__subtitle">
          Si tienes un proyecto en mente o una oferta, escríbeme.
        </p>
      </div>

      <div className="contact__grid">
        {enlaces.map((enlace, index) => (
          <a
            key={enlace.etiqueta}
            href={enlace.href}
            target={enlace.external ? '_blank' : undefined}
            rel={enlace.external ? 'noopener noreferrer' : undefined}
            className="contact__card"
          >
            <PixelCard
              className="contact__pixel-card"
              colors={PIXEL_COLORS}
              glowColor="#cbd5e1"
              shape="square"
              origin="center"
              gap={5}
              pixelSize={2}
              speed={35}
              revealDuration={600}
              spotlight={0.5}
              glow={0.5}
              opacity={0.35}
              fade={0.7}
              trigger="hover"
              radius={12}
              clickPulse
              intro
              introDelay={index * 120}
              theme="dark"
              noFocus
            >
              <div className="contact__card-content">
                <span className="contact__card-label">{enlace.etiqueta}</span>
                <span className="contact__card-value" translate="no">{enlace.valor}</span>
              </div>
            </PixelCard>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Contact
