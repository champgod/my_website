import { about, projects, songs, thoughts } from '../content.js'

function ExternalLink({ href, children }) {
  if (!href) return children
  const external = href.startsWith('http')
  return (
    <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
      {children}
    </a>
  )
}

export function AboutMe() {
  return (
    <div className="about">
      <div className="prose">
        {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <dl className="facts">
        {about.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Projects() {
  return (
    <ul className="cards">
      {projects.map((p) => (
        <li key={p.title} className="card">
          <h3><ExternalLink href={p.link}>{p.title}</ExternalLink></h3>
          <p>{p.description}</p>
          <ul className="tags">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  )
}

export function Songs() {
  return (
    <ol className="songs">
      {songs.map((s, i) => (
        <li key={i}>
          <span className="num">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <p className="song-title">
              <ExternalLink href={s.link}>{s.title}</ExternalLink>
              <span className="artist"> — {s.artist}</span>
            </p>
            {s.note && <p className="muted">{s.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Thoughts() {
  return (
    <div className="thoughts">
      {thoughts.map((t) => (
        <article key={t.title + t.date}>
          <time dateTime={t.date}>
            {new Date(t.date + 'T00:00').toLocaleDateString(undefined, {
              year: 'numeric', month: 'long', day: 'numeric',
            })}
          </time>
          <h3>{t.title}</h3>
          <p>{t.body}</p>
        </article>
      ))}
    </div>
  )
}
