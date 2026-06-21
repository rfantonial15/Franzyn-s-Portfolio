import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  // Close on Escape + focus the close button on open
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close project"
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-ink/80 backdrop-blur-md"
          />

          {/* Panel */}
          <motion.div
            className="relative z-10 my-4 w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink text-cream"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Close */}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-ink/60 text-cream backdrop-blur transition-colors hover:bg-terra"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            {/* Hero image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img src={project.cover} alt={project.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex flex-wrap gap-2">
                  {project.categories.map((c) => (
                    <span key={c} className="rounded-full bg-cream/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-cream backdrop-blur">
                      {c}
                    </span>
                  ))}
                </div>
                <h2 id="project-modal-title" className="mt-3 font-display text-3xl text-cream sm:text-4xl">
                  {project.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Meta row */}
              <dl className="grid grid-cols-2 gap-4 border-b border-current/10 pb-6 sm:grid-cols-4">
                {[
                  ['Client', project.client],
                  ['Role', project.role],
                  ['Year', project.year],
                  ['Discipline', project.categories[0]],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                      {k}
                    </dt>
                    <dd className="mt-1 text-sm font-medium">{v}</dd>
                  </div>
                ))}
              </dl>

              {/* Description */}
              <div className="grid gap-8 py-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  <h3 className="eyebrow">Overview</h3>
                  <p className="mt-4 max-w-prose leading-relaxed text-stone-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span key={t} className="rounded-full border border-current/15 px-3 py-1 text-xs text-stone-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results / metrics */}
                <div>
                  <h3 className="eyebrow">Highlights</h3>
                  <div className="mt-4 space-y-4">
                    {project.results.map((r) => (
                      <div key={r.label} className="rounded-xl border border-current/10 p-4">
                        <div className="font-display text-3xl text-terra">{r.value}</div>
                        <div className="mt-1 text-xs text-stone-500">{r.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h3 className="eyebrow">Gallery</h3>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.gallery.map((src, i) => (
                    <motion.div
                      key={src}
                      className="overflow-hidden rounded-xl"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                    >
                      <img
                        src={src}
                        alt={`${project.title} — view ${i + 1}`}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
