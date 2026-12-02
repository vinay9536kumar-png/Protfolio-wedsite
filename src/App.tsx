/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsTicker } from './components/MetricsTicker';
import { SkillsMatrix } from './components/SkillsMatrix';
import { WorkExperience } from './components/WorkExperience';
import { FeaturedProjects } from './components/FeaturedProjects';
import { CertificationsGallery } from './components/CertificationsGallery';
import { EducationSection } from './components/EducationSection';
import { EndorsementsSection } from './components/EndorsementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CertificateModal } from './components/Modals/CertificateModal';
import { ProjectPlaygroundModal } from './components/Modals/ProjectPlaygroundModal';
import { ResumeModal } from './components/Modals/ResumeModal';
import { ToastContainer } from './components/Toast';
import { CursorSpotlight } from './components/MouseMotion';
import { Project, Certificate, ToastMessage } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Add toast notification with auto-dismiss
  const addToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Scroll spy to update active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'skills', 'experience', 'projects', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#090A0F] text-[#e3e1ec] min-h-screen selection:bg-[#00e5ff] selection:text-[#00363d] relative">
      {/* Global Mouse Motion Spotlight */}
      <CursorSpotlight />

      {/* Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
        onCopyNotice={(msg) => addToast(msg)}
      />

      {/* Main Container */}
      <main className="w-full pt-20 bg-[#090A0F] min-h-screen relative overflow-hidden">
        {/* Ambient Glows */}
        <div className="relative w-full max-w-[1280px] mx-auto px-6 overflow-hidden">
          <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#00e5ff]/10 blur-[130px] rounded-full pointer-events-none"></div>
          <div className="absolute top-48 right-10 w-80 h-80 bg-[#4edea3]/10 blur-[110px] rounded-full pointer-events-none"></div>

          {/* 1. Hero Section */}
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onCopyNotice={(msg) => addToast(msg)}
          />

          {/* Metrics Ticker */}
          <MetricsTicker />

          {/* 2. Skills & Competencies */}
          <SkillsMatrix />

          {/* 3. Work Experience Timeline */}
          <WorkExperience />

          {/* 4. Featured Projects Grid with Interactive Sandbox Launchers */}
          <FeaturedProjects
            onSelectProject={(project) => setSelectedProject(project)}
          />

          {/* 5. Verified Credentials & Certifications */}
          <CertificationsGallery
            onSelectCertificate={(cert) => setSelectedCertificate(cert)}
          />

          {/* 6. Academic Foundations */}
          <EducationSection />

          {/* 7. Professional Endorsements */}
          <EndorsementsSection />

          {/* 8. Interactive Contact Console */}
          <ContactSection onCopyNotice={(msg) => addToast(msg)} />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      <ProjectPlaygroundModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCopyNotice={(msg) => addToast(msg)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onCopyNotice={(msg) => addToast(msg)}
      />

      {/* Toast Feedback */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
