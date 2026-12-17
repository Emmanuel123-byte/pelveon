import { useEffect, useRef } from 'react'
import './Privacy.css'

const SECTIONS = [
  {
    number: '01',
    title: 'Acceptance of terms',
    body: [
      'By accessing or using the Pelveon website, requesting a proposal, or engaging our services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you should not use our website or services.',
      'These terms apply to all visitors, prospective clients, and clients of Pelveon. We may update these terms from time to time, and the version published on this page is the version that applies at the time of use.',
    ],
  },
  {
    number: '02',
    title: 'Services',
    body: [
      'Pelveon provides design, engineering, and related digital services, including but not limited to websites, web applications, product design, and technical consulting. The specific scope, deliverables, timeline, and fees for any project are defined in a written proposal or agreement.',
      'Any work outside the agreed scope may require a separate proposal, additional fees, and an adjusted timeline.',
    ],
  },
  {
    number: '03',
    title: 'Client responsibilities',
    body: [
      'You agree to provide accurate information, timely feedback, and any materials or access required for us to perform the work. Delays in providing feedback, content, or approvals may affect project timelines and delivery dates.',
      'You confirm that any materials you provide to us (including text, images, fonts, data, and brand assets) do not infringe the rights of any third party and that you have the necessary permissions to use them.',
    ],
  },
  {
    number: '04',
    title: 'Fees and payment',
    body: [
      'Pricing is agreed in writing before work begins. Unless otherwise stated in a proposal, invoices are payable according to the milestones or schedule set out in the agreement.',
      'Late payments may result in paused work or delayed delivery. Deposits and fees paid for work already performed are non-refundable unless otherwise agreed in writing.',
    ],
  },
  {
    number: '05',
    title: 'Intellectual property',
    body: [
      'Upon full payment, you receive ownership or a license to the final deliverables as defined in your project agreement. Unless otherwise agreed, Pelveon retains ownership of its pre-existing tools, frameworks, libraries, know-how, and internal processes used to create the work.',
      'Pelveon reserves the right to showcase completed work in its portfolio, case studies, and marketing materials, unless a confidentiality agreement states otherwise.',
      'You may not copy, resell, redistribute, or claim authorship of Pelveon’s proprietary materials, templates, or systems without prior written permission.',
    ],
  },
  {
    number: '06',
    title: 'Restrictions and acceptable use',
    body: [
      'You agree not to use our website or services for any unlawful, harmful, or abusive purpose. This includes, without limitation:',
    ],
    list: [
      'Attempting to gain unauthorized access to our systems, accounts, or data.',
      'Using delivered work for illegal, misleading, defamatory, or infringing activities.',
      'Copying, scraping, or reproducing website content without permission.',
      'Misrepresenting your identity or affiliation when engaging with us.',
      'Interfering with the security, performance, or availability of our website or services.',
    ],
  },
  {
    number: '07',
    title: 'Confidentiality',
    body: [
      'Both parties agree to keep confidential any non-public information shared during the course of a project, including business plans, technical details, credentials, and pricing. Confidential information will not be disclosed to third parties except where required to perform the work or by law.',
    ],
  },
  {
    number: '08',
    title: 'Warranties and limitation of liability',
    body: [
      'We take pride in our work and aim to deliver high-quality outcomes. However, our website and services are provided on an “as is” and “as available” basis to the extent permitted by law. We do not guarantee uninterrupted availability, error-free operation, or specific business results.',
      'To the maximum extent permitted by law, Pelveon shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, revenue, data, or business opportunities arising from your use of our website or services.',
      'Our total liability for any claim related to a project shall not exceed the amount you paid to Pelveon for the specific service giving rise to the claim.',
    ],
  },
  {
    number: '09',
    title: 'Third-party services',
    body: [
      'Projects may involve third-party platforms, tools, hosting providers, or APIs. Pelveon is not responsible for the availability, performance, pricing, or policies of third-party services. Your use of third-party services is subject to their own terms and conditions.',
    ],
  },
  {
    number: '10',
    title: 'Termination',
    body: [
      'Either party may terminate a project engagement as described in the applicable project agreement. If a project is terminated, you are responsible for payment for all work completed up to the termination date.',
      'We reserve the right to refuse or discontinue service where these terms are violated or where continued engagement would be unlawful or unsafe.',
    ],
  },
  {
    number: '11',
    title: 'Governing law',
    body: [
      'These terms are governed by applicable laws in the jurisdiction relevant to the engagement, unless otherwise agreed in writing. Any disputes should first be raised in good faith so we can work toward a fair resolution.',
    ],
  },
  {
    number: '12',
    title: 'Contact',
    body: [
      'If you have questions about these Terms of Service, please contact us at hello.pelveon@gmail.com.',
    ],
  },
]
export default function Terms() {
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
            Terms of
            <br />
            <span className="privacy__accent">Service.</span>
          </h1>

          <p className="privacy__lede">
            These terms explain how Pelveon works with clients and visitors.
            They cover what you can expect from us, what we expect from you, and
            the rules around our work, intellectual property, and use of this
            website.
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
            If you have a question about these terms, we&apos;re here to help.
          </p>
          <a className="privacy__email" href="mailto:hello.pelveon@gmail.com">
            hello.pelveon@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
