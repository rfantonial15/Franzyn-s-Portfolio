// Image with a graceful fallback. Point `src` at your real photo in
// /public/photos; if it isn't there yet, `fallback` shows instead so the
// layout never breaks. See README → "Use your exact photos".
export default function Photo({ src, fallback, alt, className = '', ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        if (fallback && e.currentTarget.src !== fallback) {
          e.currentTarget.src = fallback
        }
      }}
      {...rest}
    />
  )
}
