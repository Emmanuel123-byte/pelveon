import { useEffect, useRef, useState } from 'react'
import './WhatWeDo.css'

const SERVICES = [
  {
    id: 'fullstack',
    label: 'Full-Stack Development',
    headline: 'From Frontend to Backend. We Build It All.',
    description:
      'We engineer complete digital products, combining beautiful user experiences with powerful backend architecture, databases, APIs, and scalable infrastructure.',
    theme: 'light',
    illustration: 'fullstack',
  },
  {
    id: 'media',
    label: 'Media & Creative Production',
    headline: 'Technology Meets Creative Expression.',
    description:
      'We create compelling digital media and visual experiences that help brands communicate, connect, and stand out.',
    theme: 'dark',
    illustration: 'media',
  },
  {
    id: 'infrastructure',
    label: 'Cloud, Deployment & Infrastructure',
    headline: 'Engineered to Scale. Built to Last.',
    description:
      'We deploy, integrate, and maintain reliable technology infrastructure that allows digital products to grow with confidence.',
    theme: 'light',
    illustration: 'infra',
  },
  {
    id: 'ai',
    label: 'AI & Intelligent Solutions',
    headline: 'Turning Intelligence Into Possibility.',
    description:
      'We integrate intelligent technologies and automation to create smarter, more efficient digital experiences and business solutions.',
    theme: 'dark',
    illustration: 'ai',
  },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduced(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(min-width: 901px)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const media = window.matchMedia('(min-width: 901px)')
    const onChange = (event) => setDesktop(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return desktop
}

/* ---------- Illustrations (inline SVG, shared isometric blue system) ---------- */

function IsoDefs({ idPrefix = 'iso' }) {
  return (
    <defs>
      <linearGradient id={`${idPrefix}-blueTop`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7AB8FF" />
        <stop offset="100%" stopColor="#3D7DFF" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-blueLeft`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3A6FE8" />
        <stop offset="100%" stopColor="#1F4FB8" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-blueRight`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#2C5FD0" />
        <stop offset="100%" stopColor="#163A8F" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-darkTop`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2A3142" />
        <stop offset="100%" stopColor="#171C28" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-darkLeft`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1C2230" />
        <stop offset="100%" stopColor="#10141D" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-darkRight`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#151A24" />
        <stop offset="100%" stopColor="#0C0F16" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-screen`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1B2B4A" />
        <stop offset="100%" stopColor="#0D1628" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-glow`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8CC5FF" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#2F6BFF" stopOpacity="0.2" />
      </linearGradient>
      <filter id={`${idPrefix}-softGlow`} x="-20%" y="-20%" width="140%" height="150%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id={`${idPrefix}-drop`} x="-10%" y="-10%" width="130%" height="150%">
        <feDropShadow dx="0" dy="18" stdDeviation="10" floodColor="#0A1A3A" floodOpacity="0.18" />
      </filter>
    </defs>
  )
}

/* Helper to draw an isometric cube. cx,cy = top center, w = half-width, d = depth, h = height */
function IsoCube({ cx, cy, w, d, h, top, left, right, stroke = 'rgba(255,255,255,0.35)', strokeWidth = 0.8 }) {
  const topFace = `${cx},${cy} ${cx + w},${cy + d} ${cx},${cy + d * 2} ${cx - w},${cy + d}`
  const leftFace = `${cx - w},${cy + d} ${cx},${cy + d * 2} ${cx},${cy + d * 2 + h} ${cx - w},${cy + d + h}`
  const rightFace = `${cx + w},${cy + d} ${cx},${cy + d * 2} ${cx},${cy + d * 2 + h} ${cx + w},${cy + d + h}`
  return (
    <g>
      <polygon points={leftFace} fill={left} stroke={stroke} strokeWidth={strokeWidth} />
      <polygon points={rightFace} fill={right} stroke={stroke} strokeWidth={strokeWidth} />
      <polygon points={topFace} fill={top} stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  )
}

function WindowDots({ x, y, scale = 1 }) {
  const s = scale
  return (
    <g>
      <circle cx={x} cy={y} r={2.2 * s} fill="#5A93FF" opacity="0.9" />
      <circle cx={x + 8 * s} cy={y} r={2.2 * s} fill="#3D6FE0" opacity="0.7" />
      <circle cx={x + 16 * s} cy={y} r={2.2 * s} fill="#2A55B8" opacity="0.6" />
    </g>
  )
}

function FullStackIllustration() {
  const p = 'fs'
  return (
    <svg className="wwd-illo" viewBox="0 0 720 620" role="img" aria-label="Isometric illustration of full-stack development architecture showing frontend, backend, database, and connected systems">
      <IsoDefs idPrefix={p} />
      {/* base platform */}
      <g opacity="0.95">
        <polygon points="360,520 660,360 360,200 60,360" fill="#EAF1FF" stroke="#C9D9F7" strokeWidth="1" />
        <polygon points="60,360 360,520 360,545 60,385" fill="#D7E5FA" stroke="#C9D9F7" strokeWidth="1" />
        <polygon points="660,360 360,520 360,545 660,385" fill="#C6D8F5" stroke="#C9D9F7" strokeWidth="1" />
      </g>

      {/* connection lines on platform */}
      <g stroke="#5A8FFF" strokeWidth="1.5" fill="none" opacity="0.55">
        <path d="M220 360 L360 430 L500 355" />
        <path d="M360 290 L360 430" />
        <path d="M250 320 L360 260 L470 320" />
      </g>
      <g fill="#2F6BFF">
        <circle cx="360" cy="430" r="4" />
        <circle cx="360" cy="290" r="4" />
        <circle cx="250" cy="320" r="3.5" />
        <circle cx="470" cy="320" r="3.5" />
      </g>

      {/* BACKEND SERVER (left) */}
      <g className="wwd-float">
        <IsoCube cx={190} cy={300} w={70} d={35} h={90} top={`url(#${p}-darkTop)`} left={`url(#${p}-darkLeft)`} right={`url(#${p}-darkRight)`} stroke="#4A6FB5" />
        {/* server slots */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <polygon points={`${190 - 58},${345 + i * 18} ${190},${374 + i * 18} ${190},${384 + i * 18} ${190 - 58},${355 + i * 18}`} fill="#121A2A" stroke="#2E4E86" strokeWidth="0.6" />
            <line x1={175 - 58} y1={358 + i * 18} x2={175 - 20} y2={378 + i * 18} stroke="#4F8BFF" strokeWidth="1.2" opacity="0.9" />
            <circle className="wwd-pulse" cx={182} cy={377 + i * 18} r={2.2} fill="#5BFFB0" style={{ animationDelay: `${i * 0.3}s` }} />
          </g>
        ))}
        {/* server top label */}
        <text x="162" y="328" fill="#8FB7FF" fontSize="8" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="2">SERVER</text>
      </g>

      {/* DATABASE (right) */}
      <g className="wwd-float wwd-float--delay">
        <g transform="translate(500, 320)">
          {/* cylinder */}
          <ellipse cx="0" cy="70" rx="58" ry="22" fill={`url(#${p}-blueLeft)`} stroke="#5A8CE6" strokeWidth="0.8" />
          <path d="M-58,0 L-58,70 A58,22 0 0,0 58,70 L58,0" fill={`url(#${p}-blueRight)`} stroke="#5A8CE6" strokeWidth="0.8" />
          <ellipse cx="0" cy="0" rx="58" ry="22" fill={`url(#${p}-blueTop)`} stroke="#A9D0FF" strokeWidth="0.9" />
          <ellipse cx="0" cy="28" rx="58" ry="22" fill="none" stroke="#8BBAFF" strokeWidth="0.7" opacity="0.6" />
          <ellipse cx="0" cy="50" rx="58" ry="22" fill="none" stroke="#8BBAFF" strokeWidth="0.7" opacity="0.45" />
          <text x="-26" y="6" fill="#F0F6FF" fontSize="9" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="2">DATABASE</text>
          {/* data rings */}
          <path d="M-40,78 C-20,90 20,90 40,78" fill="none" stroke="#9FD0FF" strokeWidth="1" opacity="0.6" />
        </g>
      </g>

      {/* BROWSER / FRONTEND (center top) */}
      <g className="wwd-float wwd-float--slow">
        {/* browser frame */}
        <IsoCube cx={360} cy={120} w={120} d={58} h={110} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        {/* screen surface */}
        <polygon points="360,134 468,188 360,242 252,188" fill={`url(#${p}-screen)`} stroke="#7FB2FF" strokeWidth="1" />
        {/* browser top bar */}
        <polygon points="360,134 468,188 456,194 360,146 264,194 252,188" fill="#243B66" opacity="0.9" />
        <g transform="translate(278,182)">
          <WindowDots x={0} y={0} scale={0.9} />
        </g>
        {/* UI content on screen */}
        <polygon points="360,158 430,193 360,228 290,193" fill="#132544" opacity="0.7" />
        <line x1="310" y1="196" x2="360" y2="221" stroke="#4F8BFF" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="310" y1="206" x2="345" y2="223" stroke="#2E63D6" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="382" y1="182" x2="418" y2="200" stroke="#6AA7FF" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="382" y1="192" x2="408" y2="205" stroke="#2E63D6" strokeWidth="2.2" strokeLinecap="round" />
        {/* mini chart */}
        <polyline points="305,215 320,208 335,214 350,200 365,206" fill="none" stroke="#7DFFCA" strokeWidth="1.5" strokeLinecap="round" />
        <text x="332" y="252" fill="#D7E8FF" fontSize="9" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="2">FRONTEND</text>
      </g>

      {/* CODE EDITOR (floating card) */}
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={560} cy={170} w={72} d={38} h={18} top="#F3F7FF" left="#D8E6FA" right="#C5D7F3" stroke="#B9D0F2" />
        <polygon points="560,184 620,216 560,248 500,216" fill="#18294A" stroke="#8AB4FF" strokeWidth="0.8" />
        <g fill="none" strokeLinecap="round" strokeWidth="1.8">
          <line x1="515" y1="215" x2="535" y2="225" stroke="#7BC7FF" />
          <line x1="522" y1="225" x2="548" y2="238" stroke="#FFB86B" />
          <line x1="522" y1="232" x2="540" y2="241" stroke="#7DFFCA" />
          <line x1="552" y1="210" x2="575" y2="222" stroke="#9DAAFB" />
          <line x1="558" y1="226" x2="590" y2="242" stroke="#7BC7FF" />
        </g>
        <text x="538" y="266" fill="#2F6BFF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">CODE</text>
      </g>

      {/* API connector block */}
      <g className="wwd-float">
        <IsoCube cx={360} cy={360} w={52} d={26} h={28} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        <text x="346" y="392" fill="#EEF5FF" fontSize="8" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="700" letterSpacing="2">API</text>
      </g>

      {/* connecting arrows */}
      <g stroke="#4E86F7" strokeWidth="1.6" fill="none" strokeDasharray="5 4" opacity="0.8">
        <path d="M300 250 L255 290" />
        <path d="M420 250 L470 290" />
        <path d="M250 360 L320 392" />
        <path d="M470 360 L400 392" />
      </g>
      <g fill="#4E86F7" opacity="0.9">
        <circle cx="278" cy="270" r="2.5" />
        <circle cx="442" cy="270" r="2.5" />
        <circle cx="285" cy="376" r="2.5" />
        <circle cx="435" cy="376" r="2.5" />
      </g>

      {/* floating accent cubes */}
      <g className="wwd-float wwd-float--slow">
        <IsoCube cx={120} cy={170} w={26} d={13} h={26} top="#9ED0FF" left="#4E8EF5" right="#2F6BDA" />
      </g>
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={610} cy={420} w={22} d={11} h={22} top="#8CC5FF" left="#3F7FEF" right="#2A63CC" />
      </g>

      {/* glow accents */}
      <ellipse cx="360" cy="470" rx="170" ry="28" fill="#2F6BFF" opacity="0.06" />
    </svg>
  )
}
function MediaIllustration() {
  const p = 'md'
  return (
    <svg className="wwd-illo" viewBox="0 0 720 620" role="img" aria-label="Isometric illustration of media and creative production with screens, camera, and editing tools">
      <IsoDefs idPrefix={p} />
      {/* platform */}
      <g opacity="0.95">
        <polygon points="360,525 660,365 360,205 60,365" fill="#121722" stroke="#26324A" strokeWidth="1" />
        <polygon points="60,365 360,525 360,548 60,388" fill="#0D1119" stroke="#26324A" strokeWidth="1" />
        <polygon points="660,365 360,525 360,548 660,388" fill="#090D14" stroke="#26324A" strokeWidth="1" />
      </g>
      {/* subtle grid on platform */}
      <g stroke="#2A3F66" strokeWidth="0.8" opacity="0.6">
        <line x1="160" y1="365" x2="360" y2="465" />
        <line x1="260" y1="315" x2="460" y2="415" />
        <line x1="460" y1="315" x2="260" y2="415" />
        <line x1="560" y1="365" x2="360" y2="465" />
      </g>

      {/* main monitor / editing screen */}
      <g className="wwd-float">
        <IsoCube cx={340} cy={120} w={140} d={70} h={120} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        <polygon points="340,136 468,200 340,264 212,200" fill={`url(#${p}-screen)`} stroke="#7FB2FF" strokeWidth="1" />
        {/* monitor stand */}
        <polygon points="340,330 370,345 340,360 310,345" fill="#3A6FE8" stroke="#7FB2FF" strokeWidth="0.8" />
        <polygon points="310,345 340,360 340,392 310,377" fill="#1F4FB8" />
        <polygon points="370,345 340,360 340,392 370,377" fill="#163A8F" />
        <polygon points="340,392 400,422 340,452 280,422" fill="#2C5FD0" stroke="#6FA6FF" strokeWidth="0.8" />
        <polygon points="280,422 340,452 340,462 280,432" fill="#1A3E90" />
        <polygon points="400,422 340,452 340,462 400,432" fill="#122E6E" />

        {/* screen content: video timeline */}
        <polygon points="340,150 446,203 340,256 234,203" fill="#0E1B33" />
        <rect x="0" y="0" width="1" height="1" fill="none" />
        {/* video frame */}
        <polygon points="340,158 418,197 340,236 262,197" fill="#14284A" stroke="#3E6FC4" strokeWidth="0.8" />
        {/* play triangle */}
        <polygon points="330,188 330,212 352,200" fill="#7DC0FF" opacity="0.95" />
        {/* timeline tracks */}
        <g strokeLinecap="round">
          <line x1="255" y1="225" x2="355" y2="275" stroke="#2A4F8E" strokeWidth="8" />
          <line x1="255" y1="225" x2="325" y2="260" stroke="#4F8FFF" strokeWidth="8" />
          <line x1="278" y1="240" x2="385" y2="293" stroke="#203D70" strokeWidth="6" />
          <line x1="278" y1="240" x2="340" y2="271" stroke="#79B7FF" strokeWidth="6" />
          <line x1="300" y1="254" x2="405" y2="307" stroke="#1A335E" strokeWidth="5" />
          <line x1="300" y1="254" x2="355" y2="281" stroke="#3D7DFF" strokeWidth="5" />
        </g>
        {/* scrubber */}
        <line x1="322" y1="210" x2="372" y2="318" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
        <circle cx="322" cy="210" r="3" fill="#FFFFFF" />
        <text x="300" y="120" fill="#F0F6FF" fontSize="9" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="2">CREATIVE STUDIO</text>
      </g>

      {/* camera */}
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={150} cy={340} w={62} d={32} h={55} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        {/* lens barrel */}
        <polygon points="212,368 255,390 255,430 212,408" fill="#2A5FCC" stroke="#8BBAFF" strokeWidth="0.8" />
        <polygon points="255,390 278,378 278,418 255,430" fill="#1A4494" stroke="#8BBAFF" strokeWidth="0.8" />
        <polygon points="278,378 300,389 300,409 278,418" fill="#14387A" stroke="#7AB0FF" strokeWidth="0.8" />
        <ellipse cx="300" cy="399" rx="10" ry="18" fill="#0F2654" stroke="#7AB0FF" strokeWidth="1" />
        <ellipse cx="300" cy="399" rx="5" ry="9" fill="#4F93FF" opacity="0.8" />
        <ellipse cx="302" cy="396" rx="2" ry="3.5" fill="#CFE6FF" />
        {/* viewfinder */}
        <IsoCube cx={150} cy={305} w={26} d={14} h={18} top="#8CC5FF" left="#3F7FEF" right="#2A63CC" />
        {/* record dot */}
        <circle className="wwd-pulse" cx="125" cy="378" r="4" fill="#FF5A7A" />
        <text x="124" y="442" fill="#9EC2FF" fontSize="8" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">CAMERA</text>
      </g>

      {/* floating social/content frames */}
      <g className="wwd-float wwd-float--slow">
        <IsoCube cx={560} cy={250} w={60} d={30} h={80} top="#F3F8FF" left="#D8E6FA" right="#C5D7F3" stroke="#B9D0F2" />
        <polygon points="560,264 610,289 560,314 510,289" fill={`url(#${p}-screen)`} stroke="#8AB6F5" strokeWidth="0.8" />
        {/* image mountain */}
        <polygon points="525,300 548,284 560,294 575,282 598,298 560,318" fill="#2E5FAF" />
        <circle cx="545" cy="284" r="4" fill="#FFD76A" />
        <text x="534" y="348" fill="#2F6BFF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">CONTENT</text>
      </g>

      {/* color palette / tool card */}
      <g className="wwd-float">
        <IsoCube cx={560} cy={420} w={55} d={28} h={14} top="#F4F8FF" left="#DCE9FB" right="#CBDAF5" stroke="#BDD2F2" />
        <polygon points="560,430 605,453 560,476 515,453" fill="#F8FBFF" />
        <circle cx="540" cy="453" r="7" fill="#2F6BFF" />
        <circle cx="560" cy="463" r="7" fill="#7AB8FF" />
        <circle cx="580" cy="453" r="7" fill="#0E1E3A" />
        <text x="540" y="492" fill="#8AB0E8" fontSize="7" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">BRAND</text>
      </g>

      {/* floating spark elements */}
      <g className="wwd-pulse">
        <polygon points="470,120 476,132 489,134 478,143 482,156 470,148 458,156 462,143 451,134 464,132" fill="#5A9CFF" opacity="0.9" />
      </g>
      <g className="wwd-pulse" style={{ animationDelay: '1.2s' }}>
        <polygon points="640,170 644,178 653,179 646,185 648,194 640,189 632,194 634,185 627,179 636,178" fill="#7DC0FF" opacity="0.8" />
      </g>

      {/* connector curves */}
      <g fill="none" stroke="#4E86F7" strokeWidth="1.4" strokeDasharray="5 4" opacity="0.7">
        <path d="M240 390 C290 360 300 340 310 310" />
        <path d="M470 260 C500 270 510 290 520 300" />
        <path d="M430 360 C470 380 500 400 520 420" />
      </g>
      <ellipse cx="360" cy="480" rx="180" ry="28" fill="#2F6BFF" opacity="0.08" />
    </svg>
  )
}
function InfraIllustration() {
  const p = 'in'
  return (
    <svg className="wwd-illo" viewBox="0 0 720 620" role="img" aria-label="Isometric illustration of cloud infrastructure with servers, cloud platform, and connected systems">
      <IsoDefs idPrefix={p} />
      {/* platform */}
      <g opacity="0.95">
        <polygon points="360,525 665,365 360,205 55,365" fill="#EDF4FF" stroke="#C9D9F7" strokeWidth="1" />
        <polygon points="55,365 360,525 360,548 55,388" fill="#D7E5FA" stroke="#C9D9F7" strokeWidth="1" />
        <polygon points="665,365 360,525 360,548 665,388" fill="#C6D8F5" stroke="#C9D9F7" strokeWidth="1" />
      </g>
      {/* network lines on base */}
      <g stroke="#7AA2E8" strokeWidth="1.2" opacity="0.45">
        <line x1="200" y1="365" x2="360" y2="450" />
        <line x1="520" y1="365" x2="360" y2="450" />
        <line x1="360" y1="285" x2="360" y2="450" />
        <line x1="200" y1="365" x2="360" y2="285" />
        <line x1="520" y1="365" x2="360" y2="285" />
        <line x1="200" y1="365" x2="520" y2="365" />
      </g>

      {/* cloud */}
      <g className="wwd-float">
        <g transform="translate(360, 150)">
          <ellipse cx="0" cy="35" rx="115" ry="28" fill="#DCEBFF" opacity="0.7" />
          <path d="M-70,30 C-95,30 -105,5 -85,-10 C-80,-35 -50,-45 -25,-30 C-10,-55 30,-58 50,-35 C80,-45 110,-25 100,5 C120,10 120,35 95,40 Z" fill={`url(#${p}-blueTop)`} stroke="#A9D0FF" strokeWidth="1" />
          <path d="M-70,30 C-95,30 -105,5 -85,-10 C-80,-35 -50,-45 -25,-30 C-10,-55 30,-58 50,-35 C80,-45 110,-25 100,5 C120,10 120,35 95,40 L-70,40 Z" fill={`url(#${p}-blueLeft)`} opacity="0.15" />
          {/* cloud icon details */}
          <path d="M-25,8 L-10,-5 L5,5 L20,-10 L35,8" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
          <circle cx="-45" cy="12" r="3" fill="#FFFFFF" opacity="0.7" />
          <circle cx="55" cy="10" r="3" fill="#FFFFFF" opacity="0.7" />
          <text x="-20" y="62" fill="#2F6BFF" fontSize="9" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="2">CLOUD</text>
        </g>
      </g>

      {/* central server rack */}
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={360} cy={300} w={78} d={40} h={130} top={`url(#${p}-darkTop)`} left={`url(#${p}-darkLeft)`} right={`url(#${p}-darkRight)`} stroke="#4A6FB5" />
        {/* rack rows */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <polygon points={`${360 - 66},${346 + i * 18} ${360},${380 + i * 18} ${360},${392 + i * 18} ${360 - 66},${358 + i * 18}`} fill="#121A2A" stroke="#2E4E86" strokeWidth="0.6" />
            <line x1={300} y1={360 + i * 18} x2={335} y2={378 + i * 18} stroke="#4F8BFF" strokeWidth="1.2" opacity={0.9 - i * 0.05} />
            <circle className="wwd-pulse" cx={350} cy={382 + i * 18} r={2.2} fill={i % 2 === 0 ? '#5BFFB0' : '#7DC0FF'} style={{ animationDelay: `${i * 0.25}s` }} />
            <circle cx={342} cy={378 + i * 18} r={1.6} fill="#2F6BFF" opacity="0.8" />
          </g>
        ))}
        <text x="332" y="322" fill="#8FB7FF" fontSize="8" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="2">SERVER</text>
      </g>

      {/* left node / microservice */}
      <g className="wwd-float wwd-float--slow">
        <IsoCube cx={170} cy={330} w={58} d={30} h={60} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        <polygon points="170,342 218,366 170,390 122,366" fill={`url(#${p}-screen)`} stroke="#8DC0FF" strokeWidth="0.8" />
        <g stroke="#7DC0FF" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <line x1="140" y1="365" x2="160" y2="375" />
          <line x1="160" y1="375" x2="185" y2="358" />
          <line x1="160" y1="375" x2="175" y2="385" />
        </g>
        <circle cx="140" cy="365" r="2.5" fill="#9FD0FF" />
        <circle cx="185" cy="358" r="2.5" fill="#9FD0FF" />
        <circle cx="175" cy="385" r="2.5" fill="#9FD0FF" />
        <text x="145" y="412" fill="#EAF3FF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">APP NODE</text>
      </g>

      {/* right node / storage */}
      <g className="wwd-float">
        <IsoCube cx={555} cy={340} w={58} d={30} h={55} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        <polygon points="555,352 603,376 555,400 507,376" fill={`url(#${p}-screen)`} stroke="#8DC0FF" strokeWidth="0.8" />
        {/* shield / security icon */}
        <path d="M555,362 L575,372 L575,388 C575,398 565,406 555,410 C545,406 535,398 535,388 L535,372 Z" fill="none" stroke="#7DFFCA" strokeWidth="1.8" />
        <polyline points="547,386 553,392 565,378" fill="none" stroke="#7DFFCA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <text x="534" y="422" fill="#EAF3FF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">SECURE</text>
      </g>

      {/* deployment pipeline blocks */}
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={540} cy={190} w={44} d={22} h={20} top="#9ED0FF" left="#4E8EF5" right="#2F6BDA" />
        <text x="520" y="228" fill="#2F6BFF" fontSize="7" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">DEPLOY</text>
      </g>
      <g className="wwd-float">
        <IsoCube cx={190} cy={200} w={38} d={20} h={18} top="#B7D9FF" left="#5A97F2" right="#3A74D8" />
        <text x="178" y="236" fill="#2F6BFF" fontSize="7" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">CI/CD</text>
      </g>

      {/* data flow arrows */}
      <g fill="none" stroke="#4E86F7" strokeWidth="1.8" opacity="0.85">
        <path d="M360 240 L360 292" />
        <path d="M232 370 L286 405" />
        <path d="M488 378 L434 410" />
        <path d="M235 228 C270 250 300 270 330 290" strokeDasharray="5 4" />
        <path d="M495 218 C460 245 420 270 390 292" strokeDasharray="5 4" />
      </g>
      {/* arrowheads */}
      <g fill="#4E86F7">
        <polygon points="360,292 354,280 366,280" />
        <polygon points="286,405 274,404 280,394" />
        <polygon points="434,410 440,398 446,408" />
      </g>

      {/* up/down data dots */}
      <g className="wwd-drift">
        <circle cx="360" cy="265" r="3.5" fill="#7DC0FF" />
        <circle cx="255" cy="392" r="3" fill="#7DC0FF" />
        <circle cx="462" cy="396" r="3" fill="#7DC0FF" />
      </g>

      <ellipse cx="360" cy="480" rx="175" ry="28" fill="#2F6BFF" opacity="0.06" />
    </svg>
  )
}
function AIIllustration() {
  const p = 'ai'
  return (
    <svg className="wwd-illo" viewBox="0 0 720 620" role="img" aria-label="Isometric illustration of AI and intelligent systems with neural network nodes and data flows">
      <IsoDefs idPrefix={p} />
      {/* platform */}
      <g opacity="0.95">
        <polygon points="360,525 660,365 360,205 60,365" fill="#121722" stroke="#26324A" strokeWidth="1" />
        <polygon points="60,365 360,525 360,548 60,388" fill="#0D1119" stroke="#26324A" strokeWidth="1" />
        <polygon points="660,365 360,525 360,548 660,388" fill="#090D14" stroke="#26324A" strokeWidth="1" />
      </g>

      {/* network mesh on platform */}
      <g stroke="#2F5599" strokeWidth="1" opacity="0.55">
        <line x1="160" y1="365" x2="360" y2="470" />
        <line x1="560" y1="365" x2="360" y2="470" />
        <line x1="260" y1="315" x2="460" y2="415" />
        <line x1="460" y1="315" x2="260" y2="415" />
        <line x1="360" y1="265" x2="360" y2="470" />
        <line x1="160" y1="365" x2="560" y2="365" />
      </g>
      <g fill="#4F8FFF" opacity="0.6">
        <circle cx="360" cy="365" r="3" />
        <circle cx="260" cy="415" r="2.5" />
        <circle cx="460" cy="415" r="2.5" />
        <circle cx="260" cy="315" r="2.5" />
        <circle cx="460" cy="315" r="2.5" />
      </g>

      {/* central AI core */}
      <g className="wwd-float">
        <IsoCube cx={360} cy={240} w={88} d={44} h={95} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        {/* core face detail */}
        <polygon points="360,258 436,296 360,334 284,296" fill={`url(#${p}-screen)`} stroke="#8DC0FF" strokeWidth="1" />
        {/* neural node network on face */}
        <g stroke="#6AA8FF" strokeWidth="1.2">
          <line x1="320" y1="296" x2="360" y2="276" />
          <line x1="360" y1="276" x2="400" y2="296" />
          <line x1="320" y1="296" x2="360" y2="322" />
          <line x1="400" y1="296" x2="360" y2="322" />
          <line x1="320" y1="296" x2="400" y2="296" />
          <line x1="360" y1="276" x2="360" y2="322" />
        </g>
        <g>
          <circle cx="360" cy="276" r="5" fill="#8ED0FF" />
          <circle cx="320" cy="296" r="5" fill="#5A9CFF" />
          <circle cx="400" cy="296" r="5" fill="#5A9CFF" />
          <circle cx="360" cy="322" r="5" fill="#3D7DFF" />
          <circle cx="360" cy="296" r="7" fill="#CFEAFF" />
          <circle cx="360" cy="296" r="3.5" fill="#2F6BFF" />
        </g>
        <text x="334" y="252" fill="#F0F6FF" fontSize="10" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="700" letterSpacing="3">AI CORE</text>
      </g>

      {/* top node cluster */}
      <g className="wwd-float wwd-float--slow">
        <IsoCube cx={360} cy={90} w={42} d={22} h={30} top="#A8D4FF" left="#5A95F5" right="#3A74D8" />
        <text x="347" y="135" fill="#D7EAFF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">INPUT</text>
      </g>

      {/* left data node */}
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={160} cy={270} w={58} d={30} h={58} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        <polygon points="160,284 208,308 160,332 112,308" fill={`url(#${p}-screen)`} stroke="#8DC0FF" strokeWidth="0.8" />
        {/* bar chart */}
        <g>
          <polygon points="130,322 140,327 140,305 130,300" fill="#3D7DFF" />
          <polygon points="145,330 155,335 155,298 145,293" fill="#5A9CFF" />
          <polygon points="160,337 170,342 170,290 160,285" fill="#7DC0FF" />
          <polygon points="175,329 185,334 185,302 175,297" fill="#4F8FFF" />
        </g>
        <text x="142" y="352" fill="#EAF3FF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">DATA</text>
      </g>

      {/* right automation node */}
      <g className="wwd-float">
        <IsoCube cx={560} cy={280} w={58} d={30} h={58} top={`url(#${p}-blueTop)`} left={`url(#${p}-blueLeft)`} right={`url(#${p}-blueRight)`} />
        <polygon points="560,294 608,318 560,342 512,318" fill={`url(#${p}-screen)`} stroke="#8DC0FF" strokeWidth="0.8" />
        {/* gear / automation icon */}
        <circle cx="560" cy="318" r="16" fill="none" stroke="#8ED0FF" strokeWidth="1.8" />
        <circle cx="560" cy="318" r="6" fill="none" stroke="#8ED0FF" strokeWidth="1.8" />
        <g stroke="#8ED0FF" strokeWidth="2" strokeLinecap="round">
          <line x1="560" y1="298" x2="560" y2="304" />
          <line x1="560" y1="332" x2="560" y2="338" />
          <line x1="540" y1="318" x2="546" y2="318" />
          <line x1="574" y1="318" x2="580" y2="318" />
        </g>
        <text x="526" y="362" fill="#EAF3FF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">AUTOMATION</text>
      </g>

      {/* bottom output node */}
      <g className="wwd-float wwd-float--delay">
        <IsoCube cx={560} cy={430} w={46} d={24} h={34} top="#9FD0FF" left="#4E8EF5" right="#2F6BDA" />
        <text x="538" y="482" fill="#D7EAFF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">INSIGHT</text>
      </g>

      <g className="wwd-float wwd-float--slow">
        <IsoCube cx={170} cy={430} w={46} d={24} h={34} top="#9FD0FF" left="#4E8EF5" right="#2F6BDA" />
        <text x="152" y="482" fill="#D7EAFF" fontSize="7.5" fontFamily="Inter, ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="1.5">ACTION</text>
      </g>

      {/* connections */}
      <g fill="none" stroke="#5A95F5" strokeWidth="1.8" opacity="0.85">
        <path d="M360 160 L360 235" />
        <path d="M228 315 L285 325" />
        <path d="M492 325 L435 325" />
        <path d="M305 370 L220 410" />
        <path d="M415 370 L510 410" />
      </g>
      <g fill="#5A95F5">
        <polygon points="360,235 354,223 366,223" />
        <polygon points="285,325 273,320 276,332" />
        <polygon points="435,325 447,320 444,332" />
      </g>

      {/* flowing pulses along connections */}
      <g className="wwd-drift">
        <circle cx="360" cy="195" r="3.5" fill="#A9D7FF" />
        <circle cx="255" cy="320" r="3" fill="#A9D7FF" />
        <circle cx="465" cy="325" r="3" fill="#A9D7FF" />
      </g>

      {/* ambient glow */}
      <ellipse cx="360" cy="300" rx="90" ry="50" fill="#2F6BFF" opacity="0.1" filter={`url(#${p}-softGlow)`} />
      <ellipse cx="360" cy="485" rx="180" ry="28" fill="#2F6BFF" opacity="0.1" />
    </svg>
  )
}

