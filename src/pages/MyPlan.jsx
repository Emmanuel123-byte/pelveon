import { useMemo, useState } from 'react'
import './MyPlan.css'

const PROJECT_TYPES = [
  { id: 'website', label: 'Website', hint: 'Marketing site, landing page, or company site.' },
  { id: 'product', label: 'Web app / product', hint: 'A platform, dashboard, or custom product.' },
  { id: 'redesign', label: 'Redesign / improvement', hint: 'Improve something that already exists.' },
  { id: 'ongoing', label: 'Ongoing support', hint: 'Continuous design and engineering help.' },
]

const STAGES = [
  { id: 'idea', label: 'Just an idea', hint: 'The goal is clear, but the scope is not.' },
  { id: 'defined', label: 'Defined scope', hint: 'You know what needs to be built.' },
  { id: 'existing', label: 'Existing product', hint: 'Something is already live or in progress.' },
]

const TIMELINES = [
  { id: 'flexible', label: 'Flexible' },
  { id: 'standard', label: '1–3 months' },
  { id: 'asap', label: 'ASAP' },
]

const PLANS = {
  discovery: {
    name: 'Discovery sprint',
    summary:
      'A short, focused engagement to define the product, shape the scope, and map the right build before committing to delivery.',
    includes: [
      'Goals, scope, and feature priorities',
      'User flow and technical direction',
      'Timeline and delivery plan',
      'A clear proposal for the build',
    ],
  },
  fixed: {
    name: 'Fixed project',
    summary:
      'A defined scope with a fixed price, milestones, and an end-to-end delivery plan.',
    includes: [
      'Written scope and deliverables',
      'Fixed price and milestone schedule',
      'Design and development',
      'Launch support and handover',
    ],
  },
  retainer: {
    name: 'Monthly retainer',
    summary:
      'Ongoing design and engineering capacity for products that need to keep moving after launch.',
    includes: [
      'Dedicated monthly capacity',
      'Priority requests and iterations',
      'Improvements, fixes, and new features',
      'Flexible roadmap support',
    ],
  },
}

function getRecommendation({ projectType, stage, timeline }) {
  let planKey = 'fixed'

  if (projectType === 'ongoing') {
    planKey = 'retainer'
  } else if (stage === 'idea') {
    planKey = 'discovery'
  } else if (stage === 'existing' && projectType === 'redesign') {
    planKey = 'retainer'
  } else {
    planKey = 'fixed'
  }

  const plan = PLANS[planKey]
  const projectLabel = PROJECT_TYPES.find((p) => p.id === projectType)?.label ?? 'Project'
  const stageLabel = STAGES.find((s) => s.id === stage)?.label ?? ''
  const timelineLabel = TIMELINES.find((t) => t.id === timeline)?.label ?? ''

  let note = 'We’ll confirm the final scope and price after a short review.'
  if (planKey === 'discovery') {
    note =
      'The idea is there, but the scope needs definition first. Discovery gives you a plan you can price and build with confidence.'
  } else if (planKey === 'retainer') {
    note =
      'This kind of work benefits from steady momentum. A retainer keeps progress moving without re-scoping every request.'
  } else if (timeline === 'asap') {
    note =
      'The scope looks clear and the timeline is tight. We’ll shape it into a focused build plan with fixed milestones.'
  }

  return { ...plan, projectLabel, stageLabel, timelineLabel, note }
}

function OptionGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="plan-field">
      <legend className="plan-field__legend">{legend}</legend>
      <div className="plan-field__options">
        {options.map((option) => {
          const selected = value === option.id
          return (
            <label
              key={option.id}
              className={`plan-option ${selected ? 'is-selected' : ''}`}
            >
              <input
                className="plan-option__input"
                type="radio"
                name={name}
                value={option.id}
                checked={selected}
                onChange={() => onChange(option.id)}
              />
              <span className="plan-option__content">
                <span className="plan-option__text">
                  <span className="plan-option__label">{option.label}</span>
                  {option.hint ? (
                    <span className="plan-option__hint">{option.hint}</span>
                  ) : null}
                </span>
                <span className="plan-option__mark" aria-hidden="true" />
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function MyPlan() {
  const [projectType, setProjectType] = useState('website')
  const [stage, setStage] = useState('defined')
  const [timeline, setTimeline] = useState('standard')

  const plan = useMemo(
    () => getRecommendation({ projectType, stage, timeline }),
    [projectType, stage, timeline],
  )

  const mailSubject = encodeURIComponent(`Project enquiry — ${plan.projectLabel}`)
  const mailBody = encodeURIComponent(
    [
      `Project type: ${plan.projectLabel}`,
      `Stage: ${plan.stageLabel}`,
      `Timeline: ${plan.timelineLabel}`,
      `Suggested plan: ${plan.name}`,
      '',
      'Project details:',
      '',
    ].join('\n'),
  )

  return (
    <section className="my-plan" aria-labelledby="my-plan-title">
      <div className="my-plan__inner">
        <header className="my-plan__hero">
          <p className="my-plan__eyebrow">
            <span className="my-plan__dot" aria-hidden="true" />
            My plan
          </p>
          <h1 className="my-plan__title" id="my-plan-title">
            Find the right plan
            <br />
            <span className="my-plan__accent">for your project.</span>
          </h1>
          <p className="my-plan__lede">
            Choose what you&apos;re building and where you are in the process.
            We&apos;ll suggest the best way to work together.
          </p>
        </header>

        <div className="my-plan__layout">
          <div className="my-plan__form">
            <OptionGroup
              legend="What do you want to build?"
              name="projectType"
              options={PROJECT_TYPES}
              value={projectType}
              onChange={setProjectType}
            />
            <OptionGroup
              legend="Where are you right now?"
              name="stage"
              options={STAGES}
              value={stage}
              onChange={setStage}
            />
            <OptionGroup
              legend="What&apos;s your timeline?"
              name="timeline"
              options={TIMELINES}
              value={timeline}
              onChange={setTimeline}
            />
          </div>

          <aside className="plan-result" aria-live="polite">
            <p className="plan-result__eyebrow">Suggested plan</p>
            <h2 className="plan-result__name">{plan.name}</h2>
            <p className="plan-result__summary">{plan.summary}</p>

            <div className="plan-result__meta">
              <div className="plan-result__meta-item">
                <span className="plan-result__meta-label">Project</span>
                <span className="plan-result__meta-value">{plan.projectLabel}</span>
              </div>
              <div className="plan-result__meta-item">
                <span className="plan-result__meta-label">Timeline</span>
                <span className="plan-result__meta-value">{plan.timelineLabel}</span>
              </div>
            </div>

            <div className="plan-result__block">
              <p className="plan-result__block-title">What this includes</p>
              <ul className="plan-result__list">
                {plan.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="plan-result__note">{plan.note}</p>

            <div className="plan-result__actions">
              <a
                className="plan-result__cta"
                href={`mailto:hello.pelveon@gmail.com?subject=${mailSubject}&body=${mailBody}`}
              >
                Get this plan
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a className="plan-result__ghost" href="/#contact">
                Talk to us
              </a>
            </div>

            <p className="plan-result__foot">
              Final pricing is confirmed after a quick scope review.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
