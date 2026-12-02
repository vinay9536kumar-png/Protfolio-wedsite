import React from 'react';

export const WorkExperience: React.FC = () => {
  return (
    <section id="experience" className="py-14 border-t border-[#232733]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs text-[#4edea3] uppercase tracking-widest block mb-1">
            // PRODUCTION EXPERIENCE
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight">
            Work Experience
          </h2>
        </div>
        <p className="font-mono text-xs text-[#71717A] mt-2 md:mt-0">[ VERIFIED_EMPLOYMENT ]</p>
      </div>

      <div className="relative pl-6 md:pl-10 border-l border-[#232733] space-y-12">
        {/* Node 1: Briar Interactive */}
        <div className="relative">
          {/* Timeline Pin */}
          <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#090A0F] border-2 border-[#00e5ff] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]"></div>
          </div>

          <div className="p-6 sm:p-7 bg-[#11131A] border border-[#232733] rounded-xl hover:border-[#383E52] transition-all shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold text-[#F4F4F6]">Gen-AI Intern / Engineer</h3>
                <p className="text-sm text-[#00e5ff] font-medium font-mono mt-0.5">
                  Briar Interactive (OPC) Pvt. Ltd.
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block px-2.5 py-1 bg-[#181B24] border border-[#383E52] rounded font-mono text-xs text-[#4edea3] font-semibold">
                  Jun 2026 – Aug 2026
                </span>
                <p className="font-mono text-[11px] text-[#71717A] mt-1">
                  Dehradun, Uttarakhand, India
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-6">
              Selected for on-site Gen-AI engineering workflows. Actively delivered end-to-end prototyping of intelligent agent modules, system prompt evaluations, and microservice backend orchestration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-[#232733]">
              <div className="p-3.5 bg-[#181B24]/50 border border-[#232733] rounded-lg">
                <span className="font-mono text-xs text-[#00e5ff] font-medium block mb-1">
                  01 // PIPELINE OPTIMIZATION
                </span>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Developed and tested Generative AI prompt pipelines for high token-efficiency and deterministic JSON outputs.
                </p>
              </div>

              <div className="p-3.5 bg-[#181B24]/50 border border-[#232733] rounded-lg">
                <span className="font-mono text-xs text-[#00e5ff] font-medium block mb-1">
                  02 // AGENT &amp; CHATBOTS
                </span>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Constructed practical conversational chatbot prototypes with state preservation and fallback handling.
                </p>
              </div>

              <div className="p-3.5 bg-[#181B24]/50 border border-[#232733] rounded-lg">
                <span className="font-mono text-xs text-[#00e5ff] font-medium block mb-1">
                  03 // API &amp; SERVICE INTEGRATION
                </span>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Wrote Python-based FastAPI services to serve model inferences to user-facing frontends with low latency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
