import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { MouseSpotlightCard } from './MouseMotion';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="py-14 border-t border-[#232733]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs text-[#00e5ff] uppercase tracking-widest block mb-1">
            // PRODUCTION APPS &amp; REPOSITORIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight">
            Featured LLM &amp; Gen-AI Projects
          </h2>
        </div>
        <p className="font-mono text-xs text-[#71717A] mt-2 md:mt-0">
          [ {PROJECTS.length} DEPLOYABLE MODULES ]
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((project) => {
          const isWide = project.spanCols === 2;
          const spotlightColor =
            project.colorType === 'secondary'
              ? 'rgba(78, 222, 163, 0.12)'
              : 'rgba(0, 229, 255, 0.12)';

          return (
            <MouseSpotlightCard
              key={project.id}
              spotlightColor={spotlightColor}
              className={`p-6 bg-[#11131A] border border-[#232733] hover:border-[#00e5ff]/70 transition-colors rounded-xl group shadow-lg ${
                isWide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider truncate ${
                        project.colorType === 'secondary'
                          ? 'text-[#4edea3]'
                          : project.colorType === 'fixed'
                          ? 'text-[#9cf0ff]'
                          : 'text-[#00e5ff]'
                      }`}
                    >
                      {project.code}
                    </span>
                    {project.isNew && (
                      <span className="px-1.5 py-0.5 bg-[#00e5ff]/15 border border-[#00e5ff]/40 rounded font-mono text-[9px] font-bold text-[#00e5ff] tracking-wider shrink-0">
                        CV_FEATURED
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-mono text-[#bac9cc] hover:text-[#00e5ff] transition-colors flex items-center gap-1"
                        title="Open GitHub Repository"
                      >
                        <span className="material-symbols-outlined text-[14px]">code</span>
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-mono text-[#4edea3] hover:text-[#F4F4F6] transition-colors flex items-center gap-1"
                        title="Open Live Streamlit App"
                      >
                        <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                        <span>Live</span>
                      </a>
                    )}
                    <span className="w-2 h-2 rounded-full bg-[#4edea3] ring-2 ring-[#4edea3]/20"></span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#F4F4F6] group-hover:text-[#00e5ff] transition-colors mb-2">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-[#181B24] border border-[#383E52] rounded font-mono text-[11px] text-[#e3e1ec]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom Action Strip */}
                <div className="pt-3 border-t border-[#232733] flex items-center justify-between font-mono text-xs gap-2">
                  <span className="text-[#71717A] truncate">
                    {project.metaKey}: {project.metaValue}
                  </span>
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-[#00e5ff] hover:text-[#F4F4F6] hover:underline font-semibold flex items-center gap-1 transition-colors shrink-0"
                  >
                    <span>{project.actionText}</span>
                  </button>
                </div>
              </div>
            </MouseSpotlightCard>
          );
        })}
      </div>
    </section>
  );
};
