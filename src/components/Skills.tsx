import {
  BarChart3,
  Brain,
  Database,
  Globe,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const categoryIconMap: Record<string, LucideIcon> = {
  programming: Terminal,
  "web-development": Globe,
  "ai-ml": Brain,
  "data-science": BarChart3,
  "databases-tools": Database,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Tooling"
          description="Core technologies across software development, machine learning, data science, and enterprise data tooling."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((category, index) => {
            const Icon = categoryIconMap[category.id] ?? Terminal;
            const isWide = category.id === "databases-tools";

            return (
              <FadeIn
                key={category.id}
                delay={0.06 * index}
                className={`glass-card glass-card-hover rounded-2xl p-6 flex flex-col ${
                  isWide ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/35 hover:bg-blue-500/10 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
