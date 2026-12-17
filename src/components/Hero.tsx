"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { personal, contact, education } = portfolioData;
  const hasGithub = Boolean(contact.githubUrl && contact.githubUrl.trim());

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Primary Copy & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeProps(0)}
              className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-blue-300 mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>Open to AI, Data Science & Software Internships</span>
            </motion.div>

            <motion.h1
              {...fadeProps(0.06)}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.12]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {personal.name}
              </span>
              .
            </motion.h1>

            <motion.p
              {...fadeProps(0.12)}
              className="mt-4 text-base sm:text-lg font-medium text-blue-200/90 leading-relaxed"
            >
              {personal.headline}
            </motion.p>

            <motion.p
              {...fadeProps(0.18)}
              className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              {personal.heroIntro}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              {...fadeProps(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={personal.resumePath}
                download="Sumon_Banerjee_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-blue-400/40 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="h-4 w-4 text-blue-400" />
                <span>Download Resume</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-400" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>

              {hasGithub ? (
                <a
                  href={contact.githubUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <GitHubIcon className="h-4 w-4 text-purple-400" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="GitHub profile URL not yet configured"
                  aria-label="GitHub profile (link pending)"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm font-medium text-slate-500 cursor-not-allowed"
                >
                  <GitHubIcon className="h-4 w-4 text-slate-500" />
                  <span>GitHub (Soon)</span>
                </button>
              )}
            </motion.div>
          </div>

          {/* Right Column: Academic Stat Cards & Profile Snapshot */}
          <motion.div
            {...fadeProps(0.2)}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Primary Two Statistic Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
              <div className="glass-card glass-card-hover rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-500/15 blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Academic CGPA
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-400">
                    <Award className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    9.08
                  </span>
                  <span className="text-base font-medium text-slate-400">
                    / 10
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-blue-300/90 font-medium">
                  Six Semesters
                </p>
              </div>

              <div className="glass-card glass-card-hover rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-purple-500/15 blur-2xl pointer-events-none" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Expected Graduation
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/25 bg-purple-500/10 text-purple-400">
                    <Calendar className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    {education.expectedGraduation}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-purple-300/90 font-medium">
                  B.Tech CSE (Data Science)
                </p>
              </div>
            </div>

            {/* Academic & Technical Summary Card */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-400">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Institution
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {education.institution}
                  </p>
                  <p className="text-xs text-slate-400">
                    {education.degree} &middot; {education.specialization}
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/[0.07]" />

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-400">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Research &amp; Industry
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">
                    Former Software Intern at Larsen &amp; Toubro (L&amp;T)
                  </p>
                  <p className="text-xs text-slate-400">
                    Co-author, Adroid Conference Series (2026)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
