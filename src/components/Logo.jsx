// Custom "FT" monogram for Franzyn Tan.
// The F and T share a single top bar (a ligature), set in a gold badge with
// a thin inner frame — a nod to architectural proportion. Self-contained SVG,
// so it stays crisp at any size and is reused for nav, footer, and favicon.
export default function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Franzyn Tan"
    >
      <rect x="2" y="2" width="96" height="96" rx="24" fill="#c39433" />
      {/* architectural inner frame */}
      <rect
        x="11"
        y="11"
        width="78"
        height="78"
        rx="16"
        fill="none"
        stroke="#6d1116"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      {/* FT ligature */}
      <g
        stroke="#6d1116"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M37 31 V72" />
        <path d="M37 31 H67" />
        <path d="M37 51 H56" />
        <path d="M57 31 V72" />
      </g>
    </svg>
  )
}
