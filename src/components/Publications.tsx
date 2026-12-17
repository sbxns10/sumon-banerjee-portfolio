import { BookOpenCheck, ExternalLink, FileText, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Publications() {
  return (
    <section id="publications" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Research"
          title="Publications"
          description="Peer-reviewed conference publication applying transfer learning and multi-class convolutional neural networks."
        />

        <div className="space-y-6">
          {portfolioData.publications.map((pub) => (
            <FadeIn
              key={pub.doi}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl"
              />

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-4 max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-300">
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    <span>Conference Paper &middot; 2026</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold leading-snug text-white">
                    {pub.title}
                  </h3>

                  <div className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300">
                    <Users className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                    <p className="leading-relaxed">
                      {pub.authors.map((author, index) => {
                        const isSelf = author === pub.highlightedAuthor;
                        return (
                          <span key={author}>
                            <span
                              className={
                                isSelf
                                  ? "font-semibold text-blue-300 underline decoration-blue-400/40 underline-offset-4"
                                  : "text-slate-300"
                              }
                            >
                              {author}
                            </span>
                            {index < pub.authors.length - 1 ? ", " : "."}
                          </span>
                        );
                      })}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm text-slate-400">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                    <p className="leading-relaxed">{pub.venue}</p>
                  </div>

                  <div className="pt-1">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-slate-300">
                      <span className="text-slate-400">DOI:</span>
                      <span className="text-blue-300">{pub.doi}</span>
                    </span>
                  </div>
                </div>

                <div className="shrink-0 lg:pt-2">
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-purple-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span>Read Publication</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
