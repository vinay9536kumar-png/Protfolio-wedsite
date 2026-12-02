import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
  onCopyNotice: (msg: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onOpenResume,
  onCopyNotice,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', path: 'overview' },
    { label: 'Experience', path: 'experience' },
    { label: 'Projects', path: 'projects' },
    { label: 'Certifications', path: 'certifications' },
    { label: 'Contact', path: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(path === 'overview' ? 'overview' : path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#11131A]/85 backdrop-blur-xl border-b border-[#232733]/60 shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
      <div className="h-20 max-w-[1280px] mx-auto px-6 flex items-center justify-between gap-4">
        {/* Brand & Status Pill */}
        <div className="flex items-center gap-4">
          <a
            href="#overview"
            onClick={(e) => handleNavClick(e, 'overview')}
            className="flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#F4F4F6] hover:text-[#c3f5ff] transition-colors"
          >
            <span className="font-semibold text-[#c3f5ff]">{PERSONAL_INFO.name}</span>
            <span className="text-[#3b494c] font-normal">//</span>
            <span className="text-[#bac9cc] font-medium">{PERSONAL_INFO.subtitle}</span>
          </a>

          <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 bg-[#181B24] border border-[#232733] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#4edea3] animate-pulse"></span>
            <span className="font-mono text-[11px] text-[#A1A1AA] uppercase tracking-wider">
              {PERSONAL_INFO.statusTag}
            </span>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.path;
            return (
              <a
                key={link.path}
                href={`#${link.path}`}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`font-mono text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#00e5ff] text-[#00363d] shadow-[0_0_12px_rgba(0,229,255,0.3)]'
                    : 'text-[#bac9cc] hover:text-[#e3e1ec] hover:bg-[#1e1f26]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions & Profile */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-3 py-1.5 bg-[#181B24] border border-[#232733] text-[#bac9cc] hover:text-[#e3e1ec] hover:bg-[#1e1f26] rounded-lg font-mono text-[11px] transition-all"
            >
              Email
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#181B24] border border-[#232733] text-[#bac9cc] hover:text-[#e3e1ec] hover:bg-[#1e1f26] rounded-lg font-mono text-[11px] transition-all"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#181B24] border border-[#232733] text-[#bac9cc] hover:text-[#e3e1ec] hover:bg-[#1e1f26] rounded-lg font-mono text-[11px] transition-all"
            >
              LinkedIn
            </a>
            <button
              onClick={onOpenResume}
              className="px-3 py-1.5 bg-[#00e5ff]/10 border border-[#00e5ff]/30 text-[#00e5ff] hover:bg-[#00e5ff]/20 rounded-lg font-mono text-[11px] transition-all hidden md:inline-flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">description</span>
              <span>CV</span>
            </button>
          </div>

          {/* Profile Avatar */}
          <div
            onClick={onOpenResume}
            className="cursor-pointer relative group"
            title="Vinay Kumar - Click to view CV"
          >
            <img
              src={PERSONAL_INFO.avatarUrl}
              alt="Vinay Kumar Profile"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-[#00e5ff]/40 group-hover:ring-[#00e5ff] transition-all"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#4edea3] ring-2 ring-[#11131A]"></span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#bac9cc] hover:text-[#F4F4F6] rounded-lg bg-[#181B24] border border-[#232733]"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#11131A] border-b border-[#232733] px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={`#${link.path}`}
              onClick={(e) => handleNavClick(e, link.path)}
              className={`font-mono text-xs px-3 py-2 rounded-lg transition-all ${
                activeSection === link.path
                  ? 'bg-[#00e5ff] text-[#00363d] font-semibold'
                  : 'text-[#bac9cc] hover:bg-[#181B24]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-2 border-t border-[#232733] mt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2 bg-[#00e5ff] text-[#00363d] font-mono text-xs font-semibold rounded-lg text-center"
            >
              [ View Curriculum Vitae ]
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
