import { Award, Calendar, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Undergraduate coursework focused on computer science foundations, statistical modeling, and data science."
        />

        <FadeIn className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -bottom-10 h-44 w-44 rounded-full bg-blue-500/10 blur-3xl"
          />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  {education.institution}
                </h3>
                <p className="mt-1 text-base font-medium text-blue-200">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  {education.specialization}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 shrink-0">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Award className="h-3.5 w-3.5 text-blue-400" />
                  <span>CGPA</span>
                </div>
                <p className="mt-1.5 text-xl font-bold text-white">
                  {education.cgpa}
                </p>
                <p className="text-xs text-slate-400">{education.cgpaNote}</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-purple-400" />
                  <span>Expected Graduation</span>
                </div>
                <p className="mt-1.5 text-xl font-bold text-white">
                  {education.expectedGraduation}
                </p>
                <p className="text-xs text-slate-400">Undergraduate Degree</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
