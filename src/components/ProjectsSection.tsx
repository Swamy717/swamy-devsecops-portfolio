import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, Github, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-600 dark:text-cyan-400">
              03. Featured Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Hands-on DevOps, Cloud, and Security Engineering Labs
            </h2>
          </div>

          <a
            href="https://github.com/Swamy717"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-500 dark:text-cyan-400 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
          >
            View GitHub Profile
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/45 hover:shadow-[0_24px_48px_-24px_rgba(37,99,235,0.28)] dark:border-slate-800/90 dark:bg-[#0B1120]/80 dark:hover:border-cyan-400/50 dark:hover:shadow-[0_24px_48px_-24px_rgba(6,182,212,0.22)]"
            >
              {/* Project Screenshot / Visual */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={`${project.title} visual architecture preview`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 p-6 text-center text-slate-200">
                    <Layers className="h-9 w-9 text-cyan-400" />
                    <p className="mt-3 font-display text-base font-semibold">{project.title}</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-5 pb-4 pt-12">
                  <span className="font-mono text-xs font-medium text-cyan-300">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 opacity-90 transition-opacity group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5" />
                    Inspect
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                {/* Clean Unboxed Technology List with Typographic Separators */}
                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-600 dark:text-cyan-300/90">
                    {project.technologies.map((tech, tIdx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {tIdx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:bg-cyan-500 dark:hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {project.demoStatus === 'lab-walkthrough'
                      ? 'Lab Walkthrough'
                      : 'Architecture Preview'}
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Lightbox / Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#090F1E]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950/75 text-white backdrop-blur-md transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} visual overview`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-900 text-cyan-400">
                    <Layers className="h-10 w-10" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent px-6 pb-5 pt-16">
                  <p className="font-mono text-xs font-medium text-cyan-300">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    Key Implementation Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    Workflow &amp; Architecture Flow
                  </h4>
                  <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedProject.architectureSteps.map((step, sIdx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                      >
                        <span className="font-mono font-semibold text-blue-600 dark:text-cyan-400 tabular-nums">
                          0{sIdx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800/80 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedProject.githubPlaceholderNote}
                  </p>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" />
                    Open GitHub Profile
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
