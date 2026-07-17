import { forwardRef } from 'react'
import { motion } from 'framer-motion'

// A masonry tile. The parent uses CSS columns; each card avoids breaking.
// forwardRef is required: AnimatePresence mode="popLayout" measures exiting
// cards via ref — without it, filter transitions freeze mid-animation.
const ProjectCard = forwardRef(function ProjectCard({ project, onOpen, index }, ref) {
  return (
    <motion.button
      ref={ref}
      type="button"
      layout
      onClick={() => onOpen(project)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group mb-6 block w-full break-inside-avoid overflow-hidden rounded-2xl text-left focus-visible:ring-2 focus-visible:ring-terra"
      aria-label={`Open project: ${project.title}`}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
        />

        {/* Gradient + content overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-90" />

        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <span
                key={c}
                className="rounded-full bg-cream/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-cream backdrop-blur"
              >
                {c}
              </span>
            ))}
          </div>
          <h3 className="mt-3 font-display text-xl leading-tight text-cream">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-cream/70">
            {project.blurb}
          </p>

          <span className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-terra-glow">
            View project
            <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </span>
        </div>

        {/* Corner accent line — architectural touch */}
        <span className="absolute right-4 top-4 h-8 w-8 rounded-tr-lg border-r border-t border-cream/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    </motion.button>
  )
})

export default ProjectCard
