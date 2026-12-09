import { motion, useReducedMotion } from 'framer-motion'
import BrowserShowcase from './BrowserShowcase'
import MobileShowcase from './MobileShowcase'
import SaasShowcase from './SaasShowcase'

function HeroVisual() {
  const reduceMotion = useReducedMotion()

  const float = (delay, duration, distance) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: {
            duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          },
        }

  return (
    <div className="hero-visual">
      <div
        className="stage"
        role="img"
        aria-label="A floating composition of a website, a SaaS platform and a mobile app, lit with electric blue light"
      >
        <div className="glow glow-primary" aria-hidden="true" />
        <div className="glow glow-blue" aria-hidden="true" />
        <div className="art-ring" aria-hidden="true" />
        <div className="art-orb" aria-hidden="true" />

        <div className="stage-slot stage-browser">
          <motion.div {...float(0.1, 8.5, 14)}>
            <BrowserShowcase />
          </motion.div>
        </div>

        <div className="stage-slot stage-saas">
          <motion.div {...float(0.9, 9.5, 12)}>
            <SaasShowcase />
          </motion.div>
        </div>

        <div className="stage-slot stage-phone">
          <motion.div {...float(0.5, 7, 10)}>
            <MobileShowcase />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default HeroVisual
