import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';

const FLUID_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-white overflow-hidden border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT COLUMN - EDITORIAL PORTRAIT */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: FLUID_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative w-full max-w-[440px] mx-auto">
              <div
                style={{
                  borderRadius: '28px',
                  border: '1px solid rgba(139, 92, 246, 0.14)',
                  boxShadow: '0 24px 60px rgba(76, 29, 149, 0.08)',
                }}
                className="relative overflow-hidden bg-slate-950"
              >
                <img
                  src={IMAGES.about}
                  alt="Harrison Kuria portrait"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[460px] sm:h-[540px] object-cover object-[center_24%] select-none hover:scale-[1.015] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="absolute bottom-0 inset-x-0 h-24 pointer-events-none bg-gradient-to-t from-slate-950/50 via-slate-950/15 to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - ENGINEERING APPROACH */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06, ease: FLUID_EASE }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <p className="text-purple-700 font-bold text-sm tracking-wide mb-3">
              About &amp; Engineering Philosophy
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 leading-[1.1] tracking-[-0.03em] mb-6 text-balance">
              Bridging cross-platform mobile UX with{' '}
              <span className="hero-highlight-gradient">systems-grade Go backends</span>.
            </h2>

            <div className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 space-y-4 max-w-[640px]">
              <p>
                I'm Harrison Kuria—a software engineer focused on owning the full path from mobile glass to backend database. Whether shipping unified{' '}
                <span className="text-slate-900 font-semibold">Android &amp; iOS apps in Flutter</span>, writing native{' '}
                <span className="text-slate-900 font-semibold">Kotlin &amp; Jetpack Compose</span> modules and Platform Channels, or designing concurrent{' '}
                <span className="text-slate-900 font-semibold">Go microservices</span>, I optimize for reliability under real-world network and device constraints.
              </p>
              <p>
                My strongest work sits at the boundary between client and server—offline-first synchronization, idempotent financial ledgers, hardware integrations, and developer-friendly SDKs that teams actually enjoy maintaining.
              </p>
            </div>

            {/* CORE STACK PILLARS (FLUTTER · KOTLIN · GO) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9">
              <div className="rounded-2xl p-4 bg-[#FAF9FF] border border-slate-200/80 hover:border-purple-300/80 hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-2 mb-1.5">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37z" fill="#47C5FB" />
                    <path d="M14.314 11.072L7.857 17.53l6.457 6.47h7.37l-6.457-6.47 6.457-6.458h-7.37z" fill="#00569E" />
                    <path d="M11.543 21.224l4.185-1.152-1.414-2.543-2.771 3.695z" fill="#00B5F8" />
                  </svg>
                  <span className="font-bold text-slate-950 text-sm">Flutter</span>
                  <span className="text-xs text-slate-500">· iOS &amp; Android</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Shared Dart architecture, 60fps UI &amp; native Platform Channels.
                </p>
              </div>

              <div className="rounded-2xl p-4 bg-[#FAF9FF] border border-slate-200/80 hover:border-purple-300/80 hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-2 mb-1.5">
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <defs>
                      <linearGradient id="aboutKotlinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7F52FF" />
                        <stop offset="50%" stopColor="#C711E1" />
                        <stop offset="100%" stopColor="#E4485D" />
                      </linearGradient>
                    </defs>
                    <path d="M24 24H0V0h24L12 12z" fill="url(#aboutKotlinGrad)" />
                  </svg>
                  <span className="font-bold text-slate-950 text-sm">Kotlin</span>
                  <span className="text-xs text-slate-500">· Native Android</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jetpack Compose, Room DB offline sync, NFC &amp; published SDKs.
                </p>
              </div>

              <div className="rounded-2xl p-4 bg-[#FAF9FF] border border-slate-200/80 hover:border-purple-300/80 hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center gap-2 mb-1.5">
                  <svg className="w-4 h-3 text-[#00ACD7] shrink-0" viewBox="0 0 24 14" fill="currentColor" aria-hidden="true">
                    <path d="M0 2h7v2H0V2zm2 4h6v2H2V6zm3 4h4v2H5v-2z" opacity="0.85" />
                    <path d="M12 0c-3.3 0-6 2.7-6 6s2.7 6 6 6c1.9 0 3.6-.9 4.7-2.3l-1.8-1.4c-.7.9-1.8 1.5-2.9 1.5-2.2 0-4-1.8-4-4s1.8-4 4-4c1.6 0 3 1 3.6 2.4h-3.6v2.2h6.2C18 2.8 15.3 0 12 0z" />
                  </svg>
                  <span className="font-bold text-slate-950 text-sm">Go</span>
                  <span className="text-xs text-slate-500">· Backend</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Concurrent microservices, gRPC/Protobuf &amp; idempotent ledgers.
                </p>
              </div>
            </div>

            {/* ENGINEERING PRINCIPLES */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200/80 mb-8">
              <div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">
                  01. Offline-First Resilience
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mobile apps designed to remain fast and consistent even on flaky 2G/3G networks.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">
                  02. Correctness Under Load
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Idempotent webhooks, optimistic locking, and strict transactional boundaries in Go.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-950 mb-1">
                  03. Pragmatic Architecture
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Clean modules, testable contracts, and zero-friction CI/CD to App Store &amp; Play Store.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 hover:-translate-y-0.5 active:scale-[0.98] text-white font-semibold text-sm transition-all duration-200 inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Discuss a Role or Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-white text-slate-800 font-semibold text-sm border border-slate-200 hover:border-purple-300 hover:text-purple-700 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
              >
                Explore Case Studies
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
