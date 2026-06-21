// The recurring "• • •" motif from the Canva theme.
// Uses currentColor so it reads correctly on wine and cream alike.
export default function Dots({ className = '', size = 'md' }) {
  const dot =
    size === 'sm' ? 'h-1.5 w-1.5' : size === 'lg' ? 'h-3 w-3' : 'h-2.5 w-2.5'
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-hidden>
      <span className={`${dot} rounded-full bg-current`} />
      <span className={`${dot} rounded-full bg-current`} />
      <span className={`${dot} rounded-full bg-current`} />
    </span>
  )
}
