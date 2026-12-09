import { motion } from 'framer-motion'
import { ArrowRight, BrainCircuit, Cloud, Download, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { fadeUpVariant, staggerContainerVariant } from '../utils/motion'

const focusAreas = [
  {
    index: '01',
    title: 'Machine Learning & Deep Learning',
    detail: 'PyTorch, TensorFlow, Scikit-learn, CNNs, Transfer Learning & Computer Vision',
    icon: BrainCircuit,
  },
  {
    index: '02',
    title: 'Generative AI, LLMs & RAG',
    detail: 'LangChain, LangGraph, Semantic Embeddings, Vector Databases & AI Agents',
    icon: Sparkles,
  },
  {
    index: '03',
    title: 'APIs & Cloud Deployment',
    detail: 'FastAPI, Flask, Docker, AWS (S3, Lambda, Rekognition, EC2) & MLflow',
    icon: Cloud,
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-canvas"
    >
      {/* Subtle architectural grid background (typography-first hero, no photo) */}
      <div
        aria-hidden="true"
        className="hero-subtle-grid pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_35%,black_30%,transparent_100%)]"
      />

      <div className="section-container relative py-12 sm:py-20 lg:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainerVariant}
          className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left: Typography-focused Introduction */}
          <div className="lg:col-span-7">
            <motion.div variants={fadeUpVariant} className="flex flex-wrap items-center gap-2.5">
              <span className="accent-pill">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.headline}
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink-muted">
                B.Tech CSE · CGPA {PROFILE.education.cgpa}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariant}
              className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              Hi, I&apos;m{' '}
              <span className="text-accent">Chilukuri Kreethika</span>.
            </motion.h1>

            <motion.p
              variants={fadeUpVariant}
              className="mt-4 font-display text-lg font-semibold text-ink-secondary sm:text-xl"
            >
              Building intelligent systems with Machine Learning, Deep Learning, and Generative AI.
            </motion.p>

            <motion.p
              variants={fadeUpVariant}
              className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary"
            >
              I am a Computer Science and Engineering undergraduate passionate about developing
              practical, reliable AI-powered applications—from Retrieval-Augmented Generation (RAG)
              pipelines and computer vision models to serverless cloud architectures. Currently
              seeking opportunities in Artificial Intelligence, Machine Learning, Generative AI, and
              related software engineering fields.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5"
            >
              <a href="#projects" className="btn-primary">
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="btn-secondary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Direct Social Links */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary no-underline transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink-secondary no-underline transition-colors hover:border-accent-border hover:bg-accent-soft hover:text-accent-hover"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Structured AI/ML Engineering Focus Panel (replaces photo cleanly) */}
          <motion.aside
            variants={fadeUpVariant}
            aria-label="Engineering focus areas"
            className="lg:col-span-5"
          >
            <div className="surface-card p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    Technical Focus
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold text-ink">
                    Core AI &amp; Systems Stack
                  </p>
                </div>
                <span className="rounded-full bg-slate-blue-soft px-2.5 py-1 font-mono text-[11px] font-medium text-slate-blue">
                  AI / ML
                </span>
              </div>

              <div className="mt-5 grid gap-3.5 md:grid-cols-3 lg:grid-cols-1">
                {focusAreas.map((area) => {
                  const Icon = area.icon
                  return (
                    <div
                      key={area.index}
                      className="flex items-start gap-3.5 rounded-xl border border-border/80 bg-canvas/70 p-3.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-medium text-ink-muted">
                            {area.index}
                          </span>
                          <h2 className="font-display text-sm font-semibold text-ink">
                            {area.title}
                          </h2>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {area.detail}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-accent-soft/70 px-4 py-3 text-xs">
                <span className="font-medium text-ink-secondary">
                  Featured Work: <strong className="text-ink">HealthKnowledge AI</strong>
                </span>
                <a
                  href="#projects"
                  className="font-semibold text-accent-hover no-underline hover:underline"
                >
                  Explore &rarr;
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  )
}
