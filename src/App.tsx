import { useRef } from 'react'
import { FiArrowUpRight, FiLinkedin, FiPrinter, FiX } from 'react-icons/fi'
import { expertise, profile, projects, resume, technologies } from './portfolio'

function ResumeButton() {
  const dialog = useRef<HTMLDialogElement>(null)
  const label = <>View résumé <FiArrowUpRight aria-hidden /></>
  if (profile.resumeUrl) {
    return <a href={profile.resumeUrl} target="_blank" rel="noopener" className="button primary">{label}</a>
  }

  return (
    <>
      <button className="button primary" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>{label}</button>
      <dialog ref={dialog} aria-labelledby="resume-heading">
        <button className="close" aria-label="Close résumé" onClick={() => dialog.current?.close()}>
          <FiX aria-hidden />
        </button>
        <h2 id="resume-heading">{profile.name}</h2>
        <p>{profile.title} at {profile.employer}</p>
        <h3>Experience</h3>
        <p>{resume.tenure}</p>
        <ul>{resume.highlights.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Technologies</h3>
        <p>{technologies.map(item => item.name).join(' · ')}</p>
        <h3>Education</h3>
        {resume.education.map(degree => <p key={degree}>{degree}</p>)}
        <button className="button primary" onClick={() => window.print()}>
          <FiPrinter aria-hidden /> Print or save PDF
        </button>
      </dialog>
    </>
  )
}

function Introduction() {
  return (
    <header className="hero">
      <div className="brackets" aria-hidden="true"><span>&lt;</span><span>/&gt;</span></div>
      <h1><span className="hello">Hi, I’m </span><span className="name">{profile.name}.</span></h1>
      <p className="role">{profile.title} <span>at {profile.employer}</span></p>
      <p className="intro">{profile.intro}</p>
      <div className="actions">
        <ResumeButton />
        <a className="button" href={profile.contactUrl}><FiLinkedin aria-hidden /> Get in touch</a>
      </div>
    </header>
  )
}

function SelectedWork() {
  return (
    <section className="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected Work</h2>
      <p className="eyebrow">GENERAL MOTORS · ONSTAR ECOMMERCE</p>
      <ol className="projects">
        {projects.map(({ title, image, highlights }, i) => (
          <li key={title}>
            <img src={import.meta.env.BASE_URL + 'work/' + image} width="561" height="701" alt="" />
            <div className="caption">
              <span className="number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <ul className="project-highlights">
                  {highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                    ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Skills() {
  return (
    <section aria-labelledby="skills-title">
      <h2 id="skills-title">Skills &amp; expertise</h2>
      <div className="skills">
        <ul className="tools">
          {technologies.map(({ name, icon: Icon }) => (
            <li key={name}>
              {Icon ? <Icon aria-hidden /> : <span className="zuora" aria-hidden>Z</span>}
              {name}
            </li>
          ))}
        </ul>
        <dl>
          {expertise.map(({ title, detail }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Introduction />
      <main>
        <SelectedWork />
        <Skills />
      </main>
    </>
  )
}
