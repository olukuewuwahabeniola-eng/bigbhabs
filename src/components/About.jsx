import { motion, useReducedMotion } from 'framer-motion'
import { aboutContent, whatIBuild } from '../data/portfolio'
import './About.css'

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="about section" id="about" aria-labelledby="about-heading">
      <div className="container container--narrow">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={{ once: true, amount: 0.25 }}
          variants={reduceMotion ? undefined : fade}
        >
          <h2 id="about-heading" className="about__heading">
            {aboutContent.heading}
          </h2>

          <div className="about__copy">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="what-i-build"
          id="what-i-build"
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={{ once: true, amount: 0.2 }}
          variants={reduceMotion ? undefined : listVariants}
        >
          <h3 className="what-i-build__heading">What I Build</h3>
          <dl className="what-i-build__grid">
            {whatIBuild.map((item) => (
              <motion.div
                key={item.title}
                className="what-i-build__item"
                variants={reduceMotion ? undefined : itemVariants}
              >
                <dt>{item.title}</dt>
                <dd>{item.description}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}

export default About
