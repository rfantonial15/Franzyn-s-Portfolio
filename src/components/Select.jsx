import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// A fully themed, accessible dropdown that replaces the native <select>
// (whose option list and OS-blue highlight can't be styled to match).
// Emits a native-like event: onChange({ target: { name, value } }).
export default function Select({ id, name, value, onChange, options }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(() => Math.max(0, options.indexOf(value)))
  const rootRef = useRef(null)
  const listId = useId()

  // Close on outside click
  useEffect(() => {
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const choose = (opt) => {
    onChange({ target: { name, value: opt } })
    setOpen(false)
  }

  const onKeyDown = (e) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) e.preventDefault()
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      setActive(Math.max(0, options.indexOf(value)))
      return setOpen(true)
    }
    if (e.key === 'Escape') return setOpen(false)
    if (e.key === 'ArrowDown') setActive((i) => Math.min(options.length - 1, i + 1))
    if (e.key === 'ArrowUp') setActive((i) => Math.max(0, i - 1))
    if ((e.key === 'Enter' || e.key === ' ') && open) choose(options[active])
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-cream/20 bg-cream/[0.05] px-4 py-3.5 text-left text-sm text-cream transition-colors hover:border-cream/40 focus:border-terra focus:outline-none focus:ring-1 focus:ring-terra/40"
      >
        <span>{value}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-cream/60 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-cream/15 bg-wine-deep p-1.5 shadow-2xl shadow-black/40"
          >
            {options.map((opt, i) => {
              const selected = opt === value
              const highlighted = i === active
              return (
                <li
                  key={opt}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(opt)}
                  className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    highlighted ? 'bg-cream/10 text-cream' : 'text-cream/70'
                  }`}
                >
                  <span className={selected ? 'text-terra-glow' : undefined}>{opt}</span>
                  {selected && (
                    <svg className="h-4 w-4 text-terra-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
