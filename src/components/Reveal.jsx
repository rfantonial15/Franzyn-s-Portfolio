import { motion } from 'framer-motion'

// A small scroll-reveal wrapper used across sections for a consistent,
// tasteful fade-up. Respects reduced-motion automatically via Framer.
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  as = 'div',
  className = '',
  once = true,
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}
