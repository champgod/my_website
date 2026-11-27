import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import { profile } from './content.js'
import { AboutMe, Projects, Songs, Thoughts } from './components/Sections.jsx'

const SECTIONS = [
  { id: 'about', label: 'About Me', Component: AboutMe },
  { id: 'projects', label: 'Projects', Component: Projects },
  { id: 'songs', label: 'Songs Worth Listening To', Component: Songs },
  { id: 'thoughts', label: 'Thoughts', Component: Thoughts },
]

// Read the section from the URL hash so links like /#projects work
// and the browser back button moves between sections.
function sectionFromHash() {
  const id = window.location.hash.slice(1)
  return SECTIONS.some((s) => s.id === id) ? id : SECTIONS[0].id
}

export default function App() {
  const [active, setActive] = useState(sectionFromHash)

  useEffect(() => {
    const onHash = () => setActive(sectionFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const current = SECTIONS.find((s) => s.id === active)

  return (
    <div className="page">
      <p className="notice" role="status">🚧 Page under development</p>
      <header className="hero">
        {profile.showPhoto && <img src={heroImg} alt="" className="avatar" />}
        <div>
          <h1>{profile.name}</h1>
          <p className="tagline">{profile.tagline}</p>
          <ul className="links">
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <nav className="tabs" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={s.id === active ? 'tab active' : 'tab'}
            aria-current={s.id === active ? 'page' : undefined}
          >
            {s.label}
          </a>
        ))}
      </nav>

      <main key={current.id} className="section">
        <h2>{current.label}</h2>
        <current.Component />
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  )
}
