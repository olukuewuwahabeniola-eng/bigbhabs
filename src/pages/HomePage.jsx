import Hero from '../components/Hero'
import ProjectPreviews from '../components/ProjectPreviews'
import Stats from '../components/Stats'
import About from '../components/About'
import Projects from '../components/Projects'
import { usePageMeta } from '../hooks/usePageMeta'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function HomePage() {
  const location = useLocation()

  usePageMeta({
    title: 'BIGBHABS | Web Developer Portfolio',
    description:
      'BIGBHABS — premium personal portfolio of a full-stack web developer crafting polished digital experiences.',
  })

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash, location.pathname])

  return (
    <>
      <Hero />
      <ProjectPreviews />
      <Stats />
      <About />
      <Projects />
    </>
  )
}

export default HomePage
