import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import './OurWork.css'

const PROJECTS = [
  {
    id: 'nova-studio',
    title: 'Nova Studio',
    category: 'Website · Development',
    description:
      'A studio website with a motion-led hero, editorial case studies and a headless CMS the team can run without a developer.',
    year: '2026',
    role: 'Design & build',
    image: '/work/nova-studio.svg',
    href: null,
  },
  {
    id: 'flow',
    title: 'Flow',
    category: 'SaaS · Product',
    description:
      'A project platform for distributed teams boards, timelines and role based access, built on a realtime API.',
    year: '2026',
    role: 'Product design & engineering',
    image: '/work/flow.svg',
    href: null,
  },
  {
    id: 'aperture',
    title: 'Aperture',
    category: 'Mobile · iOS',
    description:
      'A photo discovery app with a gesture first browse mode, offline libraries and a native editing pipeline.',
    year: '2025',
    role: 'UI design & iOS build',
    image: '/work/aperture.svg',
    href: null,
  },
  {
    id: 'atlas',
    title: 'Atlas',
    category: 'Brand · Design System',
    description:
      'An identity and component library for a research group one visual language across print, product and docs.',
    year: '2025',
    role: 'Brand & design system',
    image: '/work/atlas.svg',
    href: null,
  },
  {
    id: 'signal',
    title: 'Signal',
    category: 'Media · Motion',
    description:
      'Creative direction and a generative title system for an independent label’s release season.',
    year: '2024',
    role: 'Direction & motion',
    image: '/work/signal.svg',
    href: null,
  },
  {
    id: 'meridian',
    title: 'Meridian',
    category: 'Data · Cloud',
    description:
      'A logistics dashboard that turns live route data into decisions, with pipelines deployed and monitored end to end.',
    year: '2024',
    role: 'Cloud & front end',
    image: '/work/meridian.svg',
    href: null,
  },
]

function Arrow() {
  return (
    <span className="work-row__arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
        <path
          d="M6 18 18 6M9 6h9v9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

function ProjectRow({ project, index }) {
  const rowRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const isDark = index % 2 === 1
  const reverse = index % 2 === 1
  const headingId = `project-${project.id}`

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  })

  // Alternate rows drift in opposite directions as they pass the viewport.
  const distance = index % 2 === 0 ? 5 : -5
  const x = useTransform(scrollYProgress, [0, 1], [`${distance}%`, `${-distance}%`])

  return (
    <motion.article
      ref={rowRef}
      style={reduceMotion ? undefined : { x }}
      className={`work-row ${isDark ? 'work-row--dark' : 'work-row--light'} ${
        reverse ? 'work-row--reverse' : ''
      }`}
      aria-labelledby={headingId}
    >
      <div className="work-row__inner">
        <figure className="work-row__media">
          <img
            className="work-row__img"
            src={project.image}
            alt={`${project.title}, ${project.category}`}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </figure>

        <div className="work-row__copy">
          <p className="work-row__kicker">
            <span>{project.category}</span>
          </p>

          <h3 className="work-row__title" id={headingId}>
            {project.title}
          </h3>

          <p className="work-row__desc">{project.description}</p>

          <dl className="work-row__meta">
            <div className="work-row__meta-item">
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className="work-row__meta-item">
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>

          {project.href ? (
            <a className="work-row__link" href={project.href}>
              View project
              <Arrow />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export default function OurWork() {
  return (
    <section id="work" className="our-work" aria-label="Our work">
      <div className="our-work__head">
        <div className="our-work__heading">
          <p className="our-work__eyebrow">
            <span>Our Work</span>
          </p>
          <h2 className="our-work__title">Selected projects</h2>
        </div>
        <p className="our-work__intro">
          Six recent builds across brand, product and infrastructure each one
          designed and shipped end to end.
        </p>
      </div>

      <div className="our-work__list">
        {PROJECTS.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
