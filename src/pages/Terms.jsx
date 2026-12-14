import { useEffect, useRef } from 'react'
import './Terms.css'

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
      'If you have questions about these Terms of Service, please contact us at hello@pelveon.com.',
    ],
  },
]

export default function Terms() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    root.classList.add('terms--js')

    const fillTargets = Array.from(root.querySelectorAll('[data-scrollfill]'))

    const update = () => {
      // Per-text scroll fill: turns each word/letter blue as it enters the reading zone.
      const vh = window.innerHeight
      const start = vh * 0.88
      const end = vh * 0.28

      fillTargets.forEach((el) => {
        const r = el.getBoundingClientRect()
        const range = start - end + r.height * 0.55
        const p = Math.min(Math.max((start - r.top) / range, 0), 1)
        el.style.setProperty('--fill', `${(p * 100).toFixed(2)}%`)
      })
    }

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        update()
        ticking = false
      })
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      root.classList.remove('terms--js')
    }
  }, [])

  return (
    <section className="terms" aria-labelledby="terms-title" ref={rootRef}>
      <div className="terms__scroll-shade" aria-hidden="true" />
      <div className="terms__ambient" aria-hidden="true" />

      <div className="terms__inner">
        <header className="terms__hero">
          <p className="terms__eyebrow">
            <span className="terms__dot" aria-hidden="true" />
            Legal
          </p>

          <h1 className="terms__title" id="terms-title">
            <span className="terms-scrollfill terms-scrollfill--title" data-scrollfill>
              Terms of
            </span>
            <br />
            <span
              className="terms__accent terms-scrollfill terms-scrollfill--accent"
              data-scrollfill
            >
              Service.
            </span>
          </h1>

          <p className="terms__lede terms-scrollfill" data-scrollfill>
            These terms explain how Pelveon works with clients and visitors.
            They cover what you can expect from us, what we expect from you, and
            the rules around our work, intellectual property, and use of this
            website.
          </p>

          <p className="terms__meta">Last updated: December 2026</p>
        </header>

        <div className="terms__sections">
          {SECTIONS.map((section) => (
            <article className="terms-section" key={section.number}>
              <div className="terms-section__head">
                <span className="terms-section__number">{section.number}</span>
                <h2 className="terms-section__title">
                  <span className="terms-scrollfill terms-scrollfill--title" data-scrollfill>
                    {section.title}
                  </span>
                </h2>
              </div>
              <div className="terms-section__body">
                {section.body.map((paragraph) => (
                  <p className="terms-section__text terms-scrollfill" data-scrollfill key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="terms-section__list">
                    {section.list.map((item) => (
                      <li key={item}>
                        <span className="terms-section__list-text terms-scrollfill" data-scrollfill>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="terms__closing">
          <p className="terms__closing-label">Questions?</p>
          <p className="terms__closing-text terms-scrollfill" data-scrollfill>
            We&apos;re happy to clarify anything in these terms.
          </p>
          <a className="terms__email" href="mailto:hello@pelveon.com">
            hello.pelveon@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
