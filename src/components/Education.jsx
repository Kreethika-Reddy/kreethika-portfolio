import { motion } from 'framer-motion'
import { Calendar, GraduationCap } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { fadeUpVariant, viewportConfig } from '../utils/motion'
import SectionHeading from './SectionHeading'

export default function Education() {
  const { education } = PROFILE

  return (
    <section id="education" className="section-spacing border-b border-border bg-canvas">
      <div className="section-container">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={fadeUpVariant}
          className="mt-10"
        >
          <div className="relative pl-6 sm:pl-8 before:absolute before:left-2 before:top-3 before:bottom-3 before:w-px before:bg-border-strong">
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-surface"
            />

            <article className="surface-card-interactive p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {education.institution}
                    </h3>
                    <p className="mt-1 text-base font-medium text-ink-secondary">
                      {education.degree}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>{education.period}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 self-start rounded-2xl border border-accent-border bg-accent-soft px-4 py-2.5 text-left sm:text-right">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent-hover">
                    CGPA
                  </p>
                  <p className="font-display text-2xl font-bold text-ink">
                    {education.cgpa}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
