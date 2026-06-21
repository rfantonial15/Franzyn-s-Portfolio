import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { site, navLinks, socials } from '../data/site.js'
import SocialIcon from './SocialIcon.jsx'
import Logo from './Logo.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-50 transition-all duration-500 ease-out-expo ${
          scrolled
            ? 'border-b border-black/5 bg-cream/70 backdrop-blur-xl dark:border-white/5 dark:bg-ink/70'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="section flex h-16 items-center justify-between sm:h-20">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group relative z-50 flex items-center gap-2 font-display text-xl tracking-tight"
            aria-label={`${site.name} — home`}
          >
            <Logo className="h-9 w-9" />
            <span>{site.name}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="link-underline font-mono text-xs uppercase tracking-widest text-stone-400 transition-colors hover:text-current"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <a href="#contact" className="btn-primary hidden md:inline-flex">
              Let’s talk
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              className="relative z-50 grid h-10 w-10 place-items-center rounded-full border border-stone-600/50 md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <div className="flex flex-col items-center justify-center gap-1.5">
                <motion.span
                  className="block h-px w-5 bg-current"
                  animate={open ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
                />
                <motion.span
                  className="block h-px w-5 bg-current"
                  animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
                />
              </div>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-20 text-cream md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* faint structural grid for depth */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }}
            />

            {site.available && (
              <motion.span
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cream/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-cream/70"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terra" />
                Available for work
              </motion.span>
            )}

            <nav className="flex-1">
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-white/10 py-[15px]"
                    >
                      <span className="font-display text-[2rem] italic leading-none transition-colors duration-300 group-hover:text-terra group-active:text-terra">
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-terra/80">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Footer: contact + socials + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 border-t border-white/10 pt-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                Get in touch
              </p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-3 block font-display text-lg italic"
              >
                {site.email}
              </a>
              <p className="mt-1 text-sm text-stone-400">{site.location}</p>

              <div className="mt-5 flex gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-terra hover:text-terra"
                  >
                    <SocialIcon name={s.label} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-7 w-full"
              >
                Let’s talk
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
