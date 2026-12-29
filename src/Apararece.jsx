import { motion, MotionConfig } from 'motion/react'

const Aparece = ({ children, orden = 0 }) => {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="grid"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: orden * 0.15 }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}

export default Aparece