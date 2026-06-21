import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { skillGroups, tools } from '../data/skills.js'

function CheckIcon() {
  return (
    <svg className="mt-1 h-4 w-4 shrink-0 text-terra" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-ink py-24 text-cream sm:py-32">
      <div className="section">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills across three disciplines"
          lead="Social media, graphic design, and architecture — one consistent standard of craft, plus the software I use to get there."
        />

        {/* Discipline columns */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-current/10 bg-current/10 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal
              key={group.key}
              delay={i * 0.08}
              className="surface flex flex-col gap-6 p-8"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl">{group.title}</h3>
                <span className="font-mono text-xs text-stone-500">
                  {group.index}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-stone-400">
                {group.blurb}
              </p>
              <ul className="mt-2 space-y-3">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-sm">
                    <CheckIcon />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Tools grid */}
        <div className="mt-12">
          <Reveal as="h3" className="font-mono text-xs uppercase tracking-widest text-stone-500">
            Tools of the trade
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {tools.map((tool, i) => (
              <Reveal
                key={tool}
                as="span"
                delay={(i % 8) * 0.04}
                className="rounded-xl border border-current/10 px-4 py-2.5 text-sm transition-colors hover:border-terra hover:text-terra"
              >
                {tool}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
