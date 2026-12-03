import reactIcon from '../assets/tech/react.svg'
import nodeIcon from '../assets/tech/nodedotjs.svg'
import githubIcon from '../assets/tech/github.svg'
import n8nIcon from '../assets/tech/n8n.svg'
import wordpressIcon from '../assets/tech/wordpress.svg'
import elementorIcon from '../assets/tech/elementor.svg'
import hostingerIcon from '../assets/tech/hostinger.svg'

const PHOTO_SRC = '/Remi.webp'

const technologies = [
  { name: 'React', icon: reactIcon },
  { name: 'Node.js', icon: nodeIcon },
  { name: 'GitHub', icon: githubIcon },
  { name: 'n8n', icon: n8nIcon },
  { name: 'WordPress', icon: wordpressIcon },
  { name: 'Elementor', icon: elementorIcon },
  { name: 'Hostinger', icon: hostingerIcon },
]

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__background" aria-hidden="true">
        <SideRays
          rayColor1="#ffffff"
          rayColor2="#96c8ff"
          origin="top-right"
          speed={2.5}
          intensity={2}
          spread={2}
          density={5}
          followMouse={true}
        />
      </div>
      <div className="hero__inner">
        <div className="hero__grid">
          <div className="hero__left">
            <h1 id="hero-title" className="hero__title">
              Hola, soy Miguel.
              <span className="hero__role">Desarrollador Frontend.</span>
            </h1>
          </div>

          <div className="hero__media">
            <img className="hero__photo" src={PHOTO_SRC} alt="Foto de Miguel Reynaga" width="340" height="425" fetchPriority="high" />
          </div>

          <div className="hero__right">
            <p className="hero__subtitle">
              Construyo interfaces web rápidas, limpias y bien pensadas
              con React y tecnologías modernas.
            </p>
            <div className="hero__actions">
              <a href="#proyectos" className="btn btn--primary">Ver proyectos <span aria-hidden="true">↗</span></a>
              <a href="#contacto" className="btn btn--ghost">Contáctame</a>
            </div>
          </div>
        </div>

        <div className="hero__stack">
          <p className="hero__stack-label mono">Tecnologías que uso</p>
          <ul className="hero__stack-list">
            {technologies.map((tech) => (
              <li key={tech.name} className="tech">
                <img src={tech.icon} alt="" aria-hidden="true" width="24" height="24" />
                <span translate="no">{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero
import SideRays from './SideRays'
