import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Check, Package, FileText } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES, PERSONAL_INFO } from '../constants';
import TechCard from './TechCard';
import FloatingCard from './FloatingCard';
import Stats from './Stats';

const FLUID_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Hero: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const topCardY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const bottomCardY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const requestCvMailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    'CV Request — Mobile (Flutter/Kotlin) & Go Backend Role'
  )}&body=${encodeURIComponent(
    "Hi Harrison,\n\nI came across your portfolio and would like to request a copy of your latest CV for an engineering role we're hiring for.\n\nRole / Company:\n"
  )}`;

  useEffect(() => {
    if (imgRef.current?.complete) {
      setImageLoaded(true);
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-white"
    >
      {/* Subtle atmospheric lavender ambient light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute top-[-5%] right-[-5%] w-[60vw] h-[60vw] max-w-[820px] max-h-[820px] rounded-full blur-[140px] opacity-35"
          style={{
            background:
              'radial-gradient(circle at 60% 40%, rgba(233, 213, 255, 0.70) 0%, rgba(216, 180, 254, 0.30) 45%, transparent 75%)',
          }}
        />
        <div
          className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] max-w-[520px] max-h-[520px] rounded-full blur-[140px] opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(243, 232, 255, 0.75) 0%, rgba(233, 213, 255, 0.35) 50%, transparent 80%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* TWO-COLUMN HERO SPLIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: FLUID_EASE }}
            className="lg:col-span-7 flex flex-col justify-center text-left max-w-[680px]"
          >
            {/* Clean Unboxed Identity & Availability Kicker */}
            <p className="text-xs sm:text-sm font-semibold text-slate-600 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-purple-700 font-bold">{PERSONAL_INFO.name}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{PERSONAL_INFO.location}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-700">Open to Mobile &amp; Go Roles</span>
            </p>

            {/* MAIN HEADLINE */}
            <h1 className="text-[36px] sm:text-[46px] md:text-[52px] lg:text-[58px] font-black text-slate-950 leading-[1.08] tracking-[-0.035em] mb-5 font-sans text-balance">
              Engineering{' '}
              <span className="hero-highlight-word">
                <span className="hero-highlight-gradient">Flutter &amp; Kotlin</span>
              </span>{' '}
              apps &amp; resilient{' '}
              <span className="hero-highlight-word">
                <span className="hero-highlight-gradient">Go backends</span>
              </span>
              .
            </h1>

            {/* STACK SUBHEADLINE */}
            <div className="text-base sm:text-lg font-bold tracking-tight mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans">
              <span className="text-[#0284C7]">Android &amp; iOS (Flutter)</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-purple-700">Native Kotlin &amp; Compose</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-800">High-Concurrency Go</span>
            </div>

            {/* PROOF-DRIVEN DESCRIPTION */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-[600px] font-normal mb-8 font-sans">
              Creator of{' '}
              <a
                href="#projects"
                className="font-semibold text-slate-900 underline decoration-purple-300 underline-offset-4 hover:decoration-purple-600 transition-colors"
              >
                BomaPay
              </a>{' '}
              (Google Play),{' '}
              <a
                href="https://github.com/marketplace/actions/flutcheck"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 underline decoration-purple-300 underline-offset-4 hover:decoration-purple-600 transition-colors"
              >
                FlutCheck
              </a>{' '}
              (GitHub Marketplace), and{' '}
              <a
                href="https://github.com/harry-kuria/SpotX"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 underline decoration-purple-300 underline-offset-4 hover:decoration-purple-600 transition-colors"
              >
                SpotX
              </a>{' '}
              (Maven Central). I own the full mobile-to-server stack—building cross-platform Flutter apps, native Kotlin bridges, and fault-tolerant Go microservices.
            </p>

            {/* PRIMARY & SECONDARY CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-7">
              <a
                href="#projects"
                className="group px-7 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm sm:text-base shadow-md shadow-purple-600/20 hover:shadow-lg hover:shadow-purple-600/25 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>View Projects &amp; Architecture</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>

              <a
                href={requestCvMailto}
                className="px-6 py-3.5 rounded-xl bg-white text-slate-800 font-semibold text-sm sm:text-base border border-slate-200 hover:border-purple-300 hover:text-purple-700 hover:bg-purple-50/40 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 text-purple-600" />
                <span>Request CV via Email</span>
              </a>
            </div>

            {/* IMMEDIATE HIRING-MANAGER QUICK LINKS */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-600 pt-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-slate-950 transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4 text-slate-500" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-slate-950 transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-4 h-4 text-slate-500" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 hover:text-purple-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Email copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-slate-500" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - PORTRAIT & SUBTLE PARALLAX FLOATING CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: FLUID_EASE }}
            className="lg:col-span-5 relative flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[480px] flex justify-center items-end">
              {/* Soft lavender radial glow behind portrait */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] -z-10 pointer-events-none">
                <div
                  className="w-full h-full rounded-full blur-[90px] opacity-70"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.22) 0%, rgba(196, 181, 253, 0.14) 38%, rgba(255, 255, 255, 0) 72%)',
                  }}
                />
              </div>

              {/* MAIN PORTRAIT CONTAINER */}
              <motion.div
                style={{
                  y: portraitY,
                  borderRadius: '28px',
                  border: '1px solid rgba(139, 92, 246, 0.14)',
                  boxShadow: '0 24px 64px rgba(76, 29, 149, 0.10)',
                }}
                className="relative z-10 w-full overflow-hidden bg-[#FAF9FF] will-change-transform"
              >
                <img
                  ref={imgRef}
                  src={IMAGES.hero}
                  alt="Harrison Thiong'o Kuria — Mobile and Go Backend Engineer"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                  className={`w-full h-[420px] sm:h-[470px] lg:h-[520px] object-cover object-[center_top] select-none hover:scale-[1.015] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/35 via-slate-950/10 to-transparent pointer-events-none" />
              </motion.div>

              {/* FLOATING STACK CARD (UPPER-RIGHT) */}
              <motion.div
                style={{ y: topCardY }}
                className="absolute -top-3 right-1 sm:-top-4 sm:-right-4 lg:-right-5 z-20 animate-float-slow scale-[0.9] sm:scale-95 lg:scale-100 origin-top-right will-change-transform"
              >
                <TechCard className="w-[275px] sm:w-[300px]" />
              </motion.div>

              {/* FLOATING CREDENTIAL CARD (LOWER-LEFT) */}
              <motion.div
                style={{ y: bottomCardY }}
                className="absolute bottom-8 sm:bottom-10 -left-2 sm:-left-5 lg:-left-6 z-20 animate-float-delayed scale-[0.9] sm:scale-95 lg:scale-100 origin-bottom-left will-change-transform"
              >
                <FloatingCard
                  icon={<Package className="w-5 h-5 text-purple-600" />}
                  title="3 Published Ecosystems"
                  subtitle="Play Store · Maven · GitHub Actions"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* FULL-WIDTH CONCRETE METRICS STRIP BELOW HERO SPLIT */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: FLUID_EASE }}
          className="mt-14 lg:mt-16"
        >
          <Stats />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
