"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { PROJECTS, type Project } from "@/lib/projects"
import type { LiveFacts } from "@/lib/live"
import { ProjectCard } from "./ProjectCard"
import { ProjectModal } from "./ProjectModal"
import { cn } from "@/lib/utils"

const DELAY_CLASSES = [
  "animate-delay-1",
  "animate-delay-2",
  "animate-delay-3",
  "animate-delay-4",
]

const FEATURED = PROJECTS.filter((project) => project.featured)
const EARLIER = PROJECTS.filter((project) => !project.featured)

function EarlierWorkRow({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-label={`View details for ${project.title}`}
        className="group flex w-full items-baseline gap-4 py-4 text-left transition-colors"
      >
        <span className="w-12 shrink-0 font-mono text-xs text-[var(--color-muted)]">{project.year}</span>
        <span className="flex-1">
          <span className="font-medium text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent)]">
            {project.title}
          </span>
          <span className="mt-0.5 block text-sm text-[var(--color-muted)]">{project.tagline}</span>
        </span>
        <ArrowUpRight
          size={14}
          className="shrink-0 text-[var(--color-muted)] transition-colors group-hover:text-[var(--color-accent)]"
        />
      </button>
    </li>
  )
}

export function ProjectsGrid({ live }: { live: LiveFacts }) {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FEATURED.map((project, i) => (
          <div
            key={project.title}
            className={cn(
              "animate-fade-in-up",
              DELAY_CLASSES[i % DELAY_CLASSES.length],
              i === 0 && "md:col-span-2"
            )}
          >
            <ProjectCard project={project} live={live[project.title]} onClick={() => setSelected(project)} />
          </div>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="mb-2 text-xl font-semibold tracking-tight text-[var(--color-text)]">Earlier work</h2>
        <p className="mb-4 text-sm text-[var(--color-muted)]">
          Research, class projects, and team builds from my time at LMU.
        </p>
        <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {EARLIER.map((project) => (
            <EarlierWorkRow key={project.title} project={project} onClick={() => setSelected(project)} />
          ))}
        </ul>
      </section>

      <ProjectModal
        project={selected}
        live={selected ? live[selected.title] : undefined}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
