import { useEffect, useRef, useState } from 'react'
import reactIcon from '../assets/icons/react.svg'
import wordpressIcon from '../assets/icons/wordpress.svg'
import cssIcon from '../assets/icons/css.svg'
import elementorIcon from '../assets/icons/elementor.svg'
import supabaseIcon from '../assets/icons/supabase.svg'
import gitIcon from '../assets/icons/git.svg'
import githubIcon from '../assets/icons/github.svg'
import figmaIcon from '../assets/icons/figma.svg'

const frontendItems = [
  { name: 'React', icon: reactIcon },
  { name: 'WordPress', icon: wordpressIcon },
  { name: 'CSS', icon: cssIcon },
  { name: 'Elementor', icon: elementorIcon },
  { name: 'Supabase', icon: supabaseIcon },
]

const categorias = [
  {
    titulo: 'Herramientas',
    items: [
      { name: 'Git', icon: gitIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'VS Code' },
      { name: 'Figma', icon: figmaIcon },
      { name: 'DevTools' },
    ],
  },
  {
    titulo: 'En aprendizaje',
    items: [
      { name: 'TypeScript' },
      { name: 'Next.js' },
      { name: 'Node.js' },
      { name: 'Firebase' },
    ],
  },
]

function Skills() {
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`skills skills--animate${revealed ? ' skills--revealed' : ''}`}
    >
      <div className="section">
        <div className="section__header">
          <span className="badge">Skills</span>
          <h2 className="section__title">Tecnologías con las que trabajo.</h2>
        </div>

        <div className="skills__frontend">
          <h3 className="card__title mono skills__frontend-title">Frontend</h3>
          <div className="skills__diagram">
            <svg
              className="skills__orbits"
              viewBox="0 0 1232 340"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="skills-arc-react" gradientUnits="userSpaceOnUse" x1="59.07" y1="160.97" x2="69.65" y2="278.43">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.3" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
                  <stop offset="0.7" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="skills-arc-wordpress" gradientUnits="userSpaceOnUse" x1="261.13" y1="42.72" x2="239.16" y2="158.85">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.3" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
                  <stop offset="0.7" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="skills-arc-css" gradientUnits="userSpaceOnUse" x1="381.74" y1="212.03" x2="432.39" y2="321.43">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.3" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
                  <stop offset="0.7" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="skills-arc-elementor" gradientUnits="userSpaceOnUse" x1="812.98" y1="36.43" x2="853.03" y2="148.56">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.3" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
                  <stop offset="0.7" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="skills-arc-supabase" gradientUnits="userSpaceOnUse" x1="1165.9" y1="81.33" x2="1172.25" y2="198.99">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.3" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
                  <stop offset="0.7" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g className="skills__orbit-rings">
                <circle cx="616" cy="170" r="82" vectorEffect="non-scaling-stroke" />
                <circle cx="616" cy="170" r="140" vectorEffect="non-scaling-stroke" />
                <circle cx="616" cy="170" r="238" vectorEffect="non-scaling-stroke" />
                <circle cx="616" cy="170" r="377" vectorEffect="non-scaling-stroke" />
                <circle cx="616" cy="170" r="557" vectorEffect="non-scaling-stroke" />
              </g>

              <g className="skills__orbit-highlights">
                <path d="M59.07 160.97 A557 557 0 0 0 69.65 278.43" stroke="url(#skills-arc-react)" vectorEffect="non-scaling-stroke" />
                <path d="M261.13 42.72 A377 377 0 0 0 239.16 158.85" stroke="url(#skills-arc-wordpress)" vectorEffect="non-scaling-stroke" />
                <path d="M381.74 212.03 A238 238 0 0 0 432.39 321.43" stroke="url(#skills-arc-css)" vectorEffect="non-scaling-stroke" />
                <path d="M812.98 36.43 A238 238 0 0 1 853.03 148.56" stroke="url(#skills-arc-elementor)" vectorEffect="non-scaling-stroke" />
                <path d="M1165.9 81.33 A557 557 0 0 1 1172.25 198.99" stroke="url(#skills-arc-supabase)" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>

            <div className="skills__code" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <path d="m16 18 6-6-6-6" />
                <path d="m8 6-6 6 6 6" />
                <path d="m14.5 4-5 16" />
              </svg>
            </div>

            <ul className="skills__orbit-list">
              {frontendItems.map((item, index) => (
                <li
                  key={item.name}
                  className="skills__node"
                  style={{ '--i': index }}
                  translate="no"
                >
                  <span className="skills__node-inner">
                    <img className="skills__icon" src={item.icon} alt="" width="16" height="16" />
                    <span>{item.name}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="skills__grid">
          {categorias.map((categoria) => (
            <article key={categoria.titulo} className="card">
              <h3 className="card__title mono">{categoria.titulo}</h3>
              <ul className="pill-list">
                {categoria.items.map((item) => (
                  <li key={item.name} className="pill skills__pill" translate="no">
                    {item.icon ? (
                      <img className="skills__icon" src={item.icon} alt="" width="16" height="16" />
                    ) : null}
                    {item.name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
