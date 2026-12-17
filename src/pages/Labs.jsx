import { useEffect, useRef } from 'react'
import './Labs.css'

const SECTIONS = [
  {
    number: '01',
    title: 'What we do',
    body: [
      'Pelveon Labs is where we explore the tools, ideas and systems behind the work. We research new approaches, prototype quickly, and turn the useful ones into things clients can actually use.',
      'The lab is not a separate studio. It is the part of Pelveon that asks what comes next, tests it properly, and brings the results back into real projects.',
    ],
  },
  {
    number: '02',
    title: 'What we render',
    body: [
      'The outputs are practical: websites, mobile apps, design systems, data dashboards, motion pieces and the cloud infrastructure that holds them together.',
      'We build them with the tools that fit the problem — Flutter for cross-platform mobile, React for interfaces, and a considered design process that keeps the result coherent from first sketch to launch.',
    ],
    list: [
      'Websites and marketing platforms',
      'Mobile apps for iOS and Android with Flutter',
      'Product interfaces and design systems',
      'Data dashboards and cloud-backed tools',
      'Motion, video and visual identities',
    ],
  },
  {
    number: '03',
    title: 'How we work',
    body: [
      'Every engagement starts with a question, not a preset package. We define the problem, explore the right approach, and agree a clear scope before any build begins.',
      'From there we work in short cycles, share progress early, and hand over work your team can own and evolve.',
    ],
  },
]

const PRODUCTS = [
  {
    tag: 'Web',
    title: 'Sites that move',
    text: 'Marketing sites and editorial platforms with motion built in, and content systems your team can run.',
  },
  {
    tag: 'Mobile',
    title: 'Flutter apps',
    text: 'Cross-platform mobile products for iOS and Android, built around real usage and offline needs.',
  },
  {
    tag: 'Systems',
    title: 'Design systems',
    text: 'Component libraries and visual languages that keep a product consistent as it grows.',
  },
  {
    tag: 'Data',
    title: 'Live dashboards',
    text: 'Cloud-backed interfaces that turn operational data into decisions your team can act on.',
  },
]

export default function Labs() {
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
    <section className="labs" aria-labelledby="labs-title" ref={rootRef}>
      <div className="labs__ambient" aria-hidden="true" />
      <div className="labs__grid" aria-hidden="true" />

      <div className="labs__inner">
        <header className="labs__hero" data-reveal>
          <p className="labs__eyebrow">
            <span className="labs__dot" aria-hidden="true" />
            Pelveon Labs
          </p>

          <h1 className="labs__title" id="labs-title">
            What we do,
            <br />
            <span className="labs__accent">then what we build.</span>
          </h1>

          <p className="labs__lede">
            Pelveon Labs is the research and build space inside Pelveon. We
            explore what is worth making, prove it with small prototypes, and
            turn the good ideas into products, platforms and systems for real
            clients.
          </p>

          <p className="labs__meta">Research · Prototype · Build · Ship</p>
        </header>

        <div className="labs__sections">
          {SECTIONS.map((section, index) => (
            <article
              className="labs-section"
              key={section.number}
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index * 50, 200)}ms` }}
            >
              <div className="labs-section__head">
                <span className="labs-section__number">{section.number}</span>
                <h2 className="labs-section__title">{section.title}</h2>
              </div>
              <div className="labs-section__body">
                {section.body.map((paragraph) => (
                  <p className="labs-section__text" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="labs-section__list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <section className="labs__products" aria-labelledby="labs-products-title" data-reveal>
          <div className="labs__products-head">
            <p className="labs__products-kicker">The output</p>
            <h2 className="labs__products-title" id="labs-products-title">
              Products we render
            </h2>
            <p className="labs__products-intro">
              Same care as the studio, with room to experiment. These are the
              kinds of things the lab produces.
            </p>
          </div>

          <div className="labs__product-grid">
            {PRODUCTS.map((product, index) => (
              <article
                className="labs-product"
                key={product.title}
                style={{ '--card-delay': `${index * 70}ms` }}
              >
                <span className="labs-product__tag">{product.tag}</span>
                <h3 className="labs-product__title">{product.title}</h3>
                <p className="labs-product__text">{product.text}</p>
                <span className="labs-product__mark" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                    <path
                      d="M4 12 12 4M5 4h7v7"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </article>
            ))}
          </div>
        </section>

        <div className="labs__closing" data-reveal>
          <p className="labs__closing-label">Have something in mind?</p>
          <p className="labs__closing-text">
            Tell us what you want to build and we will find the right way to
            make it.
          </p>
          <a className="labs__email" href="mailto:hello.pelveon@gmail.com">
            hello.pelveon@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
