import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import TechIcon from './TechIcon';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const getAccentClasses = (accent: 'blue' | 'cyan' | 'emerald') => {
    if (accent === 'emerald') {
      return {
        iconBox:
          'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/12 dark:text-emerald-400 group-hover:bg-emerald-500/20',
        hoverBorder: 'hover:border-emerald-500/45 dark:hover:border-emerald-400/45',
      };
    }
    if (accent === 'cyan') {
      return {
        iconBox:
          'bg-cyan-500/10 text-cyan-700 dark:bg-cyan-500/12 dark:text-cyan-400 group-hover:bg-cyan-500/20',
        hoverBorder: 'hover:border-cyan-500/45 dark:hover:border-cyan-400/45',
      };
    }
    return {
      iconBox:
        'bg-blue-500/10 text-blue-600 dark:bg-blue-500/12 dark:text-blue-400 group-hover:bg-blue-500/20',
      hoverBorder: 'hover:border-blue-500/45 dark:hover:border-blue-400/45',
    };
  };

  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium text-blue-600 dark:text-cyan-400">
              02. Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Core competencies across cloud, automation, and defense
            </h2>
          </motion.div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 p-1.5 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/75"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? 'bg-blue-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {category.title.split(' & ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="mt-12 space-y-12">
          {visibleCategories.map((category) => {
            const accent = getAccentClasses(category.accent);
            return (
              <div key={category.id}>
                <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-200/80 pb-3.5 dark:border-slate-800/80 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{category.summary}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.04, 0.2),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`group flex items-start gap-4 rounded-xl border border-slate-200/90 bg-white/80 p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 dark:border-slate-800/85 dark:bg-[#0B1120]/75 ${accent.hoverBorder}`}
                    >
                      <motion.div
                        whileHover={{ rotate: -6, scale: 1.06 }}
                        transition={{ duration: 0.18 }}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${accent.iconBox}`}
                      >
                        <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <h4 className="font-display text-[15px] font-semibold text-slate-950 dark:text-white">
                            {skill.name}
                          </h4>
                          {skill.note && (
                            <span className="font-mono text-[11px] font-medium text-blue-600 dark:text-cyan-400">
                              {skill.note}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {skill.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
