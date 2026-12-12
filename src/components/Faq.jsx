import { useId, useState } from 'react'
import './Faq.css'

const FAQS = [
  {
    id: 'scope',
    question: 'What kind of projects do you take on?',
    answer:
      'We work across brand, product and engineering: marketing sites, web applications, Mobile applications, Graphic design, SaaS platforms, mobile apps and the infrastructure behind them. Most engagements are end-to-end, from early strategy through to launch and support.',
  },
  {
    id: 'timeline',
    question: 'How long does a typical project take?',
    answer:
      'It depend on how complex the website,butbwe deliver quickly. A larger product build runs three to six months depending on scope, integrations and how quickly decisions can be made. We set a clear timeline before any work begins and review progress every week.',
  },
  {
    id: 'pricing',
    question: 'How do you price your work?',
    answer:
      'Projects are priced as a fixed scope with agreed milestones, so there are no surprises. For ongoing design and engineering we offer a monthly retainer. After a short discovery call we send a written proposal covering scope, timeline and cost.',
  },
  {
    id: 'process',
    question: 'What does working together look like?',
    answer:
      'Every project starts with a discovery phase to align on goals and constraints. From there we move into design and engineering in short cycles, sharing work early and often. You get a dedicated point of contact, a shared workspace and regular demos.',
  },
  {
    id: 'ownership',
    question: 'Who owns the code and design files?',
    answer:
      'You do. On final payment, all source code, design files and documentation are handed over to you, along with a walkthrough of how everything is structured. We can also stay on to maintain and evolve the product if you would like us to.',
  },
  {
    id: 'start',
    question: 'How do we get started?',
    answer:
      'Send a short note about what you are building, the timeline you have in mind and the budget range you are working with. We will reply within one business day to schedule a call and see whether we are the right fit.',
  },
]

function FaqItem({ item, isOpen, onToggle }) {
  const uid = useId()
  const questionId = `faq-question-${item.id}-${uid}`
  const answerId = `faq-answer-${item.id}-${uid}`

  return (
    <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
      <h3 className="faq-item__heading">
        <button
          type="button"
          className="faq-item__trigger"
          aria-expanded={isOpen}
          aria-controls={answerId}
          id={questionId}
          onClick={onToggle}
        >
          <span className="faq-item__question">{item.question}</span>
          <span className="faq-item__icon" aria-hidden="true">
            <span className="faq-item__plus" />
          </span>
        </button>
      </h3>

      <div
        className="faq-item__answer"
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!isOpen}
      >
        <div className="faq-item__answer-inner">
          <p className="faq-item__answer-text">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (id) => {
    setOpenItems((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq__inner">
        <header className="faq__head">
          <p className="faq__eyebrow">
            <span>FAQ</span>
          </p>
          <h2 className="faq__title" id="faq-title">
            Frequently asked questions
          </h2>
          <p className="faq__intro">
            Everything you might want to know before we start. If your question
            is not here, get in touch and we will answer it directly.
          </p>
        </header>

        <div className="faq__list">
          {FAQS.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={Boolean(openItems[item.id])}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
