import { useEffect, useState } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function Typewriter({ text, speed = 120, startDelay = 500, hold = 2800, pause = 900 }) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? text : ''))

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined
    }

    let active = true
    let timeoutId

    const type = (index) => {
      if (!active) return

      setValue(text.slice(0, index + 1))

      if (index + 1 < text.length) {
        timeoutId = window.setTimeout(
          () => type(index + 1),
          speed + Math.random() * 60,
        )
        return
      }

      timeoutId = window.setTimeout(() => {
        if (!active) return
        setValue('')
        timeoutId = window.setTimeout(() => type(0), pause)
      }, hold)
    }

    timeoutId = window.setTimeout(() => type(0), startDelay)

    return () => {
      active = false
      window.clearTimeout(timeoutId)
    }
  }, [text, speed, startDelay, hold, pause])

  return (
    <span className="wordmark" role="img" aria-label={text}>
      <span className="wordmark-ghost" aria-hidden="true">
        {text}
      </span>
      <span className="wordmark-live" aria-hidden="true">
        {value}
        <span className="typewriter-cursor" />
      </span>
    </span>
  )
}

export default Typewriter
