import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/portfolio'
import ProjectCard from './ProjectCard'
import './Projects.css'

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

function Projects() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="projects section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container projects__inner">
        <motion.h2
          id="projects-heading"
          className="projects__heading"
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={{ once: true, amount: 0.6 }}
          variants={reduceMotion ? undefined : headingVariants}
        >
          Here&apos;s what I&apos;ve been working on.
        </motion.h2>

        <motion.div
          className="projects__grid"
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={{ once: true, amount: 0.15 }}
          variants={reduceMotion ? undefined : gridVariants}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={reduceMotion ? undefined : cardVariants}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
