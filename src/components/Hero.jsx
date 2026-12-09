import { motion, useReducedMotion } from 'framer-motion'
import HeroVisual from './HeroVisual'
import Icon from './Icon'
import RotatingWord from './RotatingWord'
import Typewriter from './Typewriter'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero">
      <div className="hero-ambient" aria-hidden="true" />

      <motion.div
        className="hero-copy"
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate="show"
      >
        <motion.span variants={item} className="eyebrow-pill">
          <span className="eyebrow-spark">
            <Icon name="spark" size={11} />
          </span>
          Independent technology studio
        </motion.span>

        <motion.div variants={item} className="wordmark-wrap">
          <Typewriter text="pelveon" />
        </motion.div>

        <motion.h1
          variants={item}
          className="hero-title"
          aria-label="We think before building."
        >
          We think before
          <br />
          <span className="accent">
            <RotatingWord />
          </span>
        </motion.h1>

        <motion.p variants={item} className="hero-lede">
          We partner with ambitious businesses to design and engineer exceptional
          digital products, software platforms, and technology solutions.
        </motion.p>

        <motion.div variants={item} className="hero-actions">
          <a className="cta-primary" href="mailto:hello@pelveon.com">
            Start a Project
            <Icon name="arrow" size={16} />
          </a>
          <a className="cta-secondary" href="#work">
            Explore Our Work
          </a>
        </motion.div>

        <motion.div variants={item} className="hero-meta">
          <span>Strategy</span>
          <span className="meta-dot" />
          <span>Design</span>
          <span className="meta-dot" />
          <span>Engineering</span>
        </motion.div>
      </motion.div>

      <HeroVisual />
    </section>
  )
}

export default Hero
