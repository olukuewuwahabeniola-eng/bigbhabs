import { motion, useReducedMotion } from 'framer-motion'
import { getPortfolioStats } from '../data/portfolio'
import './Stats.css'

const stats = getPortfolioStats()

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function Stats() {
  const reduceMotion = useReducedMotion()

  if (!stats.length) return null

  return (
    <section className="stats section" aria-label="Portfolio statistics" id="stats">
      <div className="container">
        <motion.dl
          className="stats__grid"
          variants={reduceMotion ? undefined : listVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={{ once: true, amount: 0.45 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="stats__item"
              variants={reduceMotion ? undefined : itemVariants}
            >
              <dt className="stats__label">{stat.label}</dt>
              <dd className="stats__value">{stat.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

export default Stats
