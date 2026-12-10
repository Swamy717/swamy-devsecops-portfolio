import { ArrowRight, Briefcase, Download, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, TARGET_ROLES } from '../data/portfolioData';

interface OpportunitiesSectionProps {
  onHireMeClick: (role?: string) => void;
  onOpenResume: () => void;
}

export default function OpportunitiesSection({
  onHireMeClick,
  onOpenResume,
}: OpportunitiesSectionProps) {
  return (
    <section id="opportunities" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/85 p-8 backdrop-blur-xl dark:border-cyan-500/25 dark:bg-gradient-to-br dark:from-[#0B1325]/95 dark:via-[#080F1E]/95 dark:to-[#071520]/95 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-700 shadow-[0_0_24px_-6px_rgba(16,185,129,0.45)] dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                <span>{PROFILE.availabilityStatus}</span>
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Let&apos;s Build Something Secure Together
              </h2>

              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                I am actively seeking entry-level full-time roles, internships, and apprenticeships
                where I can apply my Computer Science (Cybersecurity) training, EC-Council CSA
                certification, and hands-on AWS, Docker, and SIEM skills.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 shrink-0">
              <MapPin className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
              <span>Preferred Location: {PROFILE.location}</span>
            </div>
          </div>

          {/* Target Roles Grid */}
          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {TARGET_ROLES.map((role) => (
              <button
                key={role.title}
                type="button"
                onClick={() => onHireMeClick(role.title)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-slate-50/75 px-4 py-4 text-left transition-all duration-150 hover:border-blue-500/50 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-400/50 dark:hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                    <p className="truncate font-display text-sm font-semibold text-slate-950 dark:text-white">
                      {role.title}
                    </p>
                  </div>
                  <p className="mt-1 pl-6 text-xs text-slate-500 dark:text-slate-400">
                    {role.track}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-cyan-400" />
              </button>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-8 dark:border-slate-800/80">
            <button
              type="button"
              onClick={() => onHireMeClick()}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(37,99,235,0.7)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:shadow-[0_12px_30px_-10px_rgba(6,182,212,0.55)] dark:hover:bg-cyan-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              Hire Me
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
