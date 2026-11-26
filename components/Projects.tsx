import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import {
  ExternalLink,
  Smartphone,
  Server,
  ArrowUpRight,
  Play,
  X,
  ArrowRight,
  Maximize2,
  Package,
  Github,
  Layers,
  Globe,
} from 'lucide-react';
import { CaseStudy } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

type FilterType = 'all' | 'flutter' | 'kotlin' | 'go' | 'web';

const FLUID_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FILTER_OPTIONS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'flutter', label: 'Flutter (iOS & Android)' },
  { id: 'kotlin', label: 'Kotlin & Android' },
  { id: 'go', label: 'Go Backend' },
  { id: 'web', label: 'Web' },
];

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const hasOpenModal = Boolean(selectedVideo || selectedCaseStudy || selectedImage);

  // Close active modal on Escape & prevent background scroll
  useEffect(() => {
    if (!hasOpenModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedImage) {
          setSelectedImage(null);
        } else if (selectedVideo) {
          setSelectedVideo(null);
        } else if (selectedCaseStudy) {
          setSelectedCaseStudy(null);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasOpenModal, selectedImage, selectedVideo, selectedCaseStudy]);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getYouTubeVideoId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const isYouTubeUrl = (url: string): boolean => {
    return url.includes('youtube.com') || url.includes('youtu.be');
  };

  const getYouTubeThumbnail = (url: string): string | null => {
    const videoId = getYouTubeVideoId(url);
    if (!videoId) return null;
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const getYouTubeEmbedUrl = (url: string): string | null => {
    const videoId = getYouTubeVideoId(url);
    if (!videoId) return null;
    return `https://www.youtube.com/embed/${videoId}`;
  };

  return (
    <section id="projects" className="py-24 lg:py-28 bg-[#FAF9FF] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: FLUID_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-purple-700 font-bold text-sm tracking-wide mb-2">
              Selected Engineering Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight text-balance">
              Shipped Apps, SDKs &amp; Go Services.
            </h2>
          </div>

          {/* Interactive Gliding Stack Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by technology stack"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-slate-200/90 rounded-xl shadow-xs self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(opt.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-purple-600 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.04, 0.16),
                  ease: FLUID_EASE,
                  layout: { type: 'spring', stiffness: 320, damping: 32 },
                }}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:border-purple-300/90 hover:shadow-[0_20px_48px_-16px_rgba(124,58,237,0.14)] hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col"
              >
                <div className="p-7 sm:p-9 flex-1 flex flex-col">
                  {/* Quiet Kicker & Action Links */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-500">
                      <span className="text-purple-700">
                        {project.categories.includes('flutter') || project.categories.includes('kotlin') ? (
                          <Smartphone className="w-4 h-4" />
                        ) : project.categories.includes('go') ? (
                          <Server className="w-4 h-4" />
                        ) : (
                          <Globe className="w-4 h-4" />
                        )}
                      </span>
                      <span>{project.platform}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.video && (
                        <button
                          type="button"
                          onClick={() => setSelectedVideo(project.video || null)}
                          className="p-2.5 rounded-xl bg-slate-50 text-slate-700 hover:text-purple-700 hover:bg-purple-50 hover:-translate-y-0.5 transition-all duration-200 border border-slate-200/80 cursor-pointer"
                          aria-label={`Play ${project.title} demo video`}
                          title="Watch demo video"
                        >
                          <Play className="w-4 h-4" />
                        </button>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-slate-50 text-slate-700 hover:text-slate-950 hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-200 border border-slate-200/80"
                          aria-label={`View ${project.title} source code on GitHub`}
                          title="View source code on GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-slate-50 text-slate-700 hover:text-purple-700 hover:bg-purple-50 hover:-translate-y-0.5 transition-all duration-200 border border-slate-200/80"
                          aria-label={`Visit ${project.title}`}
                          title={project.playStore ? 'View on Google Play' : 'Visit project'}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Lead */}
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mb-3 group-hover:text-purple-700 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-6 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Video Thumbnail Preview */}
                  {project.video && isYouTubeUrl(project.video) && (
                    <button
                      type="button"
                      className="relative mb-6 rounded-2xl overflow-hidden border border-slate-200/80 cursor-pointer group/thumb text-left w-full"
                      onClick={() => setSelectedVideo(project.video || null)}
                      aria-label={`Play ${project.title} video walkthrough`}
                    >
                      <img
                        src={project.thumbnail || getYouTubeThumbnail(project.video) || ''}
                        alt={`${project.title} video preview`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-44 object-cover group-hover/thumb:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex items-center justify-center">
                        <div className="w-13 h-13 bg-white/95 text-slate-950 rounded-full flex items-center justify-center group-hover/thumb:scale-108 transition-transform duration-200 shadow-lg">
                          <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                        </div>
                      </div>
                      <span className="absolute bottom-3 left-3.5 text-xs font-semibold text-white">
                        Watch Demo Walkthrough
                      </span>
                    </button>
                  )}

                  {/* Project Image Preview */}
                  {project.image && !project.video && (
                    <button
                      type="button"
                      className="relative mb-6 rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100 cursor-pointer group/img text-left w-full"
                      onClick={() => setSelectedImage(project.image || null)}
                      aria-label={`Expand ${project.title} preview image`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} application preview`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-48 sm:h-52 object-cover object-top group-hover/img:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-3.5">
                        <span className="text-xs font-semibold text-white">
                          Live Production App Preview
                        </span>
                        <span className="text-xs font-semibold text-white inline-flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5" />
                          Expand
                        </span>
                      </div>
                    </button>
                  )}

                  {/* Engineering Highlights */}
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {project.details.map((detail, dIdx) => (
                      <li key={dIdx} className="text-slate-600 text-sm leading-relaxed pl-4 relative">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 bg-purple-600 rounded-full absolute left-0 top-2"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Unboxed Tech Stack Metadata + Action Buttons */}
                  <div className="pt-5 border-t border-slate-200/70 space-y-4">
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">
                      {project.tags.join(' · ')}
                    </p>

                    <div className="flex flex-wrap gap-2.5">
                      {project.caseStudy && (
                        project.caseStudy.link ? (
                          <a
                            href={project.caseStudy.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-w-[160px] py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm whitespace-nowrap"
                          >
                            <span>Architecture &amp; Case Study</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedCaseStudy(project.caseStudy || null)}
                            className="flex-1 min-w-[160px] py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 text-sm whitespace-nowrap cursor-pointer"
                          >
                            <Layers className="w-4 h-4" />
                            <span>Architecture &amp; Case Study</span>
                          </button>
                        )
                      )}

                      {project.playStore && (
                        <a
                          href={project.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 text-sm whitespace-nowrap"
                        >
                          <Smartphone className="w-4 h-4" />
                          <span>Google Play</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.marketplace && (
                        <a
                          href={project.marketplace}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 text-sm whitespace-nowrap"
                        >
                          <Package className="w-4 h-4" />
                          <span>GitHub Marketplace</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.mavenCentral && (
                        <a
                          href={project.mavenCentral}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 text-sm whitespace-nowrap"
                        >
                          <Package className="w-4 h-4" />
                          <span>Maven Central</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.liveSite && (
                        <a
                          href={project.liveSite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 text-sm whitespace-nowrap"
                        >
                          <Globe className="w-4 h-4" />
                          <span>Visit Live Site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-4 rounded-xl bg-white border border-slate-200 hover:border-slate-400 active:scale-[0.98] text-slate-800 font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 text-sm whitespace-nowrap"
                        >
                          <Github className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-800/90 text-white hover:bg-slate-700 transition-colors cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
              {isYouTubeUrl(selectedVideo) ? (
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    src={getYouTubeEmbedUrl(selectedVideo) + '?autoplay=1'}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Project demo video"
                  />
                </div>
              ) : (
                <video src={selectedVideo} controls autoPlay className="w-full h-auto">
                  Your browser does not support the video tag.
                </video>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Case Study & Architecture Modal */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
            onClick={() => setSelectedCaseStudy(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 14, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.97, y: 10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative max-w-4xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl my-8 max-h-[88vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                className="sticky top-5 float-right mr-5 z-10 p-2.5 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-7 sm:p-10 clear-both">
                <p className="text-xs font-bold text-purple-700 tracking-wide mb-2">
                  Engineering Case Study &amp; System Architecture
                </p>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 mb-8 leading-tight">
                  {selectedCaseStudy.title}
                </h3>

                {/* Visual System Architecture Flow */}
                {selectedCaseStudy.architecture && (
                  <div className="mb-10 p-6 rounded-2xl bg-[#FAF9FF] border border-slate-200/80">
                    <div className="mb-5">
                      <h4 className="text-sm font-bold text-slate-900">
                        System Architecture Flow
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {selectedCaseStudy.architecture.caption}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      {selectedCaseStudy.architecture.steps.map((step, sIdx) => (
                        <div
                          key={step.layer}
                          className="relative bg-white p-4 rounded-xl border border-slate-200/90 flex flex-col"
                        >
                          <div className="flex items-center justify-between text-[11px] font-bold text-purple-700 mb-1.5">
                            <span>
                              0{sIdx + 1}. {step.layer}
                            </span>
                            {sIdx < selectedCaseStudy.architecture!.steps.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-slate-300 hidden lg:block" />
                            )}
                          </div>
                          <p className="text-sm font-bold text-slate-950 mb-1.5">
                            {step.title}
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedCaseStudy.image && (
                  <button
                    type="button"
                    className="mb-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 cursor-pointer max-w-sm mx-auto block relative group/modalimg"
                    onClick={() => setSelectedImage(selectedCaseStudy.image || null)}
                  >
                    <img
                      src={selectedCaseStudy.image}
                      alt="Project application preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto max-h-64 object-contain mx-auto"
                    />
                    <span className="absolute bottom-3 right-3 text-xs font-semibold text-white bg-slate-900/85 px-2.5 py-1 rounded-lg inline-flex items-center gap-1">
                      <Maximize2 className="w-3 h-3" />
                      Expand
                    </span>
                  </button>
                )}

                <div className="space-y-8 divide-y divide-slate-200/70">
                  <div>
                    <h4 className="text-base font-bold text-slate-950 mb-2">
                      01. The Engineering Challenge
                    </h4>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {selectedCaseStudy.challenge}
                    </p>
                  </div>

                  <div className="pt-6">
                    <h4 className="text-base font-bold text-slate-950 mb-2">
                      02. Architecture &amp; Implementation
                    </h4>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {selectedCaseStudy.solution}
                    </p>
                  </div>

                  <div className="pt-6">
                    <h4 className="text-base font-bold text-slate-950 mb-3">
                      03. Production Outcomes
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedCaseStudy.results.map((result, rIdx) => (
                        <li
                          key={rIdx}
                          className="text-sm sm:text-base text-slate-700 font-medium flex items-start gap-2.5"
                        >
                          <span className="text-emerald-600 font-bold">✓</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedCaseStudy.techStack && selectedCaseStudy.techStack.length > 0 && (
                    <div className="pt-6">
                      <h4 className="text-base font-bold text-slate-950 mb-2">
                        04. Technologies Used
                      </h4>
                      <p className="text-sm font-medium text-slate-600">
                        {selectedCaseStudy.techStack.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/70 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(null)}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close Case Study
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Image Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className="relative max-w-2xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 z-20 p-2.5 rounded-full bg-black/75 text-white hover:bg-black transition-colors cursor-pointer border border-white/20"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedImage}
                alt="Enlarged project preview"
                referrerPolicy="no-referrer"
                className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
