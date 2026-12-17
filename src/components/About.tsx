import { BrainCircuit, Code2, Database } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const focusIcons = [BrainCircuit, Database, Code2];

export function About() {
  const { aboutParagraphs, focusAreas } = portfolioData.personal;

  return (
    <section id="about" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Practical, Data-Driven Software"
          description="Combining computer science fundamentals, data science, and modern software engineering."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative */}
          <FadeIn className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            {aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </FadeIn>

          {/* Focus Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {focusAreas.map((area, index) => {
              const Icon = focusIcons[index % focusIcons.length];
              return (
                <FadeIn
                  key={area.title}
                  delay={0.08 * (index + 1)}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {area.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
