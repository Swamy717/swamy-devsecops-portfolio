/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import BackToTop from './components/BackToTop';
import ContactSection from './components/ContactSection';
import CredentialsSection from './components/CredentialsSection';
import CyberVfxCanvas from './components/CyberVfxCanvas';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import OpportunitiesSection from './components/OpportunitiesSection';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem('swamy-portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [resumeOpen, setResumeOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('swamy-portfolio-theme', theme);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleHireMeClick = useCallback((role?: string) => {
    setPrefilledSubject(
      role
        ? `Hiring Inquiry — ${role}`
        : 'Hiring Inquiry — Entry-Level DevOps / DevSecOps / Cybersecurity Role'
    );
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050811] dark:text-slate-100">
        {!loaderDone && <LoadingScreen onComplete={handleLoaderComplete} />}

        {/* Animated Cybersecurity & DevOps Interactive VFX Background */}
        <CyberVfxCanvas theme={theme} />

        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {/* Sticky Navigation Bar */}
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onHireMeClick={() => handleHireMeClick()}
        />

        {/* Primary Content */}
        <main id="main-content" className="relative z-10">
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onHireMeClick={() => handleHireMeClick()}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <CredentialsSection />
          <OpportunitiesSection
            onHireMeClick={handleHireMeClick}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ContactSection
            prefilledSubject={prefilledSubject}
            onOpenResume={() => setResumeOpen(true)}
          />
        </main>

        <Footer />
        <BackToTop />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
