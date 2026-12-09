import { ArrowUp, Mail } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-10">
      <div className="section-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-bold text-ink">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 text-sm text-ink-secondary">{PROFILE.headline}</p>
          <p className="mt-2 text-xs text-ink-muted">
            &copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-canvas text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-canvas text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-canvas text-ink-secondary transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#home"
            className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs font-medium text-ink-secondary no-underline transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
