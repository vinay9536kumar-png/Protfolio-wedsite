import React from 'react';
import { ENDORSEMENTS } from '../data/portfolioData';
import { MouseSpotlightCard } from './MouseMotion';

export const EndorsementsSection: React.FC = () => {
  return (
    <section className="py-14 border-t border-[#232733]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs text-[#00e5ff] uppercase tracking-widest block mb-1">
            // PEER &amp; MENTOR REPUTATION
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight">
            Professional Endorsements
          </h2>
        </div>
        <p className="font-mono text-xs text-[#71717A] mt-2 md:mt-0">[ DIRECT TESTIMONY ]</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ENDORSEMENTS.map((end) => (
          <MouseSpotlightCard
            key={end.id}
            spotlightColor="rgba(78, 222, 163, 0.1)"
            className="p-6 sm:p-7 bg-[#11131A] border border-[#232733] hover:border-[#383E52] transition-colors rounded-xl shadow-xl"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#181B24] border border-[#383E52] flex items-center justify-center text-[#00e5ff]">
                  <span className="material-symbols-outlined text-[20px]">{end.icon}</span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#F4F4F6]">{end.name}</h3>
                  <p className={`font-mono text-xs ${end.accentColor}`}>{end.role}</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#A1A1AA] italic leading-relaxed mb-6">
                {end.quote}
              </p>
            </div>

            <div className="flex items-center justify-between font-mono text-xs text-[#71717A] border-t border-[#232733] pt-3">
              <span>Affiliation: {end.affiliation}</span>
              <span className="text-[#4edea3] font-bold font-mono">{end.status}</span>
            </div>
          </MouseSpotlightCard>
        ))}
      </div>
    </section>
  );
};
