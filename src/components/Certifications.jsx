import { motion } from 'framer-motion'
import { Award, Trophy } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { fadeUpVariant, staggerContainerVariant, viewportConfig } from '../utils/motion'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" className="section-spacing border-b border-border bg-surface">
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications &amp; Achievements"
          title="Credentials &amp; Academic Recognition"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainerVariant}
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          {/* Certification Card */}
          <motion.article
            variants={fadeUpVariant}
            className="surface-card-interactive flex items-start gap-4 p-6 sm:p-7"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-blue-soft text-slate-blue">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-blue">
                Certification
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">
                AWS Certified Cloud Practitioner
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Validated foundational cloud computing knowledge across AWS core services,
                security, architecture, and cloud deployment concepts.
              </p>
            </div>
          </motion.article>

          {/* Achievement Card */}
          <motion.article
            variants={fadeUpVariant}
            className="surface-card-interactive flex items-start gap-4 p-6 sm:p-7"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                Achievement
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">
                Ranked 4th in AIML Department
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Recognized among the top academic performers in the Artificial Intelligence &amp;
                Machine Learning department at {PROFILE.education.institution}.
              </p>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  )
}
