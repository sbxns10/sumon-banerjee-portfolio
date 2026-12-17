import { Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { personal, contact, navigation } = portfolioData;
  const currentYear = new Date().getFullYear();
  const hasGithub = Boolean(contact.githubUrl && contact.githubUrl.trim());

  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#03060f]/90 backdrop-blur-lg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-lg font-semibold text-white hover:text-blue-300 transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-xs font-bold text-blue-300">
                {personal.initials}
              </span>
              <span>{personal.name}</span>
            </a>
            <p className="mt-2 text-sm text-slate-400">
              {personal.shortTagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-white focus:outline-none focus-visible:text-blue-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              aria-label="Send email to Sumon Banerjee"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`tel:${contact.phoneHref}`}
              aria-label="Call Sumon Banerjee"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-purple-400/40 hover:bg-purple-500/15 hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            {hasGithub ? (
              <a
                href={contact.githubUrl!}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-purple-400/40 hover:bg-purple-500/15 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="GitHub profile URL not yet configured"
                aria-label="GitHub profile (link pending)"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-slate-600 cursor-not-allowed"
              >
                <GitHubIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {personal.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
