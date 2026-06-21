import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectModal from '../components/ProjectModal.jsx'
import { projects, categories } from '../data/projects.js'

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const filtered = useMemo(() => {
    if (filter === 'All') return projects
    return projects.filter((p) => p.categories.includes(filter))
  }, [filter])

  const totalPieces = useMemo(
    () => projects.reduce((sum, p) => sum + p.gallery.length, 0),
    [],
  )

  return (
    <section id="work" className="scroll-mt-24 bg-cream py-24 text-ink sm:py-32">
      <div className="section">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work"
          lead="A selection of real client and personal work — social media, posters, typography, photo manipulation, editorial, and menus. Tap any project to view the full set."
        />
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <span className="font-display text-5xl italic text-terra">{projects.length}</span>
          <span className="max-w-[7rem] text-xs leading-snug text-stone-500">
            projects · {totalPieces} pieces in total
          </span>
        </div>
      </div>

      {/* Filter bar */}
      <div className="mt-14 flex flex-col gap-5 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={isActive}
                className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? 'border-terra text-cream'
                    : 'border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 z-0 rounded-full bg-terra"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>
        <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-stone-500">
          Showing {filtered.length} of {projects.length}
        </span>
      </div>

      {/* Masonry grid (CSS columns) */}
      <LayoutGroup>
        <motion.div layout className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setActive}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-stone-500">No projects in this category yet.</p>
      )}

      <ProjectModal project={active} onClose={() => setActive(null)} />
      </div>
    </section>
  )
}
