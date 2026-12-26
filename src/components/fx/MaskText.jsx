import { motion } from 'motion/react'
import { isPrerendering } from '../../lib/routes'

// Text slides up from behind an invisible edge the first time it scrolls into view.
export default function MaskText({ children, as = 'span', className = '', delay = 0 }) {
  const Tag = as
  if (isPrerendering) return <Tag className={className}>{children}</Tag>
  return (
    <Tag className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '0px 0px -60px 0px' }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </Tag>
  )
}
