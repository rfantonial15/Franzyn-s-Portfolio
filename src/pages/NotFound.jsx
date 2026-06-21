import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid min-h-screen place-items-center px-6"
    >
      <div className="text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="display mt-6 text-6xl sm:text-8xl">
          Off the <span className="italic text-terra">grid.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-stone-400">
          This page doesn’t exist — or it’s still on the drawing board. Let’s get
          you back to solid ground.
        </p>
        <Link to="/" className="btn-primary mt-10">
          Back home
        </Link>
      </div>
    </motion.main>
  )
}
