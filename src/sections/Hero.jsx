import { motion } from 'framer-motion'
import { site } from '../data/site.js'
import Dots from '../components/Dots.jsx'
import Photo from '../components/Photo.jsx'
import ResumeButton from '../components/ResumeButton.jsx'

const ease = [0.16, 1, 0.3, 1]

export default function Hero() {
  return (
    <section id="home" className="relative bg-ink text-cream">
      <div className="section pt-24 sm:pt-28">
        {/* Framed cover — mirrors the Canva title slide */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="relative rounded-sm border border-cream/40 p-3 sm:p-4"
        >
          {/* corner ticks */}
          <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l border-t border-cream/60" />
          <span className="pointer-events-none absolute right-2 top-2 h-5 w-5 border-r border-t border-cream/60" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b border-l border-cream/60" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b border-r border-cream/60" />

          <div className="rounded-sm border border-cream/25">
            {/* Top label bar */}
            <div className="grid grid-cols-3 items-center divide-x divide-cream/25 border-b border-cream/25 text-center">
              <span className="px-2 py-3 font-sans text-[10px] uppercase tracking-widest text-cream/80 sm:py-4 sm:text-xs">
                {site.roles[0]}
              </span>
              <span className="px-2 py-3 font-sans text-[10px] font-bold uppercase tracking-widest sm:py-4 sm:text-sm">
                {site.year}
              </span>
              <span className="px-2 py-3 font-sans text-[10px] uppercase tracking-widest text-cream/80 sm:py-4 sm:text-xs">
                {site.roles[1]}
              </span>
            </div>

            {/* Hero wordmark */}
            <div className="px-6 py-14 text-center sm:py-20">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15, ease }}
                className="leading-none"
              >
                <span className="script block text-[5.5rem] leading-[0.8] sm:text-[8rem] lg:text-[11rem]">
                  Creative
                </span>
                <span className="mt-1 block font-display text-3xl font-bold italic uppercase tracking-[0.18em] sm:text-5xl lg:text-6xl">
                  Portfolio
                </span>
              </motion.h1>
            </div>

            {/* Bottom credit bar */}
            <div className="grid grid-cols-1 items-center gap-4 border-t border-cream/25 px-6 py-5 sm:grid-cols-3">
              <div className="text-center sm:text-left">
                <p className="font-sans text-[10px] uppercase tracking-widest text-cream/70">
                  Presented by
                </p>
                <p className="mt-1 font-sans text-sm font-bold uppercase tracking-widest">
                  {site.fullName}
                </p>
              </div>
              <div className="flex justify-center text-cream/80">
                <Dots size="sm" />
              </div>
              <div className="text-center sm:text-right">
                <p className="font-sans text-[10px] uppercase tracking-widest text-cream/70">
                  Website
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline mt-1 inline-block font-sans text-sm font-bold uppercase tracking-wider"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cover photo band + intro */}
        <div className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-sm">
              {/* Replace with your real cover photo → /public/photos/cover.jpg */}
              <Photo
                src="/photos/cover.jpg"
                fallback="/photos/placeholder.svg"
                alt={`${site.fullName} — cover`}
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
              />
              <span className="absolute inset-0 ring-1 ring-inset ring-cream/15" />
              {/* architectural corner accent */}
              <span className="pointer-events-none absolute bottom-3 right-3 h-10 w-10 rounded-br-sm border-b border-r border-cream/40" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">Introduction</span>

            <p className="mt-6 font-display text-2xl italic leading-snug sm:text-[1.75rem] lg:text-3xl">
              I’m {site.name.split(' ')[0]} — designing content and brands with
              the proportion and structure of good architecture.
            </p>

            <ul className="mt-7 flex flex-col gap-2.5 border-l border-cream/15 pl-5">
              {site.roles.map((role) => (
                <li key={role} className="flex items-center gap-3 text-sm text-cream/75">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-terra" />
                  {role}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="btn-primary">
                View selected work
              </a>
              <ResumeButton className="border-cream/40 text-cream hover:border-terra hover:text-terra" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
