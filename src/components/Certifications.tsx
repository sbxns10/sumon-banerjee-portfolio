import { BadgeCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Verified coursework and technical training across machine learning, networking, Java, and project management."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {portfolioData.certifications.map((cert, index) => (
            <FadeIn
              key={`${cert.title}-${cert.issuer}`}
              delay={0.06 * index}
              className="glass-card glass-card-hover rounded-2xl p-6 flex items-start gap-4"
            >
              <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-300">
                <BadgeCheck className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-md border border-purple-400/25 bg-purple-500/10 px-2.5 py-0.5 text-xs font-medium text-purple-300">
                  {cert.issuer}
                </span>
                <h3 className="mt-2.5 text-base sm:text-lg font-semibold text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  {cert.category}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
