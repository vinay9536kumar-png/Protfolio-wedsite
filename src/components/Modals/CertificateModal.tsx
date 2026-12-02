import React, { useState } from 'react';
import { Certificate } from '../../types';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const [isZoomed, setIsZoomed] = useState(false);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#090A0F]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#11131A] border border-[#383E52] rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col my-auto transition-all animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-3 border-b border-[#232733] flex items-center justify-between bg-[#181B24]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4edea3]"></span>
            <span className="font-mono text-xs text-[#c3f5ff] font-medium tracking-wider uppercase">
              RECORD_VIEW // {certificate.issuer.toUpperCase()}_{certificate.title.toUpperCase().replace(/[^A-Z0-9]/g, '_').slice(0, 24)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="p-1.5 rounded text-[#A1A1AA] hover:text-[#F4F4F6] hover:bg-[#232733] transition-colors"
              title={isZoomed ? 'Zoom Out' : 'Zoom In'}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isZoomed ? 'zoom_out' : 'zoom_in'}
              </span>
            </button>
            <a
              href={certificate.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded text-[#A1A1AA] hover:text-[#00e5ff] hover:bg-[#232733] transition-colors"
              title="Open full resolution in new tab"
            >
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded text-[#A1A1AA] hover:text-[#F4F4F6] hover:bg-[#232733] transition-colors"
              title="Close modal"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-5 max-h-[82vh] overflow-y-auto flex flex-col items-center">
          <div className={`relative overflow-hidden rounded-lg border border-[#232733] bg-[#090A0F] transition-all duration-300 ${
            isZoomed ? 'max-w-none w-full scale-110 my-6' : 'max-h-[560px] w-auto'
          }`}>
            <img
              src={certificate.imageUrl}
              alt={certificate.title}
              className="w-full h-auto object-contain max-h-[560px] select-none"
            />
          </div>

          {/* Certificate Metadata Breakdown */}
          <div className="mt-5 w-full bg-[#181B24]/70 border border-[#232733] rounded-xl p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#232733] pb-3 mb-3">
              <div>
                <h4 className="font-semibold text-base text-[#F4F4F6]">{certificate.title}</h4>
                <p className="text-xs text-[#00e5ff] font-mono mt-0.5">
                  Issued to: {certificate.fullDetails.recipient} • {certificate.issuer} ({certificate.date})
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#11131A] border border-[#4edea3]/40 rounded text-xs font-mono text-[#4edea3] self-start sm:self-auto">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>AUTHENTICATED RECORD</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[#71717A] font-mono block uppercase">Verification Note</span>
                <p className="text-[#A1A1AA] mt-1 leading-relaxed">{certificate.description}</p>
              </div>
              <div>
                <span className="text-[#71717A] font-mono block uppercase">Verified Competencies</span>
                <ul className="mt-1 space-y-1">
                  {certificate.fullDetails.skillsVerified.map((skill, index) => (
                    <li key={index} className="flex items-center gap-1.5 text-[#e3e1ec]">
                      <span className="material-symbols-outlined text-[#4edea3] text-[14px]">check</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {certificate.fullDetails.signers && (
              <div className="mt-3 pt-2.5 border-t border-[#232733] flex items-center justify-between font-mono text-[11px] text-[#71717A]">
                <span>Signatories: {certificate.fullDetails.signers}</span>
                <span className="text-[#c3f5ff]">{certificate.metaKey}: {certificate.metaValue}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
