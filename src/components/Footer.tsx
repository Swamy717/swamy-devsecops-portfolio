import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/80 bg-white/75 py-12 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#050811]/85">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-wide text-slate-950 dark:text-white">
              SWAMY | DevOps • DevSecOps • Cybersecurity
            </p>
            <p className="mt-1.5 font-mono text-xs text-blue-600 dark:text-cyan-400">
              &ldquo;Automate. Secure. Deploy. Innovate.&rdquo;
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Designed with passion for technology and security.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Swamy GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Swamy LinkedIn Placeholder"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label="Contact Swamy via Email Form"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              © 2026 Swamy. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
