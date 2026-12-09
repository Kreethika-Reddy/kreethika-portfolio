import { motion } from 'framer-motion'
import { Cpu, Layers, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { fadeUpVariant, staggerContainerVariant, viewportConfig } from '../utils/motion'
import SectionHeading from './SectionHeading'

const pillars = [
  {
    icon: Cpu,
    title: 'Machine Learning & Deep Learning',
    description:
      'Strong foundation in supervised and ensemble learning, neural architectures (CNN, RNN, LSTM), transfer learning, and model evaluation.',
  },
  {
    icon: Sparkles,
    title: 'LLMs, RAG & AI Agents',
    description:
      'Focused on building grounded Generative AI systems using semantic embeddings, vector search, LangChain, and LangGraph workflows.',
  },
  {
    icon: Layers,
    title: 'Practical End-to-End Delivery',
    description:
      'Experience pairing AI models with FastAPI backends, React interfaces, and serverless AWS services to solve real-world problems.',
  },
]

export default function About() {
  return (
    <section id="about" className="section-spacing border-b border-border bg-surface">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Grounded in Computer Science. Focused on Applied AI."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Introduction */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUpVariant}
            className="lg:col-span-7 space-y-4 text-base leading-relaxed text-ink-secondary"
          >
            <p>
              I am pursuing a Bachelor of Technology in Computer Science and Engineering at{' '}
              <span className="font-medium text-ink">{PROFILE.education.institution}</span>{' '}
              (CGPA: <span className="font-medium text-ink">{PROFILE.education.cgpa}</span>), where I
              have built a strong foundation in algorithms, software design, and data-driven
              problem solving.
            </p>
            <p>
              My primary interest lies in Artificial Intelligence and Machine Learning—combining
              core Machine Learning and Deep Learning techniques with modern Generative AI
              ecosystems. I enjoy working with Large Language Models (LLMs), Retrieval-Augmented
              Generation (RAG), vector databases, and AI Agents to build systems that deliver
              accurate, context-aware outputs.
            </p>
            <p>
              Through hands-on projects spanning healthcare knowledge retrieval, multi-agent AI
              data analysis, smart agriculture assistance with computer vision, and serverless AWS
              image analysis, I focus on translating AI concepts into practical applications while
              continuously learning and refining my engineering craft.
            </p>
          </motion.div>

          {/* Engineering Pillars */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainerVariant}
            className="lg:col-span-5 grid gap-4"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUpVariant}
                  className="rounded-2xl border border-border bg-canvas p-5 transition-colors hover:border-border-strong"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
