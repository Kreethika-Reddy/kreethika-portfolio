import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { fadeUpVariant, staggerContainerVariant, viewportConfig } from '../utils/motion'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  return (
    <section id="contact" className="section-spacing bg-canvas">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s Connect"
          subtitle="Open to entry-level roles, internships, and collaborative projects in AI/ML, Generative AI, and Software Engineering."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainerVariant}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {/* Email Card */}
          <motion.div
            variants={fadeUpVariant}
            className="surface-card-interactive flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-status-success" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block text-sm font-semibold text-ink no-underline hover:text-accent break-all"
              >
                {PROFILE.email}
              </a>
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-hover no-underline hover:underline"
            >
              <span>Send an email</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.a
            variants={fadeUpVariant}
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card-interactive flex flex-col justify-between p-6 text-ink no-underline"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-blue-soft text-slate-blue">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </div>

              <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                LinkedIn
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {PROFILE.name}
              </p>
            </div>

            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-blue">
              Connect on LinkedIn &rarr;
            </span>
          </motion.a>

          {/* GitHub Card */}
          <motion.a
            variants={fadeUpVariant}
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card-interactive flex flex-col justify-between p-6 text-ink no-underline sm:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-ink">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </div>

              <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                GitHub
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                @Kreethika-Reddy
              </p>
            </div>

            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
              View repositories &rarr;
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
