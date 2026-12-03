import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, MapPin, User } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { PROFILE } from '../utils/constants';

export default function HeroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#263449]/70 bg-[#080D18] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Linear/Vercel grid and single radial spotlight */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#4F8CFF]/10 blur-3xl"
      />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <StatusBadge label={PROFILE.availabilityText} />

            <p className="mt-6 font-mono text-sm font-medium text-[#38BDF8]">
              {PROFILE.heading}
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {PROFILE.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F8CFF] px-5 py-3 text-sm font-medium text-[#F8FAFC] shadow-accent transition-all hover:bg-[#3b7bf5]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#101827] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60 hover:bg-[#131F32]"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social & Location Row */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#263449]/70 pt-6 text-sm text-[#94A3B8]">
              <a
                href={PROFILE.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F8FAFC]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" />
                <span>github.com/{PROFILE.socials.github.handle}</span>
              </a>

              <a
                href={PROFILE.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4 text-[#4F8CFF]" />
                <span>LinkedIn</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                <MapPin className="h-4 w-4 text-[#94A3B8]" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          {/* Right: Professional Profile Image Placeholder Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm rounded-2xl border border-[#263449] bg-[#101827] p-4 shadow-card">
              {/* Portrait Placeholder Frame — replace inner block with <img src="..." /> when photo is ready */}
              <div className="relative flex aspect-[4/4.3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#263449] bg-[#131F32]">
                <div
                  aria-hidden="true"
                  className="bg-grid-pattern absolute inset-0 opacity-25"
                />
                <div className="relative z-10 flex flex-col items-center px-6 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#263449] bg-[#080D18] text-[#4F8CFF]">
                    <User className="h-11 w-11 stroke-[1.5]" />
                  </div>
                  <p className="mt-4 font-mono text-sm font-semibold text-[#F8FAFC]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{PROFILE.role}</p>
                  <span className="mt-4 rounded-md border border-dashed border-[#263449] bg-[#080D18]/80 px-3 py-1 font-mono text-[11px] text-[#38BDF8]">
                    Profile Photo Placeholder
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-lg border border-[#263449]/80 bg-[#080D18] px-3.5 py-2.5">
                <div>
                  <p className="text-xs font-medium text-[#F8FAFC]">
                    Core Focus
                  </p>
                  <p className="text-[11px] text-[#94A3B8]">
                    React, JavaScript &amp; Full-Stack Web
                  </p>
                </div>
                <span className="rounded-md border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-2.5 py-1 font-mono text-[11px] text-[#4F8CFF]">
                  NavGurukul
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
