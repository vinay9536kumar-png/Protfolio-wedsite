import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { MouseSpotlightCard } from './MouseMotion';

export const EducationSection: React.FC = () => {
  return (
    <section className="py-14 border-t border-[#232733]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs text-[#4edea3] uppercase tracking-widest block mb-1">
            // ACADEMIC FOUNDATIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight">
            Education &amp; Training Credentials
          </h2>
        </div>
        <p className="font-mono text-xs text-[#71717A] mt-2 md:mt-0">[ RECORD_SET ]</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {EDUCATION.map((edu) => (
          <MouseSpotlightCard
            key={edu.id}
            spotlightColor="rgba(0, 229, 255, 0.09)"
            className="p-6 bg-[#11131A] border border-[#232733] hover:border-[#383E52] transition-colors rounded-xl shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`font-mono text-xs font-semibold ${edu.badgeColor}`}>
                  {edu.badge}
                </span>
                <span className="font-mono text-xs text-[#71717A]">{edu.period}</span>
              </div>
              <h3 className="text-lg font-bold text-[#F4F4F6] mb-1">{edu.title}</h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                {edu.institution}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[#232733] font-mono text-xs text-[#71717A]">
              {edu.note}
            </div>
          </MouseSpotlightCard>
        ))}
      </div>
    </section>
  );
};
