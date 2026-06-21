import { site } from '../data/site.js'

function DocIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  )
}

// "View résumé" opens the ATS PDF in a new tab (viewable in-browser).
// A separate download icon-link forces a download.
export default function ResumeButton({ variant = 'ghost', className = '' }) {
  const base = variant === 'primary' ? 'btn-primary' : 'btn-ghost'
  return (
    <span className="inline-flex items-stretch gap-2">
      <a
        href={site.resumeUrl}
        target="_blank"
        rel="noreferrer"
        className={`${base} ${className}`}
      >
        <DocIcon /> View résumé
      </a>
      <a
        href={site.resumeUrl}
        download
        aria-label="Download résumé (PDF)"
        title="Download résumé (PDF)"
        className={`${base} ${className} !px-3.5`}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
        </svg>
      </a>
    </span>
  )
}
