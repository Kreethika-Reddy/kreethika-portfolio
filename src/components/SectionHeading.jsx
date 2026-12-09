import { motion } from 'framer-motion'
import { fadeUpVariant, viewportConfig } from '../utils/motion'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={fadeUpVariant}
      className={`flex flex-col ${alignmentClass}`}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  )
}
