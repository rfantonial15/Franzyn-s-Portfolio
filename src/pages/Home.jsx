import { motion } from 'framer-motion'
import Hero from '../sections/Hero.jsx'
import About from '../sections/About.jsx'
import Skills from '../sections/Skills.jsx'
import Work from '../sections/Work.jsx'
import Experience from '../sections/Experience.jsx'
import Education from '../sections/Education.jsx'
import Contact from '../sections/Contact.jsx'

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <About />
      <Skills />
      <Work />
      <Experience />
      <Education />
      <Contact />
    </motion.main>
  )
}
