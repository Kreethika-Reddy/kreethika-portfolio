import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  FolderGit2,
  Sparkles,
} from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { fadeUpVariant, staggerContainerVariant, viewportConfig } from '../utils/motion'
import { GitHubIcon } from './BrandIcons'
import SectionHeading from './SectionHeading'

function ProjectLink({ url, label, placeholderLabel, icon: Icon }) {
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink no-underline transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </a>
    )
  }

  return (
    <span
      title={`Placeholder: add URL in src/data/projects.js when ready`}
      className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-border-strong bg-surface-muted/70 px-3.5 py-2 text-xs font-medium text-ink-muted"
    >
      <Icon className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
      <span>{placeholderLabel}</span>
    </span>
  )
}

function ProjectCard({ project }) {
  const isInDevelopment = project.status === 'In Development'

  return (
    <motion.article
      variants={fadeUpVariant}
      className={`surface-card-interactive flex flex-col justify-between p-6 sm:p-7 ${
        project.featured
          ? 'lg:col-span-3 border-accent-border/80 bg-gradient-to-br from-surface via-surface to-accent-soft/25'
          : ''
      }`}
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="accent-pill">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Primary Featured Project
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isInDevelopment
                  ? 'border border-amber-200 bg-status-amber-soft text-status-amber'
                  : 'border border-emerald-200 bg-status-success-soft text-status-success'
              }`}
            >
              {isInDevelopment ? (
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {project.status}
            </span>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-muted text-ink-muted">
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        {/* Title & Description */}
        <div className={`mt-5 ${project.featured ? 'grid gap-6 lg:grid-cols-12' : ''}`}>
          <div className={project.featured ? 'lg:col-span-7' : ''}>
            <h3 className="font-display text-xl font-bold leading-snug text-ink sm:text-[1.35rem]">
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-ink-secondary">
              {project.description}
            </p>

            {/* Technology Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights / Key Achievements */}
          <div
            className={`rounded-xl border border-border/80 bg-canvas/80 p-4 sm:p-5 ${
              project.featured ? 'lg:col-span-5' : 'mt-5'
            }`}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {project.highlightsLabel}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary list-none p-0 m-0">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Links Footer */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
        <ProjectLink
          url={project.githubUrl}
          label="View on GitHub"
          placeholderLabel="GitHub Link Placeholder (Pending)"
          icon={GitHubIcon}
        />
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-spacing border-b border-border bg-surface">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected AI/ML &amp; Cloud Engineering Work"
          subtitle="Practical applications combining Retrieval-Augmented Generation, computer vision, full-stack APIs, and serverless AWS infrastructure."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainerVariant}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
