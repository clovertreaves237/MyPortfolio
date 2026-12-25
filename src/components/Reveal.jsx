import { motion } from 'motion/react'

// Fades its children up gently the first time they scroll into view.
// With "reduce motion" turned on, MotionConfig in App.jsx removes the movement.
export default function Reveal({ children, delay = 0, as = 'div', className = '' }) {
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
