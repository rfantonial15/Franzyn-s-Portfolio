import { site, socials, navLinks } from '../data/site.js'
import Logo from './Logo.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-current/10">
      <div className="section py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="flex items-center gap-2.5 font-display text-2xl">
              <Logo className="h-9 w-9" />
              {site.name}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              {site.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-stone-500">
                Menu
              </h3>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="link-underline text-sm text-stone-400 hover:text-current">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-stone-500">
                Social
              </h3>
              <ul className="mt-4 space-y-2.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline text-sm text-stone-400 hover:text-current"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs uppercase tracking-widest text-stone-500">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={`mailto:${site.email}`} className="link-underline text-sm text-stone-400 hover:text-current">
                    {site.email}
                  </a>
                </li>
                <li className="text-sm text-stone-400">{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-current/10 pt-8 text-xs text-stone-500 sm:flex-row">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-widest">
            Designed &amp; built with intent
          </p>
        </div>
      </div>
    </footer>
  )
}
