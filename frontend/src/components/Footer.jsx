import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../utils/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#263449] bg-[#080D18]">
      <div className="section-container py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] font-mono text-xs font-semibold text-[#F8FAFC]">
                SM<span className="text-[#4F8CFF]">.</span>
              </span>
              <span className="text-sm font-semibold text-[#F8FAFC]">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#94A3B8]">
              {PROFILE.philosophy}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#94A3B8]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`/#${link.id}`}
                className="transition-colors hover:text-[#F8FAFC]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sushil Mandavi on GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/60 hover:text-[#F8FAFC]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sushil Mandavi on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/60 hover:text-[#F8FAFC]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/60 hover:text-[#F8FAFC]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#263449]/70 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PROFILE.name}. Built with React, Express &amp; MongoDB.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
