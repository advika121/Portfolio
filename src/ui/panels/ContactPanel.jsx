import { profile } from '../../data/resume.js'

export default function ContactPanel() {
  return (
    <section className="panel panel--contact">
      <p className="panel__eyebrow">Journey&rsquo;s End</p>
      <h2 className="panel__title">Let&rsquo;s Connect</h2>
      <p className="panel__lead">{profile.role}</p>
      <div className="contact-buttons">
        <a className="contact-button" href={`mailto:${profile.email}`}>
          <span className="contact-button__icon" aria-hidden="true">
            ✉
          </span>
          <span>{profile.email}</span>
        </a>
        <a className="contact-button" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
          <span className="contact-button__icon" aria-hidden="true">
            ☎
          </span>
          <span>{profile.phone}</span>
        </a>
        <a className="contact-button" href={profile.linkedin} target="_blank" rel="noreferrer">
          <span className="contact-button__icon" aria-hidden="true">
            in
          </span>
          <span>LinkedIn</span>
        </a>
      </div>
    </section>
  )
}
