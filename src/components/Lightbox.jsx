import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Fullscreen image viewer layered above the project modal.
// object-contain on a dim backdrop → portrait and landscape both fit, no crop.
// Prev/next arrows sit right beside the image; keyboard (←/→/Esc), touch-swipe, counter.
export default function Lightbox({ images = [], index, onClose, setIndex }) {
  const open = index !== null && index >= 0
  const total = images.length
  const go = (dir) => setIndex((i) => (i + dir + total) % total)
  const touchX = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, total])

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (dx < -50) go(1)
    else if (dx > 50) go(-1)
    touchX.current = null
  }

  const navBtn =
    'z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur transition-colors hover:bg-terra'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close image viewer"
            onClick={onClose}
            className="absolute inset-0 cursor-zoom-out bg-ink/95 backdrop-blur-md"
          />

          {/* Close (screen corner) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur transition-colors hover:bg-terra"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* Row: prev · image · next — arrows hug the image */}
          <div className="relative z-[5] flex w-full items-center justify-center gap-2 sm:gap-4">
            {total > 1 && (
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={navBtn}>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15 6-6 6 6 6" />
                </svg>
              </button>
            )}

            <motion.img
              key={index}
              src={images[index]}
              alt={`Image ${index + 1} of ${total}`}
              className="max-h-[86vh] w-auto min-w-0 max-w-full select-none rounded-lg object-contain shadow-2xl shadow-black/50"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              draggable={false}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              onClick={(e) => e.stopPropagation()}
            />

            {total > 1 && (
              <button type="button" onClick={() => go(1)} aria-label="Next image" className={navBtn}>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 6 6 6-6 6" />
                </svg>
              </button>
            )}
          </div>

          {/* Counter */}
          {total > 1 && (
            <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full bg-cream/10 px-4 py-1.5 font-mono text-xs text-cream backdrop-blur">
              {index + 1} / {total}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
