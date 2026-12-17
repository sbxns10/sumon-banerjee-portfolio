import {
  Check,
  Clock,
  ExternalLink,
  FolderGit2,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Engineering & AI Work"
          description="Applied machine learning, natural language processing, and full-stack software systems."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {portfolioData.projects.map((project, idx) => {
            const hasGithub = Boolean(
              project.githubUrl && project.githubUrl.trim()
            );
            const hasLiveDemo = Boolean(
              project.liveDemoUrl && project.liveDemoUrl.trim()
            );

            return (
              <FadeIn
                key={project.id}
                delay={0.08 * idx}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/12 to-purple-500/12 blur-3xl"
                />

                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300">
                      <Layers className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      Key Capabilities
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Tags */}
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-medium text-blue-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Links / Placeholders */}
                <div className="mt-8 pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-3">
                  {hasGithub ? (
                    <a
                      href={project.githubUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white transition-all hover:border-blue-400/40 hover:bg-blue-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <GitHubIcon className="h-4 w-4 text-blue-400" />
                      <span>GitHub Repository</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  ) : (
                    <span
                      title="Placeholder: add githubUrl in src/data/portfolio.ts when repository is ready"
                      className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-400"
                    >
                      <FolderGit2 className="h-4 w-4 text-slate-500" />
                      <span>GitHub Link Pending</span>
                    </span>
                  )}

                  {hasLiveDemo ? (
                    <a
                      href={project.liveDemoUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span
                      title="Placeholder: add liveDemoUrl in src/data/portfolio.ts when deployment is ready"
                      className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-400"
                    >
                      <Clock className="h-4 w-4 text-slate-500" />
                      <span>Live Demo Pending</span>
                    </span>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
