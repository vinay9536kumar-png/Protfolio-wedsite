import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onCopyNotice: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onCopyNotice }) => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [11, -11]);
  const badgeOffsetX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const badgeOffsetY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const badgeOffsetXInverse = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const badgeOffsetYInverse = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const portraitGlow = useMotionTemplate`radial-gradient(320px circle at ${spotX}px ${spotY}px, rgba(0, 229, 255, 0.28), transparent 72%)`;

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(relX);
    mouseY.set(relY);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotX.set(-300);
    spotY.set(-300);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onCopyNotice(`Copied ${label} to clipboard: ${text}`);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="overview" className="pt-8 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
      {/* Left Column: Narrative & Calls to Action */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#181B24] border border-[#232733] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-ping"></span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#c3f5ff] font-semibold">
            GENERATIVE AI ENGINEER &amp; LLM DEVELOPER
          </span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#F4F4F6] tracking-tight leading-[1.12]">
          Building intelligent, production-ready{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9cf0ff] via-[#00daf3] to-[#00e5ff]">
            LLM applications
          </span>{' '}
          with LangChain &amp; FastAPI.
        </h1>

        {/* Bio Paragraph */}
        <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
          {PERSONAL_INFO.bio}
        </p>

        {/* Metadata Pill Row */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#71717A] py-1">
          <button
            onClick={() => handleCopy(PERSONAL_INFO.location, 'Location')}
            className="inline-flex items-center gap-1.5 bg-[#11131A] hover:bg-[#181B24] px-3 py-1.5 rounded-md text-[#bac9cc] hover:text-[#F4F4F6] border border-[#232733] transition-colors"
            title="Click to copy location"
          >
            <span className="material-symbols-outlined text-[15px] text-[#00e5ff]">location_on</span>
            <span>{PERSONAL_INFO.location}</span>
          </button>

          <span className="text-[#383E52] hidden sm:inline">•</span>

          <button
            onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
            className="inline-flex items-center gap-1.5 bg-[#11131A] hover:bg-[#181B24] px-3 py-1.5 rounded-md text-[#bac9cc] hover:text-[#F4F4F6] border border-[#232733] transition-colors"
            title="Click to copy phone"
          >
            <span className="material-symbols-outlined text-[15px] text-[#4edea3]">call</span>
            <span>{PERSONAL_INFO.phone}</span>
          </button>

          <span className="text-[#383E52] hidden sm:inline">•</span>

          <button
            onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
            className="inline-flex items-center gap-1.5 bg-[#11131A] hover:bg-[#181B24] px-3 py-1.5 rounded-md text-[#bac9cc] hover:text-[#F4F4F6] border border-[#232733] transition-colors"
            title="Click to copy email"
          >
            <span className="material-symbols-outlined text-[15px] text-[#00e5ff]">alternate_email</span>
            <span>{PERSONAL_INFO.email}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <motion.button
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            onClick={() => scrollTo('contact')}
            className="px-6 py-3 rounded-lg bg-[#00e5ff] text-[#00363d] text-sm font-semibold hover:shadow-[0_0_24px_rgba(0,229,255,0.45)] transition-shadow flex items-center gap-2 font-mono"
          >
            <span>Get in Touch</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </motion.button>

          <motion.button
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            onClick={() => scrollTo('projects')}
            className="px-6 py-3 rounded-lg bg-[#11131A] border border-[#232733] hover:border-[#00e5ff] text-[#F4F4F6] text-sm font-medium hover:bg-[#181B24] transition-all flex items-center gap-2 font-mono"
          >
            <span>View Projects</span>
            <span className="material-symbols-outlined text-[18px]">terminal</span>
          </motion.button>

          <button
            onClick={onOpenResume}
            className="font-mono text-xs text-[#00e5ff] hover:text-[#F4F4F6] px-4 py-3 transition-colors flex items-center gap-1.5"
          >
            <span>[ Download CV ]</span>
            <span className="material-symbols-outlined text-[16px]">file_download</span>
          </button>
        </div>
      </div>

      {/* Right Column: Visual Frame with Interactive Mouse Motion Parallax */}
      <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
        <motion.div
          ref={portraitRef}
          onMouseMove={handlePortraitMove}
          onMouseLeave={handlePortraitLeave}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformPerspective: 1000,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative w-full max-w-[380px] p-2.5 rounded-2xl bg-[#11131A] border border-[#232733] hover:border-[#383E52] shadow-2xl transition-colors"
        >
          {/* Ambient Card Backlight */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00e5ff]/10 via-transparent to-[#4edea3]/10 rounded-2xl pointer-events-none"></div>

          {/* Cursor-following spotlight on Portrait Frame */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl pointer-events-none z-20"
              style={{ background: portraitGlow }}
            />
          )}

          {/* Header Mini Bar */}
          <div className="px-3 py-2 flex items-center justify-between border-b border-[#232733]/60 mb-2 font-mono text-[11px] text-[#71717A] relative z-10">
            <span className="flex items-center gap-1.5 text-[#A1A1AA]">
              <span className="w-2 h-2 rounded-full bg-[#4edea3]"></span>
              {PERSONAL_INFO.coreNode}
            </span>
            <span className="text-[#00e5ff] font-mono text-[10px] tracking-wider font-semibold">
              {PERSONAL_INFO.systemStatus}
            </span>
          </div>

          {/* Portrait Image Frame */}
          <div className="relative overflow-hidden rounded-xl bg-[#090A0F] aspect-[4/5] border border-[#232733] group z-10">
            <img
              src={PERSONAL_INFO.portraitUrl}
              alt="Vinay Kumar portrait photo"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-transparent to-transparent opacity-60 pointer-events-none"></div>

            {/* Bottom Card Inside Portrait */}
            <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#090A0F]/85 backdrop-blur-md rounded-lg border border-[#232733] flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#F4F4F6]">Vinay Kumar</p>
                <p className="font-mono text-xs text-[#00e5ff]">Gen-AI Engineer</p>
              </div>
              <span className="material-symbols-outlined text-[#4edea3] text-[20px] filled">
                verified
              </span>
            </div>
          </div>

          {/* Floating Micro Badges with Parallax Depth */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: badgeOffsetX, y: badgeOffsetY }}
            className="absolute -top-3 -right-3 z-30 px-3 py-1 bg-[#181B24] border border-[#383E52] rounded-full shadow-lg font-mono text-[11px] text-[#00e5ff] flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]"></span>
            <span>LangChain &amp; LangGraph</span>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: badgeOffsetXInverse, y: badgeOffsetYInverse }}
            className="absolute -bottom-3 -left-3 z-30 px-3 py-1 bg-[#181B24] border border-[#383E52] rounded-full shadow-lg font-mono text-[11px] text-[#4edea3] flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4edea3]"></span>
            <span>Gemini &amp; ChromaDB</span>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { x: badgeOffsetX, y: badgeOffsetYInverse }}
            className="absolute top-1/2 -right-5 transform -translate-y-1/2 z-30 hidden sm:flex px-2.5 py-1 bg-[#181B24]/90 backdrop-blur-md border border-[#232733] rounded-md font-mono text-[11px] text-[#bac9cc] shadow-md"
          >
            Python 3.11+
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
