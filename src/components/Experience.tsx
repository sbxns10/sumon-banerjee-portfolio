import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Industry Experience"
          description="Applying structured analysis, workflow verification, and documentation in an enterprise engineering environment."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/70 via-purple-500/50 to-transparent"
          />

          <div className="space-y-8">
            {portfolioData.experience.map((item, idx) => (
              <FadeIn
                key={`${item.company}-${idx}`}
                delay={0.08 * idx}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[34px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-blue-400 bg-[#040711] shadow-[0_0_14px_rgba(59,130,246,0.75)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                </span>

                <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{item.position}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-white pt-1">
                        {item.company}
                      </h3>
                      {item.context && (
                        <p className="text-sm text-slate-400">{item.context}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 text-sm text-slate-300 sm:items-end">
                      <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-blue-300">
                        <Calendar className="h-4 w-4 text-blue-400" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 h-px bg-white/[0.07]" />

                  <ul className="mt-6 space-y-3">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