function Illustration({ name }) {
  switch (name) {
    case 'fullstack':
      return <FullStackIllustration />
    case 'media':
      return <MediaIllustration />
    case 'infra':
      return <InfraIllustration />
    case 'ai':
      return <AIIllustration />
    default:
      return null
  }
}

function Panel({ service, index }) {
  const isDark = service.theme === 'dark'
  const reverse = index % 2 === 1

  return (
    <article
      className={`wwd-panel ${isDark ? 'wwd-panel--dark' : 'wwd-panel--light'} ${reverse ? 'wwd-panel--reverse' : ''}`}
      id={service.id}
      aria-label={service.label}
    >
      <div className="wwd-panel-inner">
        <div className="wwd-copy">
          <p className="wwd-kicker">
            <span className="wwd-kicker-label">{service.label}</span>
          </p>

          <h2 className="wwd-heading">{service.headline}</h2>
          <p className="wwd-description">{service.description}</p>

          <a className="wwd-link" href="#contact">
            <span>Explore this service</span>
            <span className="wwd-link-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>

        <div className="wwd-visual">
          <Illustration name={service.illustration} />
        </div>
      </div>
    </article>
  )
}

export default function WhatWeDo() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = usePrefersReducedMotion()
  const _isDesktop = useIsDesktop()

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return undefined

    let raf = 0

    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const viewportH = window.innerHeight
      const totalScrollable = Math.max(section.offsetHeight - viewportH, 1)
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable)
      const p = scrolled / totalScrollable

      const maxTranslate = Math.max(track.scrollWidth - window.innerWidth, 0)
      // Vertical page scroll (mouse wheel / touch swipe up) drives horizontal movement.
      // Scrolling down moves the track left, so the next panel enters from the right.
      const x = -p * maxTranslate
      track.style.transform = `translate3d(${x}px, 0, 0)`

      const idx = Math.min(
        SERVICES.length - 1,
        Math.max(0, Math.round(p * (SERVICES.length - 1))),
      )
      setActiveIndex(idx)
    }

    const requestUpdate = () => {
      if (raf) return
      raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [reducedMotion])

  const scrollToIndex = (index) => {
    const section = sectionRef.current
    if (!section) return

    const viewportH = window.innerHeight
    const totalScrollable = Math.max(section.offsetHeight - viewportH, 1)
    const targetProgress = index / Math.max(SERVICES.length - 1, 1)
    const top = section.getBoundingClientRect().top + window.scrollY + totalScrollable * targetProgress
    window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const activeService = SERVICES[activeIndex]
  const isDarkActive = activeService.theme === 'dark'

  return (
    <section className="wwd" id="services" aria-label="What we do">
      <div className="wwd-track-wrap" ref={sectionRef}>
        <div className="wwd-sticky">
          <div className="wwd-track" ref={trackRef}>
            {SERVICES.map((service, index) => (
              <Panel key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className={`wwd-progress ${isDarkActive ? 'is-dark' : ''}`}>
            <div className="wwd-progress-bars" aria-label="Service progress">
              {SERVICES.map((service, index) => (
                <button
                  key={service.id}
                  type="button"
                  className={`wwd-progress-bar ${index === activeIndex ? 'is-active' : ''}`}
                  aria-label={`Go to ${service.label}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  onClick={() => scrollToIndex(index)}
                />
              ))}
            </div>

            <div className="wwd-progress-label">{activeService.label}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
