import { motion as Motion } from 'framer-motion'

const variant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function Reveal({ children, className = '', delay = 0, amount = 0.25 }) {
  return (
    <Motion.div
      className={className}
      variants={variant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Motion.div>
  )
}

export default Reveal
