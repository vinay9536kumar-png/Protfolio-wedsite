import React from 'react';
import { MouseSpotlightCard } from './MouseMotion';

export const SkillsMatrix: React.FC = () => {
  return (
    <section id="skills" className="py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs text-[#00e5ff] uppercase tracking-widest block mb-1">
            // ARCHITECTURE &amp; TOOLING
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight">
            Core Competencies &amp; Technical Matrix
          </h2>
        </div>
        <p className="font-mono text-xs text-[#71717A] mt-2 md:mt-0">[ STACK_INTEGRITY :: CERTIFIED ]</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Generative AI & LLMs Bento Card */}
        <MouseSpotlightCard
          spotlightColor="rgba(0, 229, 255, 0.12)"
          className="md:col-span-2 p-6 sm:p-7 bg-[#11131A] border border-[#232733] hover:border-[#00e5ff]/70 transition-colors rounded-xl group shadow-lg"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#181B24] border border-[#383E52] flex items-center justify-center text-[#00e5ff]">
              <span className="material-symbols-outlined text-[24px]">psychology</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#F4F4F6]">Generative AI &amp; LLM Engineering</h3>
              <p className="font-mono text-xs text-[#71717A]">Primary Domain Focus</p>
            </div>
          </div>

          <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
            Designing contextual prompting frameworks, retrieval-augmented generation pipelines, multi-agent LangGraph workflows, and vector search systems powered by Google Gemini and ChromaDB.
          </p>

          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-[#181B24] border border-[#383E52] rounded font-mono text-xs text-[#00e5ff] font-medium">
              Google Gemini API
            </span>
            <span className="px-2.5 py-1 bg-[#181B24] border border-[#383E52] rounded font-mono text-xs text-[#F4F4F6]">
              LangChain &amp; LangGraph
            </span>
            <span className="px-2.5 py-1 bg-[#181B24] border border-[#383E52] rounded font-mono text-xs text-[#4edea3]">
              RAG Systems
            </span>
            <span className="px-2.5 py-1 bg-[#181B24] border border-[#383E52] rounded font-mono text-xs text-[#F4F4F6]">
              ChromaDB &amp; Embeddings
            </span>
            <span className="px-2.5 py-1 bg-[#181B24] border border-[#383E52] rounded font-mono text-xs text-[#A1A1AA]">
              Prompt Engineering
            </span>
          </div>
        </MouseSpotlightCard>

        {/* Backend & APIs Bento Card */}
        <MouseSpotlightCard
          spotlightColor="rgba(78, 222, 163, 0.12)"
          className="p-6 sm:p-7 bg-[#11131A] border border-[#232733] hover:border-[#4edea3]/70 transition-colors rounded-xl shadow-lg"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-[#181B24] border border-[#383E52] flex items-center justify-center text-[#4edea3] mb-4">
              <span className="material-symbols-outlined text-[24px]">terminal</span>
            </div>
            <h3 className="text-lg font-bold text-[#F4F4F6] mb-1">Backend &amp; Data</h3>
            <p className="font-mono text-xs text-[#71717A] mb-5">Service Infrastructure</p>
          </div>

          <div className="flex flex-col gap-2.5 text-xs text-[#A1A1AA]">
            <div className="flex items-center justify-between border-b border-[#232733] pb-1.5">
              <span className="font-medium text-[#e3e1ec]">Python &amp; FastAPI</span>
              <span className="font-mono text-[11px] text-[#00e5ff] font-semibold">Primary</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#232733] pb-1.5">
              <span className="font-medium text-[#e3e1ec]">SQL (MySQL) &amp; Pandas</span>
              <span className="font-mono text-[11px] text-[#4edea3] font-semibold">Analytics</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#232733] pb-1.5">
              <span className="font-medium text-[#e3e1ec]">Streamlit Dashboards</span>
              <span className="font-mono text-[11px] text-[#bac9cc]">Live UI</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-[#e3e1ec]">Git, GitHub &amp; venv</span>
              <span className="font-mono text-[11px] text-[#bac9cc]">Workflow</span>
            </div>
          </div>
        </MouseSpotlightCard>

        {/* Core Strengths Bento Card */}
        <MouseSpotlightCard
          spotlightColor="rgba(156, 240, 255, 0.12)"
          className="p-6 sm:p-7 bg-[#11131A] border border-[#232733] hover:border-[#4edea3]/70 transition-colors rounded-xl shadow-lg"
        >
          <div>
            <div className="w-10 h-10 rounded-lg bg-[#181B24] border border-[#383E52] flex items-center justify-center text-[#9cf0ff] mb-4">
              <span className="material-symbols-outlined text-[24px]">verified_user</span>
            </div>
            <h3 className="text-lg font-bold text-[#F4F4F6] mb-1">Core Strengths</h3>
            <p className="font-mono text-xs text-[#71717A] mb-4">Execution Mindset</p>
          </div>

          <ul className="space-y-2 text-xs text-[#A1A1AA]">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[16px]">check_circle</span>
              <span className="text-[#e3e1ec]">Problem Solving Mindset</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[16px]">check_circle</span>
              <span className="text-[#e3e1ec]">Attention to Detail</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[16px]">check_circle</span>
              <span className="text-[#e3e1ec]">Quick Learner</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[16px]">check_circle</span>
              <span className="text-[#e3e1ec]">Team Collaboration</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4edea3] text-[16px]">check_circle</span>
              <span className="text-[#e3e1ec]">Self-Motivated Execution</span>
            </li>
          </ul>
        </MouseSpotlightCard>
      </div>
    </section>
  );
};
