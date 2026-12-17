import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
const media1 = '/work/media1.jpg'
const media2 = '/work/media2.jpg'
const media3 = '/work/media3.jpg'
const media4 = '/work/media4.jpg'
const media5 = '/work/media5.jpg'
const videos = ['/work/Vid2.mp4', '/work/Vid3.mp4', '/work/Vid4.mp4']
import './OurWork.css'

const GRAPHICS = [media1, media2, media3, media4, media5]

const PROJECTS = [
  {
    id: 'nova-studio',
    title: 'Pelveon Studio',
    category: 'Website · Development',
    description:
      'We design and build marketing websites with motion-led pages, editorial case studies and a content system your team can run without a developer.',
    year: '2026',
    role: 'Design & build',
    image: '/work/nova-studio-generated.svg',
    href: null,
  },
  {
    id: 'flow',
    title: 'Flow',
    category: 'Media · Motion',
    description:
      'We create motion pieces and short-form video for launches, product demos and social, from concept and storyboard through edit and delivery.',
    year: '2026',
    role: 'Motion design & edit',
    image: '/work/flow.svg',
    videos,
    href: null,
  },
  {
    id: 'aperture',
    title: 'Aperture',
    category: 'Mobile · iOS',
    description:
      'We build mobile apps for iOS and Android with Flutter, from gesture-led browsing and offline storage to native editing pipelines.',
    year: '2025',
    role: 'UI design & iOS build',
    image: '/work/aperture-generated.svg',
    href: null,
  },
  {
    id: 'atlas',
    title: 'Atlas',
    category: 'Graphics · Brand',
    description:
      'We create brand identities and graphic systems, including posters, layouts and visual languages that work across print, product and screen.',
    year: '2025',
    role: 'Graphic design',
    image: '/work/atlas.svg',
    images: GRAPHICS,
    href: null,
  },
  {
    id: 'signal',
    title: 'Signal',
    category: 'Media · Motion',
    description:
      'We develop creative direction and generative motion systems, including title sequences, visual identities and launch assets built to scale.',
    year: '2024',
    role: 'Direction & motion',
    image: '/work/signal-generated.svg',
    href: null,
  },
  {
    id: 'meridian',
    title: 'Meridian',
    category: 'Data · Cloud',
    description:
      'We build data dashboards and cloud-backed platforms that turn live operational data into decisions, with pipelines deployed end to end.',
    year: '2024',
    role: 'Cloud & front end',
    image: '/work/meridian-generated.svg',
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
  const mediaRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const isDark = index % 2 === 1
  const reverse = index % 2 === 1
  const headingId = `project-${project.id}`
  const images = project.images?.length ? project.images : [project.image]
  const videos = project.videos?.length ? project.videos : []
  const hasGallery = images.length > 1
  const hasVideos = videos.length > 0

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  })

  // Alternate rows drift in opposite directions as they pass the viewport.
  const distance = index % 2 === 0 ? 5 : -5
  const x = useTransform(scrollYProgress, [0, 1], [`${distance}%`, `${-distance}%`])


  useEffect(() => {
    if (!hasGallery && !hasVideos) return
    const box = mediaRef.current
    if (!box) return
    const width = box.clientWidth
    if (!width) return
    box.scrollTo({ left: width * active, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [active, hasGallery, hasVideos, reduceMotion])

  useEffect(() => {
    if (!hasVideos) return undefined
    const box = mediaRef.current
    if (!box) return undefined
    const elements = Array.from(box.querySelectorAll('video'))
    if (!elements.length) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.6, root: box },
    )
    elements.forEach((video) => observer.observe(video))
    return () => observer.disconnect()
  }, [hasVideos])

  const goTo = (index) => {
    setActive(index)
  }

  const onMediaScroll = () => {
    const box = mediaRef.current
    if (!box || !box.clientWidth) return
    const next = Math.round(box.scrollLeft / box.clientWidth)
    const count = hasVideos ? videos.length : images.length
    if (next >= 0 && next < count) {
      setActive((current) => (current === next ? current : next))
    }
  }

  return (
    <motion.article
      ref={rowRef}
      style={reduceMotion ? undefined : { x }}
      className={`work-row ${isDark ? 'work-row--dark' : 'work-row--light'} ${
        reverse ? 'work-row--reverse' : ''
      } ${hasGallery ? 'work-row--gallery' : ''} ${hasVideos ? 'work-row--videos' : ''}`}
      aria-labelledby={headingId}
    >
      <div className="work-row__inner">
        <figure className="work-row__media">
          <div
            ref={mediaRef}
            className={`work-row__viewport${hasGallery || hasVideos ? ' is-interactive' : ''}`}
            onScroll={hasGallery || hasVideos ? onMediaScroll : undefined}
            aria-label={hasVideos ? `${project.title} videos` : hasGallery ? `${project.title} gallery` : undefined}
          >
            {hasVideos ? (
              videos.map((src, i) => (
                <div className="work-row__frame work-row__video-frame" key={`${project.id}-video-${i}`}>
                  <a
                    className="work-row__frame-link"
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} video ${i + 1} full view`}
                  >
                    <video
                      className="work-row__img"
                      src={src}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  </a>
                </div>
              ))
            ) : (
              images.map((src, i) => (
              <div className="work-row__frame" key={`${project.id}-${i}`}>
                {hasGallery ? (
                  <a
                    className="work-row__frame-link"
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} graphic ${i + 1} full view`}
                  >
                    <img
                      className="work-row__img"
                      src={src}
                      alt={`${project.title} graphic ${i + 1} of ${images.length}`}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </a>
                ) : (
                  <img
                    className="work-row__img"
                    src={src}
                    alt={`${project.title}, ${project.category}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                )}
              </div>
              ))
            )}
          </div>

          {hasGallery || hasVideos ? (
            <div className="work-row__dots" aria-label="Media position">
              {(hasVideos ? videos : images).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`work-row__dot${i === active ? ' is-active' : ''}`}
                  aria-label={`Show ${hasVideos ? 'video' : 'graphic'} ${i + 1}`}
                  aria-pressed={i === active}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          ) : null}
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
