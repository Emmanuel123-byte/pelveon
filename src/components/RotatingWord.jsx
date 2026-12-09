import { useEffect, useState } from 'react'

const WORDS = [
  'building.',
  'solving.',
  'deploying.',
  'designing.',
  'transforming.',
  'crafting.',
  'delivering.',
]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function RotatingWord({
  typeSpeed = 95,
  eraseSpeed = 55,
  hold = 1700,
  gap = 340,
  startDelay = 450,
}) {
  const [value, setValue] = useState(() =>
    prefersReducedMotion() ? WORDS[0] : '',
  )

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined
    }

    let active = true
    let timeoutId
    let wordIndex = 0
    let charIndex = 0

    const type = () => {
      if (!active) return

      const word = WORDS[wordIndex]
      charIndex += 1
      setValue(word.slice(0, charIndex))

      if (charIndex < word.length) {
        timeoutId = window.setTimeout(type, typeSpeed + Math.random() * 45)
      } else {
        timeoutId = window.setTimeout(erase, hold)
      }
    }

    const erase = () => {
      if (!active) return

      charIndex -= 1
      setValue(WORDS[wordIndex].slice(0, Math.max(charIndex, 0)))

      if (charIndex > 0) {
        timeoutId = window.setTimeout(erase, eraseSpeed)
      } else {
        wordIndex = (wordIndex + 1) % WORDS.length
        timeoutId = window.setTimeout(type, gap)
      }
    }

    timeoutId = window.setTimeout(type, startDelay)

    return () => {
      active = false
      window.clearTimeout(timeoutId)
    }
  }, [typeSpeed, eraseSpeed, hold, gap, startDelay])

  return (
    <span className="rotating-word" aria-hidden="true">
      <span className="rotating-word-text">{value}</span>
      <span className="headline-caret" />
    </span>
  )
}

export default RotatingWord
