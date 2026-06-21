import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { experience } from '../data/experience.js'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-ink py-24 text-cream sm:py-32">
      <div className="section">
        <SectionHeading
          eyebrow="Experience"
          title="A track record, line by line"
          lead="Roles where strategy, design, and delivery came together."
        />

        <div className="mt-16">
          {experience.map((job, i) => (
            <Reveal key={job.company + i} delay={i * 0.05}>
              <div className="group grid gap-6 border-t border-current/10 py-10 md:grid-cols-12 md:gap-10">
                {/* Period */}
                <div className="md:col-span-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-stone-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-terra" />
                    {job.period}
                  </span>
                  <p className="mt-3 text-xs text-stone-500">{job.type}</p>
                </div>

                {/* Role + company */}
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl leading-tight transition-colors group-hover:text-terra">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm text-stone-400">{job.company}</p>
                </div>

                {/* Detail */}
                <ul className="space-y-2.5 md:col-span-5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-stone-400">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terra" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-current/10" />
        </div>
      </div>
    </section>
  )
}
