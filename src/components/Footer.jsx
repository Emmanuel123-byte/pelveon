import { useLayoutEffect, useRef } from 'react'
import './Footer.css'

const LINK_COLUMNS = [
  [
    { label: 'Features', href: '/features' },
    { label: 'Website audit', href: '/website-audit' },
    { label: 'Projects', href: '/projects' },
    { label: 'Leaderboard', href: '/leaderboard' },
  ],
  [
    { label: 'Pricing', href: '/pricing' },
    { label: 'Documentation', href: '/docs' },
    { label: 'My plan', href: '/my-plan' },
  ],
]

const FINE_PRINT = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms of service', href: '/terms' },
]

function ExternalArrow() {
  return (
    <svg
      className="footer__external-arrow"
      viewBox="0 0 12 12"
      width="11"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.25 8.75 8.75 3.25M4 3.25h4.75V8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Asterisk() {
  return (
    <svg
      className="footer__asterisk"
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M6 1.2v9.6M1.2 6h9.6M2.6 2.6l6.8 6.8M9.4 2.6 2.6 9.4" />
      </g>
    </svg>
  )
}

export default function Footer() {
  const wordmarkRef = useRef(null)
  const wordmarkLineRef = useRef(null)

  // Scale the wordmark so it always spans the full container width.
  useLayoutEffect(() => {
    const wrap = wordmarkRef.current
    const line = wordmarkLineRef.current
    if (!wrap || !line) return undefined

    let lastWidth = 0

    const fit = (force = false) => {
      const available = wrap.clientWidth
      if (!available || (!force && available === lastWidth)) return

      lastWidth = available
      line.style.fontSize = '100px'
      const baseWidth = line.scrollWidth
      if (!baseWidth) return
      line.style.fontSize = `${(available / baseWidth) * 100}px`
    }

    fit()

    const observer = new ResizeObserver(() => fit())
    observer.observe(wrap)

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => fit(true)).catch(() => {})
    }

    return () => observer.disconnect()
  }, [])

  return (
    <footer className="footer" aria-label="Footer">
      <div className="footer__inner">
        <nav className="footer__links" aria-label="Footer navigation">
          {LINK_COLUMNS.map((column, columnIndex) => (
            <ul className="footer__link-column" key={columnIndex}>
              {column.map((link) => (
                <li key={link.label}>
                  <a className="footer__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        <div className="footer__fineprint">
          <p className="footer__fineprint-label">The fine print</p>
          <ul className="footer__fineprint-list">
            {FINE_PRINT.map((link) => (
              <li key={link.label}>
                <a className="footer__fineprint-link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="footer__fineprint-link footer__external"
                href="https://labs.pelveon.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pelveon Labs
                <ExternalArrow />
                <span className="footer__sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__wordmark" ref={wordmarkRef} aria-hidden="true">
          <div className="footer__wordmark-line" ref={wordmarkLineRef}>
            <span className="footer__wordmark-text">pelveon</span>
            <span className="footer__dot" />
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 Pelveon. A product of Pelveon Labs.
          </p>
          <p className="footer__built">
            Built for the open web
            <Asterisk />
          </p>
        </div>
      </div>
    </footer>
  )
}
