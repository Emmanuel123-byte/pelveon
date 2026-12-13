import { useState } from 'react'
import './Contact.css'

const EMAIL = 'hello@pelveon.com'

const initialForm = {
  name: '',
  email: '',
  company: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company ? `Company: ${form.company}` : null,
      '',
      'Project details:',
      form.message,
    ].filter(Boolean)

    const subject = encodeURIComponent(`New project enquiry — ${form.name}`)
    const body = encodeURIComponent(lines.join('\n'))

    setStatus('Opening your email app…')
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__ambient" aria-hidden="true" />

      <div className="contact__inner">
        <div className="contact__intro">
          <p className="contact__eyebrow">
            <span className="contact__dot" aria-hidden="true" />
            Contact
          </p>

          <h2 className="contact__title" id="contact-title">
            Have a project in mind?
            <br />
            <span className="contact__accent">Let&apos;s talk.</span>
          </h2>

          <p className="contact__lede">
            Tell us what you are building, where you are in the process, and
            what success looks like. We will come back within one business day
            with clear next steps.
          </p>

          <ul className="contact__details">
            <li className="contact__detail">
              <span className="contact__detail-label">Email</span>
              <a className="contact__email" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li className="contact__detail">
              <span className="contact__detail-label">Studio</span>
              <span className="contact__detail-value">
                Lagos, Nigeria — working worldwide
              </span>
            </li>
            <li className="contact__detail">
              <span className="contact__detail-label">Availability</span>
              <span className="contact__detail-value">
                <span className="contact__status-dot" aria-hidden="true" />
                Now booking new projects
              </span>
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-name">
              Name
            </label>
            <input
              className="contact__input"
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-email">
              Email
            </label>
            <input
              className="contact__input"
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-company">
              Company <span className="contact__optional">(optional)</span>
            </label>
            <input
              className="contact__input"
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company or project"
              value={form.company}
              onChange={handleChange}
            />
          </div>

          <div className="contact__field">
            <label className="contact__label" htmlFor="contact-message">
              Project details
            </label>
            <textarea
              className="contact__input contact__textarea"
              id="contact-message"
              name="message"
              rows="5"
              placeholder="What are you building, and what do you need from us?"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button className="contact__submit" type="submit">
            Send message
            <svg
              viewBox="0 0 16 16"
              width="15"
              height="15"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <p className="contact__note" role="status">
            {status || 'Replies within one business day.'}
          </p>
        </form>
      </div>
    </section>
  )
}
