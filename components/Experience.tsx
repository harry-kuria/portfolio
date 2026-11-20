import React from 'react';
import { EXPERIENCES } from '../constants';
import { motion } from 'framer-motion';

const FLUID_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 lg:py-28 bg-white border-t border-slate-200/70">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: FLUID_EASE }}
          className="mb-16"
        >
          <p className="text-purple-700 font-bold text-sm tracking-wide mb-2">
            Work History
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
            Production Experience.
          </h2>
        </motion.div>

        <div className="divide-y divide-slate-200/80">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${idx}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: Math.min(idx * 0.05, 0.15), ease: FLUID_EASE }}
              className="py-10 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Left Metadata Column */}
              <div className="lg:col-span-4 space-y-1.5">
                <p className="text-sm font-bold text-slate-950 tabular-nums">
                  {exp.period}
                </p>
                <p className="text-sm font-semibold text-purple-700">
                  {exp.company}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {exp.type} · {exp.location}
                </p>
                <p className="text-xs font-medium text-slate-500 pt-2">
                  {exp.stack.join(' · ')}
                </p>
              </div>

              {/* Right Role & Impact Column */}
              <div className="lg:col-span-8">
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 mb-4">
                  {exp.role}
                </h3>
                <ul className="space-y-3">
                  {exp.description.map((item, iIdx) => (
                    <li
                      key={iIdx}
                      className="text-slate-600 leading-relaxed text-sm sm:text-base pl-4 relative"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-purple-600 rounded-full absolute left-0 top-2.5"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
