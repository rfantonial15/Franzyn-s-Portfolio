import Reveal from '../components/Reveal.jsx'
import Dots from '../components/Dots.jsx'
import Photo from '../components/Photo.jsx'
import { site } from '../data/site.js'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-cream text-ink">
      <div className="section py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text — with a wine rule on the left, like the slide */}
          <div className="relative pl-6 sm:pl-8">
            <span className="absolute left-0 top-1 h-[88%] w-px bg-wine/50" />

            <Reveal as="h2" className="display text-5xl text-wine sm:text-6xl lg:text-7xl">
              About Me
            </Reveal>

            <Reveal as="p" delay={0.05} className="mt-8 max-w-prose leading-relaxed text-ink/85">
              I’m an Architecture student with a passion for social media
              management and graphic design. I help businesses and brands build
              a strong online presence through creative content, strategic
              planning, and visually appealing designs.
            </Reveal>

            <Reveal as="p" delay={0.1} className="mt-5 max-w-prose leading-relaxed text-ink/85">
              From managing social media pages to creating engaging graphics, I
              focus on helping brands grow, connect with their audience, and
              develop a unique personality that stands out.
            </Reveal>

            <Reveal delay={0.15} className="mt-10 flex items-center gap-6 text-wine">
              <Dots />
              <span className="font-display text-sm italic text-ink/70">
                {site.location}
              </span>
            </Reveal>
          </div>

          {/* Photo */}
          <Reveal delay={0.1} className="relative">
            <div className="relative overflow-hidden rounded-sm">
              {/* Replace with your real photo → /public/photos/about.jpg */}
              <Photo
                src="/photos/about.jpg"
                fallback="/photos/placeholder.svg"
                alt={`${site.fullName} — about`}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <span className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 rounded-tr-sm border-r-2 border-t-2 border-wine" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
