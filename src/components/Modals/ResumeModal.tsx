import React from 'react';
import { PERSONAL_INFO, PROJECTS, EDUCATION } from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyNotice: (msg: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onCopyNotice }) => {
  if (!isOpen) return null;

  const handleCopyText = () => {
    const resumeText = `
${PERSONAL_INFO.name}
${PERSONAL_INFO.role}
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | Location: ${PERSONAL_INFO.location}
LinkedIn: ${PERSONAL_INFO.linkedinUrl} | GitHub: ${PERSONAL_INFO.githubUrl}

PROFESSIONAL SUMMARY:
${PERSONAL_INFO.bio}

TECHNICAL SKILLS:
- Programming & Databases: Python, SQL (MySQL), REST APIs (FastAPI)
- Generative AI & LLMs: Google Gemini API, LangChain, LangGraph, Prompt Engineering, Retrieval-Augmented Generation (RAG)
- Data & Vector Search: ChromaDB, Sentence Transformers, Pandas, Machine Learning fundamentals
- Tools & Frameworks: Streamlit, Git and GitHub, VS Code, Virtual Environments (venv)

KEY PROJECTS:
${PROJECTS.map((p) => `- ${p.title} (${p.tags.join(', ')}): ${p.description}`).join('\n')}

EDUCATION:
- Bachelor of Computer Applications (BCA): Mahatma Jyotiba Phule Rohilkhand University – Bareilly (Jul 2023 – Jun 2026)
- Intermediate Examination: Maa Shanti Bai S V M IC – Jaitra (2023)
- Generative AI Training (Prompt Engineering, FastAPI, LangChain): BI Info Tech Training Institute (Feb 2026 – Aug 2026)
    `.trim();

    navigator.clipboard.writeText(resumeText);
    onCopyNotice('Curriculum Vitae text copied to clipboard!');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#090A0F]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#11131A] border border-[#383E52] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl flex flex-col my-auto transition-all animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-5 py-3 border-b border-[#232733] flex items-center justify-between bg-[#181B24] gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#00e5ff] shrink-0"></span>
            <span className="font-mono text-xs text-[#c3f5ff] font-medium tracking-wider uppercase truncate">
              DOCUMENT_PREVIEW // VINAY_KUMAR_CV.PDF
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopyText}
              className="px-2.5 py-1 rounded bg-[#232733] hover:bg-[#383E52] text-xs font-mono text-[#e3e1ec] transition-colors flex items-center gap-1.5"
              title="Copy plain text"
            >
              <span className="material-symbols-outlined text-[15px]">content_copy</span>
              <span className="hidden sm:inline">Copy Text</span>
            </button>
            <a
              href={PERSONAL_INFO.cvUrl}
              download="Vinay_Kumar_CV.pdf"
              onClick={() => onCopyNotice('Downloading Vinay_Kumar_CV.pdf...')}
              className="px-2.5 py-1 rounded bg-[#00e5ff] text-[#00363d] text-xs font-mono font-semibold transition-colors flex items-center gap-1.5 hover:shadow-[0_0_12px_rgba(0,229,255,0.4)]"
              title="Download official PDF CV"
            >
              <span className="material-symbols-outlined text-[15px]">file_download</span>
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1 rounded text-[#A1A1AA] hover:text-[#F4F4F6] transition-colors ml-1"
              aria-label="Close CV preview"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* CV Document Container */}
        <div className="p-6 md:p-8 max-h-[80vh] overflow-y-auto bg-[#0d0e15] text-[#e3e1ec] font-sans">
          {/* Header */}
          <div className="border-b border-[#232733] pb-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#F4F4F6]">{PERSONAL_INFO.name}</h1>
                <p className="text-sm font-mono text-[#00e5ff] mt-0.5">{PERSONAL_INFO.role}</p>
              </div>
              <div className="text-xs font-mono text-[#A1A1AA] space-y-1 sm:text-right">
                <p>{PERSONAL_INFO.location}</p>
                <p>{PERSONAL_INFO.phone}</p>
                <p>{PERSONAL_INFO.email}</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#A1A1AA] leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Core Technical Matrix */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#4edea3] mb-2 font-semibold">
              // Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-[#11131A] p-3 rounded-lg border border-[#232733]">
              <div>
                <span className="text-[#F4F4F6] font-medium block">Generative AI &amp; LLMs:</span>
                <p className="text-[#A1A1AA] mt-0.5">Google Gemini API, LangChain, LangGraph, Prompt Engineering, RAG, ChromaDB, Sentence Embeddings</p>
              </div>
              <div>
                <span className="text-[#F4F4F6] font-medium block">Backend, Data &amp; Tools:</span>
                <p className="text-[#A1A1AA] mt-0.5">Python, SQL (MySQL), FastAPI, Pandas, Streamlit, Git &amp; GitHub, venv</p>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#9cf0ff] mb-2 font-semibold">
              // Featured Projects
            </h2>
            <div className="space-y-2">
              {PROJECTS.slice(0, 5).map((proj) => (
                <div key={proj.id} className="p-2.5 bg-[#11131A] rounded-lg border border-[#232733] text-xs">
                  <div className="flex items-center justify-between font-mono mb-1 gap-2">
                    <span className="font-semibold text-[#F4F4F6]">{proj.title}</span>
                    <span className="text-[#71717A] truncate">{proj.tags.join(' • ')}</span>
                  </div>
                  <p className="text-[#A1A1AA]">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] mb-2 font-semibold">
              // Professional Experience
            </h2>
            <div className="p-3 bg-[#11131A] rounded-lg border border-[#232733]">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-[#F4F4F6]">Gen-AI Intern / Engineer</span>
                <span className="font-mono text-[#4edea3]">Jun 2026 – Aug 2026</span>
              </div>
              <p className="text-xs text-[#c3f5ff] font-mono">Briar Interactive (OPC) Pvt. Ltd. — Dehradun, India</p>
              <ul className="mt-2 space-y-1.5 text-xs text-[#A1A1AA] list-disc list-inside">
                <li>Engineered and evaluated prompt pipelines for token-efficient deterministic JSON outputs.</li>
                <li>Constructed practical conversational chatbot prototypes with state preservation and fallback handling.</li>
                <li>Authored Python FastAPI microservices to integrate model inference streams with low latency.</li>
              </ul>
            </div>
          </div>

          {/* Education & Attestations */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#e1e0ff] mb-2 font-semibold">
              // Education &amp; Certifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-[#11131A] rounded border border-[#232733]">
                <p className="font-semibold text-[#F4F4F6]">{EDUCATION[0].title}</p>
                <p className="text-[#A1A1AA]">{EDUCATION[0].institution}</p>
                <p className="font-mono text-[10px] text-[#71717A] mt-1">{EDUCATION[0].period}</p>
              </div>
              <div className="p-2.5 bg-[#11131A] rounded border border-[#232733]">
                <p className="font-semibold text-[#F4F4F6]">{EDUCATION[2].title}</p>
                <p className="text-[#A1A1AA]">{EDUCATION[2].institution}</p>
                <p className="font-mono text-[10px] text-[#4edea3] mt-1">{EDUCATION[2].period}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
