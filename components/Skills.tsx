import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../constants';
import { Code2, Smartphone, Server, Cloud, Check, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FLUID_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(
    SKILL_CATEGORIES[0]?.category || ''
  );

  const getIcon = (category: string) => {
    if (category.includes('Mobile')) return <Smartphone className="w-5 h-5" />;
    if (category.includes('Backend')) return <Server className="w-5 h-5" />;
    if (category.includes('Cloud')) return <Cloud className="w-5 h-5" />;
    if (category.includes('Web')) return <Code2 className="w-5 h-5" />;
    return <Terminal className="w-5 h-5" />;
  };

  const selectedData = SKILL_CATEGORIES.find((c) => c.category === activeCategory);

  return (
    <section id="skills" className="py-24 lg:py-28 bg-[#FAF9FF] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: FLUID_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <p className="text-purple-700 font-bold text-sm tracking-wide mb-2">
              Core Competencies
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
              Mobile &amp; Go Ecosystem.
            </h2>
          </div>
          <p className="max-w-md text-slate-600 text-sm sm:text-base leading-relaxed">
            Select a discipline to view production capabilities across Flutter, native Kotlin, iOS &amp; Android releases, and Go backend architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = activeCategory === cat.category;
            return (
              <motion.button
                type="button"
                key={cat.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: FLUID_EASE }}
                onClick={() => setActiveCategory(cat.category)}
                className={`relative text-left p-7 rounded-3xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col overflow-hidden ${
                  isActive
                    ? 'border-purple-500 bg-white shadow-[0_18px_40px_-14px_rgba(124,58,237,0.16)] -translate-y-0.5'
                    : 'border-slate-200/80 bg-white/90 hover:border-purple-300 hover:-translate-y-0.5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-purple-600 via-violet-500 to-sky-500"
                  />
                )}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-200 ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/25'
                      : 'bg-purple-50 text-purple-700 border border-purple-100'
                  }`}
                >
                  {getIcon(cat.category)}
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-5">
                  {cat.category}
                </h3>
                <ul className="space-y-3 flex-1">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start text-slate-600 font-medium text-sm gap-2.5"
                    >
                      <Check className="w-4 h-4 text-purple-600 mt-0.5 shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 min-h-[96px]">
          <AnimatePresence mode="wait">
            {selectedData && (
              <motion.div
                key={selectedData.category}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: FLUID_EASE }}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-slate-950 font-bold text-base">
                    {selectedData.category} Focus
                  </p>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed max-w-3xl">
                    {selectedData.summary}
                  </p>
                </div>
                <a
                  href="#projects"
                  className="text-sm font-semibold text-purple-700 hover:text-purple-800 whitespace-nowrap shrink-0 transition-colors"
                >
                  See related projects →
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
