import { about, profile } from '../../data/resume.js'

export default function AboutPanel() {
  return (
    <section className="panel">
      <p className="panel__eyebrow">Checkpoint 01</p>
      <h2 className="panel__title">About {profile.name.split(' ')[0]}</h2>
      <p className="panel__lead">{about.headline}</p>
      <p className="panel__body">{about.body}</p>
      <div className="panel__education">
        {about.education.map((edu) => (
          <div key={edu.qualification} className="panel__education-row">
            <span className="panel__education-degree">{edu.qualification}</span>
            <span className="panel__education-institution">{edu.institution}</span>
            <span className="panel__education-score">{edu.score}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
