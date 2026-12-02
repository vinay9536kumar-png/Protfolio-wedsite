import React from 'react';

export const Footer: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#11131A] border-t border-[#232733] py-10">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#71717A]">
            <span className="material-symbols-outlined text-[#849396] text-[16px]">pin_drop</span>
            <span className="text-[#bac9cc] font-medium">Noida, Uttar Pradesh</span>
          </div>
          <div className="text-xs text-[#71717A]">
            © {new Date().getFullYear()} Vinay Kumar. Engineered for scalable machine intelligence.
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={scrollToContact}
            className="font-mono text-xs text-[#00e5ff] hover:text-[#F4F4F6] transition-colors flex items-center gap-1"
          >
            <span>[ Initialize Contact -&gt; ]</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
