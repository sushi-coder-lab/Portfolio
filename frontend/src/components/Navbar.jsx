import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../utils/constants';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const activeSection = useActiveSection(
    isHomePage ? NAV_LINKS.map((item) => item.id) : []
  );

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#263449]/80 bg-[#080D18]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-16 items-center justify-between"
      >
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center gap-2 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] font-mono text-sm font-semibold tracking-tight text-[#F8FAFC] transition-colors group-hover:border-[#4F8CFF]/60">
            SM<span className="text-[#4F8CFF]">.</span>
          </span>
          <span className="hidden text-sm font-medium text-[#94A3B8] transition-colors group-hover:text-[#F8FAFC] sm:inline">
            {PROFILE.name}
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = isHomePage && activeSection === link.id;
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#131F32] text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Desktop Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden items-center gap-2 rounded-lg border border-[#263449] bg-[#101827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#4F8CFF]/60 hover:bg-[#131F32] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#263449] bg-[#080D18] px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#131F32] text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:bg-[#101827] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-[#263449] pt-3">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#263449] bg-[#131F32] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60"
            >
              <Download className="h-4 w-4 text-[#38BDF8]" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
