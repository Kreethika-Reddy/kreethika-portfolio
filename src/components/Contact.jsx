import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, Check, Copy, ExternalLink, Info, Mail, Send } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { fadeUpVariant, viewportConfig } from '../utils/motion'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import SectionHeading from './SectionHeading'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [validatedDraft, setValidatedDraft] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (validatedDraft) {
      setValidatedDraft(null)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setValidatedDraft(null)
      return
    }

    setErrors({})
    setValidatedDraft({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const mailtoHref = validatedDraft
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(validatedDraft.subject)}&body=${encodeURIComponent(
        `From: ${validatedDraft.name} (${validatedDraft.email})\n\n${validatedDraft.message}`,
      )}`
    : `mailto:${PROFILE.email}`

  return (
    <section id="contact" className="section-spacing bg-canvas">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s Connect"
          subtitle="Open to entry-level roles, internships, and collaborative projects in AI/ML, Generative AI, and Software Engineering."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUpVariant}
            className="lg:col-span-5 space-y-4"
          >
            <div className="surface-card p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-ink">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Feel free to reach out directly via email or connect through LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="rounded-xl border border-border bg-canvas p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-ink-secondary transition-colors hover:bg-accent-soft hover:text-accent-hover cursor-pointer"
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
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-ink no-underline hover:text-accent break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-border bg-canvas p-4 text-ink no-underline transition-colors hover:border-accent-border hover:bg-accent-soft/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-blue-soft text-slate-blue">
                      <LinkedInIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">LinkedIn</p>
                      <p className="text-xs text-ink-muted">Chilukuri Kreethika</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-border bg-canvas p-4 text-ink no-underline transition-colors hover:border-accent-border hover:bg-accent-soft/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-muted text-ink">
                      <GitHubIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">GitHub</p>
                      <p className="text-xs text-ink-muted">@Kreethika-Reddy</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeUpVariant}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card p-6 sm:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                      errors.name ? 'border-red-400' : 'border-border-strong focus:border-accent'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                      errors.email ? 'border-red-400' : 'border-border-strong focus:border-accent'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-ink"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Opportunity, collaboration, or inquiry"
                  className={`mt-1.5 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                    errors.subject ? 'border-red-400' : 'border-border-strong focus:border-accent'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className={`mt-1.5 w-full resize-y rounded-xl border bg-canvas px-3.5 py-2.5 text-base sm:text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:bg-surface ${
                    errors.message ? 'border-red-400' : 'border-border-strong focus:border-accent'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest static-frontend delivery notice after validation */}
              {validatedDraft && (
                <div
                  role="status"
                  className="rounded-xl border border-accent-border bg-accent-soft/75 p-4 text-sm text-ink-secondary"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-ink">
                        Your message has been validated.
                      </p>
                      <p className="mt-1 text-xs leading-relaxed">
                        This static portfolio does not yet connect to an email backend (such as
                        Formspree, EmailJS, or a serverless API). Click below to send this
                        pre-filled message using your default email app:
                      </p>
                      <a
                        href={mailtoHref}
                        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-ink px-3.5 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-accent"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Pre-filled Email</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                <p className="text-xs text-ink-muted">
                  All fields validated client-side. Direct email:{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-ink-secondary underline hover:text-accent"
                  >
                    {PROFILE.email}
                  </a>
                </p>

                <button type="submit" className="btn-primary w-full sm:w-auto shrink-0">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
