import Reveal from '../components/Reveal.jsx'
import Dots from '../components/Dots.jsx'
import Photo from '../components/Photo.jsx'
import { education } from '../data/experience.js'
import { site } from '../data/site.js'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-cream/10 bg-ink text-cream">
      <div className="section py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading + entries */}
          <div className="lg:col-span-7">
            <Reveal as="h2" className="display text-5xl sm:text-6xl lg:text-7xl">
              Education
            </Reveal>

            <div className="mt-12 space-y-10">
              {education.map((ed, i) => (
                <Reveal key={ed.degree} delay={i * 0.08}>
                  <article className="relative pl-6">
                    <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full bg-terra" />
                    <h3 className="font-sans text-base font-bold uppercase tracking-wide sm:text-lg">
                      {ed.degree}
                    </h3>
                    {ed.school && (
                      <p className="mt-1 font-display text-sm italic text-terra">
                        {ed.school}
                      </p>
                    )}
                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-cream/75">
                      {ed.note}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Languages */}
            <Reveal delay={0.18} className="mt-12">
              <h3 className="font-mono text-xs uppercase tracking-widest text-terra">
                Languages
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {site.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-cream/15 px-4 py-2 text-sm text-cream/85"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24} className="mt-12 text-cream/80">
              <Dots />
            </Reveal>
          </div>

          {/* Photo */}
          <Reveal delay={0.1} className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm">
              {/* Replace with your real photo → /public/photos/education.jpg */}
              <Photo
                src="/photos/education.jpg"
                fallback="/photos/placeholder.svg"
                alt={`${site.fullName} — education`}
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute inset-0 ring-1 ring-inset ring-cream/15" />
            </div>
            <span className="pointer-events-none absolute -left-3 -top-3 h-16 w-16 rounded-tl-sm border-l-2 border-t-2 border-cream/60" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
