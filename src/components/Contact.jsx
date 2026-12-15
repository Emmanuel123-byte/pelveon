import { useEffect, useState } from 'react'
import './Contact.css'

const EMAIL = 'hello@pelveon.com'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Our work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'My plan', href: '/my-plan' },
  { label: 'Terms of service', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Contact', href: '/contact' },
]

export default function Contact() {
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const value = max > 0 ? (window.scrollY / max) * 100 : 0
      setProgress(Math.min(100, Math.max(0, value)))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const lines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      '',
      'Message:',
      form.message,
    ]

    const subject = encodeURIComponent(`New enquiry — ${form.name}`)
    const body = encodeURIComponent(lines.join('\n'))

    setStatus('Opening your email app…')
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <div className="contact-page">
      <div className="contact-page__grid" aria-hidden="true" />

      <header className="cp-header">
        <div className="cp-header__inner">
          <a className="cp-brand" href="/" aria-label="Pelveon home">
            pelveon<span className="cp-brand__dot">.</span>
          </a>

          <button
            type="button"
            className="cp-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="cp-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        <div className="cp-progress" aria-hidden="true">
          <span className="cp-progress__bar" style={{ width: `${progress}%` }} />
        </div>

        {menuOpen && (
          <nav className="cp-nav" id="cp-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href + link.label} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="cp-main">
        <div className="cp-hero">
          <p className="cp-eyebrow">
            <span className="cp-eyebrow__square" aria-hidden="true" />
            Contact
          </p>

          <h1 className="cp-title">
            Let&apos;s talk<span className="cp-title__dot">.</span>
          </h1>

          <p className="cp-intro">
            Product questions, bug reports, partnerships, early access &mdash;
            we&apos;re here for it. Send a message and we&apos;ll get back to
            you in under 24h.
          </p>
        </div>

        <section className="cp-card" aria-labelledby="cp-card-title">
          <div className="cp-card__head">
            <h2 className="cp-card__title" id="cp-card-title">Get in touch</h2>
            <p className="cp-card__sub">
              Tell us what you need. We&apos;ll take it from there.
            </p>
          </div>

          <form className="cp-form" onSubmit={handleSubmit}>
            <div className="cp-field">
              <label className="cp-label" htmlFor="cp-name">
                Name <span className="cp-required">*</span>
              </label>
              <input
                className="cp-input"
                id="cp-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cp-field">
              <label className="cp-label" htmlFor="cp-email">
                Email <span className="cp-required">*</span>
              </label>
              <input
                className="cp-input"
                id="cp-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="cp-field">
              <label className="cp-label" htmlFor="cp-message">
                Message <span className="cp-required">*</span>
              </label>
              <textarea
                className="cp-input cp-input--textarea"
                id="cp-message"
                name="message"
                placeholder="What's on your mind?"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
              />
            </div>

            <div className="cp-actions">
              <button className="cp-submit" type="submit">
                Send message
              </button>
              <p className="cp-status" role="status" aria-live="polite">
                {status || 'Replies in under 24h.'}
              </p>
            </div>
          </form>
        </section>
      </main>

      <a className="cp-aqi" href="mailto:hello@pelveon.com" aria-label="Contact Aqi AI">
        <span className="cp-aqi__dot" aria-hidden="true" />
        <span className="cp-aqi__text">Aqi AI</span>
      </a>
    </div>
  )
}
