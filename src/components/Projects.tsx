import { ExternalLink } from "lucide-react";
import { projects, type Project } from "../data/site";
import ImageWithFallback from "./ImageWithFallback";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-card">
      <div className="aspect-video overflow-hidden bg-black">
        <ImageWithFallback
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          hint={project.imageHint}
          className="h-full w-full"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{project.type}</p>
        <h3 className="mt-1 text-xl font-bold">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{project.description}</p>

        {project.tech.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-ink-line px-3 py-1 text-xs text-white/80">
                {t}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-xs text-white/40">Technologies will be listed once confirmed.</p>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              Live Site <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.codeUrl && (
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Code
            </a>
          )}
          {project.comingSoon && (
            <span className="inline-flex min-h-[48px] items-center rounded-full border border-ink-line px-5 text-sm text-white/60">
              Coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="page-x scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionTitle eyebrow="Projects" title="My Work" />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={0.08 * i}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}