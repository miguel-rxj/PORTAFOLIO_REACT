import PixelCard from './PixelCard'
import './Contact.css'

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7.5 8.5 6 8.5-6" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="5.3" cy="5.4" r="2.1" />
      <path d="M3.4 9h3.8v11H3.4zM9.2 9h3.6v1.5h.05c.5-.95 1.72-1.95 3.54-1.95 3.8 0 4.5 2.45 4.5 5.65V20h-3.8v-5.1c0-1.22-.02-2.8-1.72-2.8-1.72 0-1.98 1.33-1.98 2.7V20H9.2V9Z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

const enlaces = [
  {
    valor: 'miguelmcsft@gmail.com',
    descripcion: 'Para propuestas, proyectos freelance o consultas directas.',
    cta: 'Enviar Email',
    ariaLabel: 'Enviar Email a miguelmcsft@gmail.com',
    href: 'mailto:miguelmcsft@gmail.com',
    icon: EmailIcon,
  },
  {
    valor: '/in/miguel-21-rxj/',
    descripcion: 'Experiencia, networking y oportunidades laborales.',
    cta: 'Conectar en LinkedIn',
    ariaLabel: 'Conectar en LinkedIn /in/miguel-21-rxj/',
    href: 'https://www.linkedin.com/in/miguel-21-rxj/',
    external: true,
    icon: LinkedInIcon,
  },
  {
    valor: 'miguel-rxj',
    descripcion: 'Repositorios, código abierto y proyectos recientes.',
    cta: 'Ver GitHub',
    ariaLabel: 'Ver GitHub miguel-rxj',
    href: 'https://github.com/miguel-rxj',
    external: true,
    icon: GitHubIcon,
  },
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
        {enlaces.map((enlace, index) => {
          const Icon = enlace.icon
          return (
            <a
              key={enlace.href}
              href={enlace.href}
              target={enlace.external ? '_blank' : undefined}
              rel={enlace.external ? 'noopener noreferrer' : undefined}
              className="contact__card"
              aria-label={enlace.ariaLabel}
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
                  <div className="contact__card-body">
                    <span className="contact__card-icon">
                      <Icon />
                    </span>
                    <span className="contact__card-value" translate="no">{enlace.valor}</span>
                    <p className="contact__card-desc">{enlace.descripcion}</p>
                  </div>
                  <span className="contact__card-cta">
                    {enlace.cta}
                    <ArrowUpRightIcon />
                  </span>
                </div>
              </PixelCard>
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default Contact
