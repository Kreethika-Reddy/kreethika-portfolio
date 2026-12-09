import { motion } from 'framer-motion'
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Network,
  ScanEye,
  Server,
  Sparkles,
} from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/skills'
import { fadeUpVariant, staggerContainerVariant, viewportConfig } from '../utils/motion'
import SectionHeading from './SectionHeading'

const ICON_MAP = {
  Code2,
  BrainCircuit,
  Network,
  ScanEye,
  Sparkles,
  BarChart3,
  Server,
  Cloud,
  Database,
}

export default function Skills() {
  return (
    <section id="skills" className="section-spacing border-b border-border bg-canvas">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Frameworks &amp; AI/ML Capabilities"
          subtitle="Organized across machine learning, deep learning, computer vision, generative AI, backend APIs, and cloud infrastructure."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainerVariant}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.icon] || Code2
            return (
              <motion.article
                key={category.id}
                variants={fadeUpVariant}
                className="surface-card-interactive flex flex-col p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="tech-badge">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
