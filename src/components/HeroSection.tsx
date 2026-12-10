import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Github, Mail, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import TerminalIntro from './TerminalIntro';

interface HeroSectionProps {
  onOpenResume: () => void;
  onHireMeClick: () => void;
}

export default function HeroSection({ onOpenResume, onHireMeClick }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayedText(PROFILE.typingRoles[0]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1750);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 36);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  const marqueeItems = [
    'DevOps & Automation',
    'DevSecOps Engineering',
    'AWS Cloud Security',
    'SIEM & Log Monitoring',
    'SOC Threat Detection',
    'Docker Containerization',
    'MITRE ATT&CK Analysis',
  ];

  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity, Typing Role, Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            {/* Explicitly requested glowing green Open to Work status indicator */}
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-700 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)] dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
              <span>{PROFILE.availabilityStatus}</span>
            </div>

            <h1 className="font-display text-5xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-lg font-semibold text-slate-800 dark:text-slate-200 sm:text-xl">
              {PROFILE.headlineRole}
            </p>

            {/* Animated Typing Rotation */}
            <div className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm font-medium text-blue-600 dark:text-cyan-400 sm:text-base">
              <span className="text-slate-500 dark:text-slate-400">Role Focus:</span>
              <span>{displayedText}</span>
              <span
                aria-hidden="true"
                className="animate-caret inline-block h-5 w-0.5 bg-blue-600 dark:bg-cyan-400"
              />
            </div>

            {/* Professional Introduction */}
            <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
              {PROFILE.intro}
            </p>

            {/* Four Requested Call-to-Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onHireMeClick}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.7)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:shadow-[0_10px_28px_-10px_rgba(6,182,212,0.55)] dark:hover:bg-cyan-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050811]"
              >
                <Mail className="h-4 w-4" />
                Hire Me
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-2.5 text-sm font-semibold text-slate-900 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700/90 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-slate-800 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-900/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore My Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100/70 dark:border-slate-800 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-900/60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github className="h-4 w-4" />
                GitHub Profile
              </a>
            </div>
          </motion.div>

          {/* Right Column: Equal-height Interactive Terminal Intro */}
          <div className="lg:col-span-5">
            <TerminalIntro />
          </div>
        </div>

        {/* Full-Width Factual Summary Strip Below the Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 gap-6 border-y border-slate-200/80 py-6 dark:border-slate-800/80 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950 dark:text-white">
              Bengaluru, India
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Education</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950 dark:text-white tabular-nums">
              B.Tech CS (Cybersecurity) · 2026
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Certification</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950 dark:text-white">
              EC-Council Certified SOC Analyst
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Practical Portfolio</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-950 dark:text-white tabular-nums">
              4 Cloud, DevOps &amp; SOC Projects
            </p>
          </div>
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-b border-slate-200/70 py-3.5 dark:border-slate-800/60"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium text-slate-500 dark:text-slate-400">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-cyan-500/60">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
