import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDownRight, Mail } from 'lucide-react'
import { heroContent, socialLinks } from '../data/portfolio'
import './Hero.css'

function GithubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.75V20.25h3.19V8.5ZM5.34 3.75a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7ZM20.25 20.25h-3.18v-5.72c0-1.36-.02-3.11-1.9-3.11-1.9 0-2.19 1.48-2.19 3.01v5.82H9.8V8.5h3.05v1.6h.04c.42-.8 1.46-1.65 3.01-1.65 3.22 0 3.81 2.12 3.81 4.88v6.92Z" />
    </svg>
  )
}

function XIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 3h-2.2l-3.5 4.4L8.1 3H3.8l5.4 7.1L3.5 21h2.2l3.9-4.9L13.9 21h4.3l-5.7-7.5L17.5 3Z" />
    </svg>
  )
}

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  mail: Mail,
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

function Hero() {
  const { brand, role, headline, description, primaryCta, secondaryCta } =
    heroContent

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero__atmosphere" aria-hidden="true" />

      <div className="hero__content container">
        <motion.p
          className="hero__brand"
          custom={0.05}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {brand}
        </motion.p>

        <motion.p
          className="eyebrow hero__role"
          custom={0.12}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {role}
        </motion.p>

        <motion.h1
          id="hero-heading"
          className="hero__headline"
          custom={0.2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {headline}
        </motion.h1>

        <motion.p
          className="hero__description lead"
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          {description}
        </motion.p>

        <motion.div
          className="hero__actions"
          custom={0.4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <Link className="btn btn--primary" to={primaryCta.href}>
            {primaryCta.label}
            <ArrowDownRight size={18} strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link className="btn btn--ghost" to={secondaryCta.href}>
            {secondaryCta.label}
          </Link>
        </motion.div>

        <motion.ul
          className="hero__socials"
          custom={0.5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          aria-label="Social links"
        >
          {socialLinks.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-label={item.label}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    item.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  <Icon size={20} strokeWidth={1.75} />
                </a>
              </li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

export default Hero
