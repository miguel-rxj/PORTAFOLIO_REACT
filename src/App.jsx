import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import GitHubActivity from './components/GitHubActivity'


function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubActivity/>
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
