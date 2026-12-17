import './Pricing.css'

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const STEPS = [
  {
    number: '01',
    title: 'Tell us what you want',
    text: 'Start with the goal, not the budget. Tell us what you want to build, who it is for, and what success looks like. A short conversation is enough to begin.',
  },
  {
    number: '02',
    title: 'We define the build',
    text: 'We turn that into a clear scope: pages, features, integrations and the work required to ship them. Nothing vague, nothing hidden.',
  },
  {
    number: '03',
    title: 'You approve the price',
    text: 'You receive a written proposal with a fixed price, timeline and milestones. You know the full cost before any work starts.',
  },
]

const FACTORS = [
  {
    number: '01',
    title: 'Scope',
    text: 'How much you want to build — from a single landing page to a full product platform.',
  },
  {
    number: '02',
    title: 'Complexity',
    text: 'Custom interactions, dashboards, integrations and the engineering behind them.',
  },
  {
    number: '03',
    title: 'Timeline',
    text: 'A standard schedule keeps costs predictable. Compressed timelines carry a premium.',
  },
  {
    number: '04',
    title: 'Support',
    text: 'Whether you need a clean handover or an ongoing partner after launch.',
  },
]

const MODELS = [
  {
    name: 'Fixed project',
    label: 'Best for launches',
    text: 'A defined scope, a fixed price and agreed milestones. Ideal when you know what you want to build and need it delivered end to end.',
    note: 'Custom quote',
  },
  {
    name: 'Monthly retainer',
    label: 'Best for ongoing work',
    text: 'A dedicated design and engineering capacity each month. Ideal for products that need to keep improving after launch.',
    note: 'Monthly rate',
  },
  {
    name: 'Discovery sprint',
    label: 'Best for early ideas',
    text: 'A short, focused engagement to define the product, map the build and produce a plan you can act on with confidence.',
    note: 'Fixed fee',
  },
]

export default function Pricing() {
  return (
    <section className="pricing" aria-labelledby="pricing-title">
      <div className="pricing__inner">
        <header className="pricing__hero">
          <p className="pricing__eyebrow">
            <span className="pricing__dot" aria-hidden="true" />
            Pricing
          </p>

          <h1 className="pricing__title" id="pricing-title">
            You decide what to build.
            <br />
            <span className="pricing__accent">We price it clearly.</span>
          </h1>

          <p className="pricing__lede">
            There is no single price for good work. What you pay depends on what
            you want and what you want to build. We scope it properly, put it in
            writing, and agree the number before we start.
          </p>

          <div className="pricing__actions">
            <a className="pricing__cta" href="mailto:hello.pelveon@gmail.com">
              Request a quote
              <Arrow />
            </a>
            <a className="pricing__ghost" href="/#contact">
              Talk to us
            </a>
          </div>

          <p className="pricing__meta">
            Fixed proposals
            <span aria-hidden="true">·</span>
            Milestone billing
            <span aria-hidden="true">·</span>
            No surprise costs
          </p>
        </header>

        <section className="pricing__block" aria-labelledby="pricing-how">
          <div className="pricing__block-head">
            <span className="pricing__index">01</span>
            <h2 className="pricing__block-title" id="pricing-how">
              How pricing works
            </h2>
          </div>

          <div className="pricing__steps">
            {STEPS.map((step) => (
              <article className="pricing-step" key={step.number}>
                <span className="pricing-step__number">{step.number}</span>
                <h3 className="pricing-step__title">{step.title}</h3>
                <p className="pricing-step__text">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing__block" aria-labelledby="pricing-factors">
          <div className="pricing__block-head">
            <span className="pricing__index">02</span>
            <h2 className="pricing__block-title" id="pricing-factors">
              What shapes your price
            </h2>
          </div>

          <div className="pricing__factors">
            {FACTORS.map((factor) => (
              <article className="pricing-factor" key={factor.number}>
                <span className="pricing-factor__number">{factor.number}</span>
                <div>
                  <h3 className="pricing-factor__title">{factor.title}</h3>
                  <p className="pricing-factor__text">{factor.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing__block" aria-labelledby="pricing-models">
          <div className="pricing__block-head">
            <span className="pricing__index">03</span>
            <h2 className="pricing__block-title" id="pricing-models">
              Ways to work together
            </h2>
          </div>

          <div className="pricing__models">
            {MODELS.map((model) => (
              <article className="pricing-model" key={model.name}>
                <p className="pricing-model__label">{model.label}</p>
                <h3 className="pricing-model__name">{model.name}</h3>
                <p className="pricing-model__text">{model.text}</p>
                <p className="pricing-model__note">{model.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing__closing" aria-labelledby="pricing-closing">
          <p className="pricing__eyebrow">
            <span className="pricing__dot" aria-hidden="true" />
            Next step
          </p>
          <h2 className="pricing__closing-title" id="pricing-closing">
            Not sure what you need yet?
          </h2>
          <p className="pricing__closing-text">
            That is normal. Tell us what you want to build and we will help you
            work out the right scope, the right approach and the right price.
          </p>
          <a className="pricing__email" href="mailto:hello.pelveon@gmail.com">
            hello.pelveon@gmail.com
          </a>
        </section>
      </div>
    </section>
  )
}
