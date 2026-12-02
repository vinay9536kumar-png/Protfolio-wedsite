import React from 'react';
import { METRICS } from '../data/portfolioData';

export const MetricsTicker: React.FC = () => {
  return (
    <section className="py-4 border-y border-[#232733] grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#11131A]/50 my-8 rounded-xl">
      {METRICS.map((metric, idx) => (
        <div
          key={idx}
          className={`flex flex-col items-center justify-center text-center p-3 ${
            idx > 0 ? 'md:border-l md:border-[#232733]' : ''
          }`}
        >
          <span className={`font-mono text-3xl sm:text-4xl font-bold tracking-tight ${metric.colorClass}`}>
            {metric.value}
          </span>
          <span className="font-mono text-[11px] text-[#71717A] mt-1 uppercase tracking-wider">
            {metric.label}
          </span>
        </div>
      ))}
    </section>
  );
};
