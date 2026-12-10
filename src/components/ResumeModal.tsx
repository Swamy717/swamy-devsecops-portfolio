import { useEffect } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CERTIFICATIONS, EDUCATION, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadTextResume = () => {
    const lines = [
      '========================================================================',
      'SWAMY',
      'Aspiring DevOps | DevSecOps | Cybersecurity Engineer',
      `Location: ${PROFILE.location} | Status: ${PROFILE.availabilityStatus}`,
      `GitHub: ${PROFILE.links.github}`,
      `Email: ${PROFILE.links.emailPlaceholder} (Placeholder)`,
      `LinkedIn: ${PROFILE.links.linkedinPlaceholder} (Placeholder)`,
      '========================================================================',
      '',
      'SUMMARY',
      PROFILE.intro,
      '',
      'EDUCATION',
      `${EDUCATION.degree}`,
      `${EDUCATION.institution} — Graduation Year: ${EDUCATION.graduationYear}`,
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} (${c.issuer})`),
      '',
      'TECHNICAL SKILLS',
      ...SKILL_CATEGORIES.map(
        (cat) =>
          `- ${cat.title}: ${cat.skills
            .map((s) => (s.note ? `${s.name} (${s.note})` : s.name))
            .join(', ')}`
      ),
      '',
      'FEATURED PROJECTS',
      ...PROJECTS.flatMap((p) => [
        `* ${p.title}`,
        `  ${p.description}`,
        `  Technologies: ${p.technologies.join(', ')}`,
      ]),
      '',
      'NOTE: This file is a structured placeholder resume generated from portfolio data.',
      'Replace with your final PDF file before production deployment if desired.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Swamy_DevOps_Cybersecurity_Resume_Placeholder.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#090F1E]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-base font-bold text-slate-950 dark:text-white"
                  >
                    Swamy — Resume Preview (Placeholder Template)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Accurate summary of fresher credentials, skills, and hands-on labs
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Printable Resume Body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6 text-sm sm:p-8">
              <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
                <h4 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {PROFILE.name}
                </h4>
                <p className="mt-1 font-medium text-blue-600 dark:text-cyan-400">
                  {PROFILE.headlineRole}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {PROFILE.location} · github.com/Swamy717 · {PROFILE.links.emailPlaceholder} (Placeholder)
                </p>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold text-slate-500 dark:text-cyan-400">
                  Professional Objective
                </h5>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                  {PROFILE.intro}
                </p>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold text-slate-500 dark:text-cyan-400">
                  Education
                </h5>
                <p className="mt-2 font-semibold text-slate-950 dark:text-white">
                  {EDUCATION.degree}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {EDUCATION.institution} · Graduation Year: {EDUCATION.graduationYear}
                </p>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold text-slate-500 dark:text-cyan-400">
                  Certifications
                </h5>
                <ul className="mt-2 space-y-1.5 text-slate-700 dark:text-slate-300">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.id}>
                      <span className="font-medium text-slate-950 dark:text-white">{c.title}</span>{' '}
                      <span className="text-xs text-slate-500 dark:text-slate-400">· {c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold text-slate-500 dark:text-cyan-400">
                  Technical Skills
                </h5>
                <div className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id}>
                      <strong className="font-semibold text-slate-950 dark:text-white">
                        {cat.title}:
                      </strong>{' '}
                      {cat.skills.map((s) => (s.note ? `${s.name} (${s.note})` : s.name)).join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-semibold text-slate-500 dark:text-cyan-400">
                  Featured Projects
                </h5>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="font-semibold text-slate-950 dark:text-white">
                        {project.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/70">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Swap in your hosted PDF file anytime before deploying.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTextResume}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume (.txt)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
