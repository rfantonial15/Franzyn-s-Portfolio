import Reveal from './Reveal.jsx'

// Consistent section header: an eyebrow label + large display title,
// with an optional lead paragraph.
export default function SectionHeading({ eyebrow, title, lead, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start'
  return (
    <div className={`flex flex-col gap-5 ${alignment}`}>
      {eyebrow && (
        <Reveal as="span" className="eyebrow">
          {eyebrow}
        </Reveal>
      )}
      <Reveal
        as="h2"
        delay={0.05}
        className="display text-balance text-4xl sm:text-5xl lg:text-6xl"
      >
        {title}
      </Reveal>
      {lead && (
        <Reveal
          as="p"
          delay={0.1}
          className="max-w-prose text-balance text-base leading-relaxed text-stone-400 sm:text-lg"
        >
          {lead}
        </Reveal>
      )}
    </div>
  )
}
