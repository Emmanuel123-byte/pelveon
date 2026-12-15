import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Our work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'My plan', href: '/my-plan' },
  { label: 'Terms of service', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Contact', href: '/contact' },
]

export default function StaticHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="cp-header">
      <div className="cp-header__inner">
        <a className="cp-brand" href="/" aria-label="Pelveon home">
          pelveon<span className="cp-brand__dot">.</span>
        </a>

        <button
          type="button"
          className="cp-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="static-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <nav className="cp-nav" id="static-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href + link.label} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
