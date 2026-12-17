import { useEffect, useRef } from 'react'
import './Privacy.css'

const SECTIONS = [
  {
    number: '01',
    title: 'Information we collect',
    body: [
      'We collect information you choose to share with us when you contact Pelveon, request a quote, or start a project. This may include your name, email address, company name, project details, and any other information you include in your message.',
      'When you visit our website, we may also collect basic technical information such as browser type, device information, pages visited, and approximate usage data. This helps us understand how the site is used and improve the experience.',
    ],
  },
  {
    number: '02',
    title: 'How we use your information',
    body: [
      'We use the information we collect to:',
    ],
    list: [
      'Respond to enquiries, proposals, and project requests.',
      'Communicate with you about your project or our services.',
      'Plan, deliver, and support the services you request.',
      'Improve our website, services, and client experience.',
      'Maintain security, prevent abuse, and comply with legal obligations.',
    ],
  },
  {
    number: '03',
    title: 'Contact form and email',
    body: [
      'Our contact form is designed to open your email application with a pre-filled message to Pelveon. The information you enter is used to compose that message. If you choose to send it, your message is delivered through your email provider to us.',
      'Please avoid sending sensitive personal, financial, or confidential information through initial contact messages unless it is necessary.',
    ],
  },
  {
    number: '04',
    title: 'How we share information',
    body: [
      'We do not sell your personal information. We may share information only when necessary, such as with trusted service providers who help us operate our business (for example hosting, email, or project tools), or when required by law.',
      'When we work with third-party providers, we aim to work with services that handle data responsibly and only for the purpose of providing their service.',
    ],
  },
  {
    number: '05',
    title: 'Cookies and analytics',
    body: [
      'Our website may use cookies or similar technologies to support basic functionality and understand site usage. Cookies are small files stored on your device that help websites remember preferences and measure performance.',
      'You can control cookies through your browser settings. Disabling some cookies may affect how parts of the website work.',
    ],
  },
  {
    number: '06',
    title: 'Data retention',
    body: [
      'We keep personal information only for as long as it is needed for the purpose it was collected, including responding to enquiries, managing client relationships, meeting legal or accounting requirements, and resolving disputes.',
      'When information is no longer needed, we take reasonable steps to delete or securely store it.',
    ],
  },
  {
    number: '07',
    title: 'Data security',
    body: [
      'We take reasonable technical and organizational measures to protect your information from unauthorized access, loss, misuse, or disclosure. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    number: '08',
    title: 'Your rights and choices',
    body: [
      'Depending on your location, you may have rights regarding your personal information, including the right to request access, correction, deletion, or clarification about how your data is used.',
      'If you would like to make a request about your personal information, contact us using the details below. We may need to verify your identity before responding to certain requests.',
    ],
  },
  {
    number: '09',
    title: 'Third-party links',
    body: [
      'Our website may contain links to third-party websites or services. We are not responsible for the privacy practices, content, or policies of those third parties. We encourage you to review their privacy policies before providing personal information.',
    ],
  },
  {
    number: '10',
    title: 'Changes to this policy',
    body: [
      'We may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements. The updated version will be posted on this page with a revised “Last updated” date.',
    ],
  },
  {
    number: '11',
    title: 'Contact',
    body: [
      'If you have questions about this Privacy Policy or how we handle your information, contact us at hello.pelveon@gmail.com.',
    ],
  },
]

export default function Privacy() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const items = Array.from(root.querySelectorAll('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
    )

    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="privacy" aria-labelledby="privacy-title" ref={rootRef}>
      <div className="privacy__ambient" aria-hidden="true" />

      <div className="privacy__inner">
        <header className="privacy__hero" data-reveal>
          <p className="privacy__eyebrow">
            <span className="privacy__dot" aria-hidden="true" />
            Legal
          </p>

          <h1 className="privacy__title" id="privacy-title">
            Privacy
            <br />
            <span className="privacy__accent">Policy.</span>
          </h1>

          <p className="privacy__lede">
            This policy explains what information Pelveon collects, how we use
            it, and the choices you have. We keep it simple: collect what we
            need, use it responsibly, and be clear about it.
          </p>

          <p className="privacy__meta">Last updated: December 2026</p>
        </header>

        <div className="privacy__sections">
          {SECTIONS.map((section, index) => (
            <article
              className="privacy-section"
              key={section.number}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index * 40, 240)}ms` }}
            >
              <div className="privacy-section__head">
                <span className="privacy-section__number">{section.number}</span>
                <h2 className="privacy-section__title">{section.title}</h2>
              </div>
              <div className="privacy-section__body">
                {section.body.map((paragraph) => (
                  <p className="privacy-section__text" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="privacy-section__list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="privacy__closing" data-reveal>
          <p className="privacy__closing-label">Questions?</p>
          <p className="privacy__closing-text">
            If you have a privacy question or request, we&apos;re here to help.
          </p>
          <a className="privacy__email" href="mailto:hello.pelveon@gmail.com">
            hello.pelveon@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
