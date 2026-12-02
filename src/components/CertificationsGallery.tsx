import React from 'react';
import { CERTIFICATES } from '../data/portfolioData';
import { Certificate } from '../types';
import { MouseSpotlightCard } from './MouseMotion';

interface CertificationsGalleryProps {
  onSelectCertificate: (cert: Certificate) => void;
}

export const CertificationsGallery: React.FC<CertificationsGalleryProps> = ({
  onSelectCertificate,
}) => {
  return (
    <section id="certifications" className="py-14 border-t border-[#232733]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <span className="font-mono text-xs text-[#00e5ff] uppercase tracking-widest block mb-1">
            // OFFICIAL ATTESTATIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F4F6] tracking-tight">
            Verified Credentials &amp; Certifications
          </h2>
        </div>
        <p className="font-mono text-xs text-[#71717A] mt-2 md:mt-0">[ CRYPTOGRAPHIC &amp; PHYSICAL RECORD ]</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CERTIFICATES.map((cert) => (
          <MouseSpotlightCard
            key={cert.id}
            spotlightColor={cert.badgeType === 'primary' ? 'rgba(0, 229, 255, 0.12)' : 'rgba(78, 222, 163, 0.12)'}
            className="bg-[#11131A] border border-[#232733] hover:border-[#00e5ff]/70 transition-colors rounded-xl group shadow-xl"
          >
            {/* Image Preview Container */}
            <div
              className="relative bg-[#181B24] aspect-[16/10] overflow-hidden border-b border-[#232733] cursor-pointer"
              onClick={() => onSelectCertificate(cert)}
              title="Click to inspect verified certificate"
            >
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11131A] via-transparent to-transparent opacity-40"></div>

              {/* Verified Pill Badge */}
              <div className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-[#090A0F]/90 backdrop-blur-sm rounded text-[10px] font-mono font-semibold text-[#4edea3] border border-[#383E52] flex items-center gap-1">
                <span className="material-symbols-outlined text-[13px]">
                  {cert.badgeType === 'primary' ? 'grade' : 'verified'}
                </span>
                <span>{cert.badgeText}</span>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[#71717A] mb-1.5">
                  <span>{cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>

                <h3 className="text-base font-bold text-[#F4F4F6] group-hover:text-[#00e5ff] transition-colors mb-2">
                  {cert.title}
                </h3>

                <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                  {cert.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#232733] flex items-center justify-between font-mono text-xs">
                <span className="text-[#71717A] truncate max-w-[170px]">
                  {cert.metaKey}: {cert.metaValue}
                </span>
                <button
                  onClick={() => onSelectCertificate(cert)}
                  className="text-[#00e5ff] hover:text-[#F4F4F6] hover:underline font-semibold transition-colors"
                >
                  [ Inspect Record ]
                </button>
              </div>
            </div>
          </MouseSpotlightCard>
        ))}
      </div>
    </section>
  );
};
