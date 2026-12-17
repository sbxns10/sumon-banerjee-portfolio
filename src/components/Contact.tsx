"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const { contact } = portfolioData;
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const hasGithub = Boolean(contact.githubUrl && contact.githubUrl.trim());

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={contact.heading}
          description={contact.description}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact Card (Email & Phone) */}
          <FadeIn className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Direct Contact
              </h3>

              {/* Email Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-blue-400/30">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3.5 group min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 group-hover:bg-blue-500/20">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm sm:text-base font-medium text-white group-hover:text-blue-300 transition-colors">
                      {contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.email, "email")}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Email Me</span>
                  </a>
                </div>
              </div>

              {/* Phone Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-purple-400/30">
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="flex items-center gap-3.5 group min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-lg"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300 group-hover:bg-purple-500/20">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white group-hover:text-purple-300 transition-colors">
                      {contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.phoneDisplay, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-purple-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`tel:${contact.phoneHref}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600/90 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call</span>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Social Profiles Card */}
          <FadeIn
            delay={0.08}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Social &amp; Developer Profiles
              </h3>

              {/* LinkedIn */}
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/15 text-blue-300">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">LinkedIn</p>
                    <p className="truncate text-xs text-slate-400">
                      linkedin.com/in/sumon-banerjee10
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300" />
              </a>

              {/* GitHub (Configurable Placeholder) */}
              {hasGithub ? (
                <a
                  href={contact.githubUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-purple-400/40 hover:bg-purple-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/15 text-purple-300">
                      <GitHubIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">GitHub</p>
                      <p className="truncate text-xs text-slate-400">
                        {contact.githubUrl}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-label="GitHub profile (link pending configuration)"
                  className="w-full flex items-center justify-between rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-left cursor-not-allowed opacity-75"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400">
                      <GitHubIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-300">
                        GitHub
                      </p>
                      <p className="text-xs text-slate-500">
                        Profile link pending configuration
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-400">
                    Pending
                  </span>
                </button>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
