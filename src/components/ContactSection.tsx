import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  onCopyNotice: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onCopyNotice }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Generative AI Role / Project Collaboration');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onCopyNotice(`Copied ${label} to clipboard: ${text}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onCopyNotice('Transmission prepared! Opening email client...');

      // Generate mailto link
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${subject}`
      )}&body=${encodeURIComponent(
        `Hi Vinay,\n\nName: ${name}\nEmail: ${email}\nOpportunity/Subject: ${subject}\n\nMessage:\n${message}\n\nBest regards,\n${name}`
      )}`;

      window.location.href = mailtoUrl;
    }, 700);
  };

  return (
    <section id="contact" className="py-14 border-t border-[#232733] mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Meta Left Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="font-mono text-xs text-[#00e5ff] uppercase tracking-widest block mb-1">
              // INITIALIZE CONTACT
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight mb-4">
              Let's Build Next-Gen AI Together
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-8">
              Available for full-time Gen-AI Engineering roles, LLM developer positions, and high-impact prototype collaborations. Reach out directly or dispatch the dispatch console.
            </p>

            <div className="space-y-4">
              {/* Direct Email Card */}
              <div className="flex items-start justify-between p-3.5 bg-[#11131A] border border-[#232733] hover:border-[#00e5ff] transition-all rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#00e5ff] text-[22px] mt-0.5">
                    mail
                  </span>
                  <div>
                    <span className="font-mono text-[11px] text-[#71717A] block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm text-[#F4F4F6] hover:text-[#00e5ff] transition-colors font-medium break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                  className="text-[#71717A] hover:text-[#00e5ff] p-1.5 rounded"
                  title="Copy email"
                >
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                </button>
              </div>

              {/* Direct Phone Card */}
              <div className="flex items-start justify-between p-3.5 bg-[#11131A] border border-[#232733] hover:border-[#4edea3] transition-all rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#4edea3] text-[22px] mt-0.5">
                    call
                  </span>
                  <div>
                    <span className="font-mono text-[11px] text-[#71717A] block">Direct Phone</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-sm text-[#F4F4F6] hover:text-[#4edea3] transition-colors font-medium"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone')}
                  className="text-[#71717A] hover:text-[#4edea3] p-1.5 rounded"
                  title="Copy phone"
                >
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                </button>
              </div>

              {/* Location Base Card */}
              <div className="flex items-start justify-between p-3.5 bg-[#11131A] border border-[#232733] rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#849396] text-[22px] mt-0.5">
                    location_on
                  </span>
                  <div>
                    <span className="font-mono text-[11px] text-[#71717A] block">Location Base</span>
                    <span className="text-sm text-[#F4F4F6] font-medium">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.location, 'Location')}
                  className="text-[#71717A] hover:text-[#F4F4F6] p-1.5 rounded"
                  title="Copy location"
                >
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#232733] font-mono text-[11px] text-[#71717A]">
            RESPONSE TIME &lt; 24 HOURS • OPEN TO RELOCATION &amp; REMOTE
          </div>
        </div>

        {/* Interactive Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-7 bg-[#11131A] border border-[#232733] rounded-xl flex flex-col gap-4 shadow-2xl relative"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#232733]">
              <span className="font-mono text-xs text-[#00e5ff] font-semibold">
                TRANSMISSION_PROTOCOL // FORM_DISPATCH
              </span>
              <span className="font-mono text-[11px] text-[#4edea3] flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4edea3] animate-pulse"></span>
                PORT_OPEN
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] uppercase text-[#A1A1AA] tracking-wider" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="px-4 py-2.5 rounded-md bg-[#181B24] border border-[#232733] text-[#F4F4F6] placeholder:text-[#71717A] focus:outline-none focus:border-[#00e5ff] transition-all text-sm font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[11px] uppercase text-[#A1A1AA] tracking-wider" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. alex@enterprise.ai"
                  className="px-4 py-2.5 rounded-md bg-[#181B24] border border-[#232733] text-[#F4F4F6] placeholder:text-[#71717A] focus:outline-none focus:border-[#00e5ff] transition-all text-sm font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[11px] uppercase text-[#A1A1AA] tracking-wider" htmlFor="contact-subject">
                Subject / Opportunity
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Generative AI Role / Project Collaboration"
                className="px-4 py-2.5 rounded-md bg-[#181B24] border border-[#232733] text-[#F4F4F6] placeholder:text-[#71717A] focus:outline-none focus:border-[#00e5ff] transition-all text-sm font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[11px] uppercase text-[#A1A1AA] tracking-wider" htmlFor="contact-message">
                Message Specification
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your team requirements, project scope, or interview schedule..."
                className="px-4 py-2.5 rounded-md bg-[#181B24] border border-[#232733] text-[#F4F4F6] placeholder:text-[#71717A] focus:outline-none focus:border-[#00e5ff] transition-all text-sm font-sans resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg bg-[#00e5ff] text-[#00363d] font-bold text-sm hover:shadow-[0_0_24px_rgba(0,229,255,0.45)] transition-all flex items-center justify-center gap-2 mt-1 font-mono ${
                isSubmitting ? 'opacity-70 cursor-wait' : ''
              }`}
            >
              <span>{isSubmitting ? 'Transmitting Message...' : 'Transmit Message'}</span>
              <span className="material-symbols-outlined text-[18px]">
                {isSubmitting ? 'hourglass_top' : 'send'}
              </span>
            </button>

            {isSubmitted && (
              <div className="p-3 bg-[#4edea3]/10 border border-[#4edea3] text-[#4edea3] rounded-lg font-mono text-xs text-center flex items-center justify-center gap-2 animate-in fade-in duration-200">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>Transmission prepared. Your mail client has been initiated for direct dispatch.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
