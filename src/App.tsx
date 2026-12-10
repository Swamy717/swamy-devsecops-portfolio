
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

        {/* Loading Screen */}
        {!loaderDone && (
          <LoadingScreen onComplete={handleLoaderComplete} />
        )}

        {/* Animated Cybersecurity & DevOps Background */}
        <CyberVfxCanvas theme={theme} />

        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {/* Navigation Bar */}
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onHireMeClick={() => handleHireMeClick()}
        />

        {/* Primary Content */}
        <main id="main-content" className="relative z-10">

          {/* Homepage Promotional Banner */}
          <section
            aria-label="Career opportunities"
            className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8"
          >
            <div className="flex flex-col items-center justify-between gap-5 rounded-xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 px-6 py-5 text-white shadow-lg sm:flex-row">

              {/* Banner Content */}
              <div className="min-w-0 text-center sm:text-left">

                {/* Open to Work Status */}
                <div className="mb-2 flex items-center justify-center gap-2 sm:justify-start">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full bg-green-400"
                  />

                  <span className="text-sm font-semibold tracking-wider text-green-400">
                    OPEN TO WORK
                  </span>
                </div>

                {/* Banner Heading */}
                <h2 className="text-lg font-bold sm:text-xl">
                  Available for Entry-Level Opportunities
                </h2>

                {/* Career Roles */}
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  DevOps | DevSecOps | Cybersecurity | Cloud Security
                </p>

              </div>

              {/* Hire Me Button */}
              <button
                type="button"
                onClick={() => handleHireMeClick()}
                className="w-full shrink-0 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:w-auto"
              >
                Hire Me
              </button>

            </div>
          </section>

          {/* Hero Section */}
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onHireMeClick={() => handleHireMeClick()}
          />

          {/* About Section */}
          <AboutSection />

          {/* Skills Section */}
          <SkillsSection />

          {/* Projects Section */}
          <ProjectsSection />

          {/* Certifications Section */}
          <CredentialsSection />

          {/* Career Opportunities */}
          <OpportunitiesSection
            onHireMeClick={handleHireMeClick}
            onOpenResume={() => setResumeOpen(true)}
          />

          {/* Contact Section */}
          <ContactSection
            prefilledSubject={prefilledSubject}
            onOpenResume={() => setResumeOpen(true)}
          />

        </main>

        {/* Footer */}
        <Footer />

        {/* Back to Top */}
        <BackToTop />

        {/* Resume Modal */}
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

      </div>
    </MotionConfig>
  );
}
