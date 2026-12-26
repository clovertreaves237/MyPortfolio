import { motion } from 'motion/react'
import { isPrerendering } from '../lib/routes'

// Fades its children up gently the first time they scroll into view.
// With "reduce motion" turned on, MotionConfig in App.jsx removes the movement.
// While pages are pre-rendered to static HTML, content is shown fully visible.
export default function Reveal({ children, delay = 0, as = 'div', className = '', style }) {
  if (isPrerendering) {
    const Tag = as
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    )
  }
  const Component = motion[as]
  return (
    <Component
      className={className}
      style={style}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  )
}
