import { useEffect, useState } from 'react';
import { Award, CheckCircle2, ExternalLink, GraduationCap, MapPin, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CERTIFICATIONS, EDUCATION, type CertificationItem } from '../data/portfolioData';

export default function CredentialsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const getGradient = (accent: CertificationItem['accent']) => {
    if (accent === 'emerald') return 'from-emerald-500/20 via-cyan-500/10 to-slate-900';
    if (accent === 'cyan') return 'from-cyan-500/20 via-blue-500/10 to-slate-900';
    return 'from-blue-600/20 via-cyan-500/10 to-slate-900';
  };

  return (
    <section id="credentials" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Certifications Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-cyan-400">
            04. Certifications &amp; Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Verified cybersecurity training and academic foundation
          </h2>
        </motion.div>

        {/* Certifications Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/45 dark:border-slate-800/90 dark:bg-[#0B1120]/80 dark:hover:border-cyan-400/50"
            >
              {/* Custom Editorial Certificate Preview Artwork (Crisp Vector Seal, No Broken Text) */}
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                aria-label={`Preview ${cert.title} certificate details`}
                className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${getGradient(
                  cert.accent
                )} p-5 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400`}
              >
                {/* Decorative Subtle Security Guilloche Grid */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 opacity-15"
                  viewBox="0 0 120 120"
                  fill="none"
                >
                  <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1" />
                  <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
                    {cert.issuer}
                  </span>
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                </div>

                <div className="relative">
                  <p className="font-mono text-[11px] text-slate-300">
                    Certificate Preview Placeholder
                  </p>
                  <p className="mt-1 font-display text-base font-bold leading-snug text-white">
                    {cert.title}
                  </p>
                </div>
              </button>

              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {cert.issuer} · {cert.focusArea}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {cert.summary}
                </p>

                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-500 dark:text-cyan-400 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                  >
                    View Credential &amp; Verification Info
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-2xl border border-slate-200/90 bg-white/85 p-7 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0B1120]/80 sm:p-9"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-blue-600 dark:text-cyan-400">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs font-medium">Academic Qualification</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950 dark:text-white">
                {EDUCATION.degree}
              </h3>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {EDUCATION.institution}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {EDUCATION.location}
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400 tabular-nums">
                  Graduation Year: {EDUCATION.graduationYear}
                </span>
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-200/80 pt-6 dark:border-slate-800/80 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {EDUCATION.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#090F1E]"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/60 text-white transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-5 w-5" />
              </button>

              <div
                className={`bg-gradient-to-br ${getGradient(
                  activeCert.accent
                )} px-6 py-8 text-white sm:px-8`}
              >
                <p className="font-mono text-xs font-semibold text-cyan-300">
                  {activeCert.issuer} · {activeCert.focusArea}
                </p>
                <h3 id="cert-modal-title" className="mt-2 font-display text-2xl font-bold">
                  {activeCert.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  Awarded to Swamy · Official certificate image &amp; credential link placeholder
                </p>
              </div>

              <div className="space-y-5 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeCert.summary}
                </p>

                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    Covered Competencies
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {activeCert.competencies.map((comp) => (
                      <li key={comp} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <p className="font-semibold text-slate-900 dark:text-slate-200">
                    Verification Link Status
                  </p>
                  <p className="mt-1">{activeCert.verificationPlaceholder}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
