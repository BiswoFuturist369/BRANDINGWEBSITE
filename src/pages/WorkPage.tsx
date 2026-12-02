import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PageTransition } from '../components/PageTransition';
import { WORK_PROJECTS, WorkProject, WorkVisualKey } from '../data/work';
import { ClientAnimatedReel, WorkMasterShowreel } from '../components/work/WorkMotionReel';

export const WorkPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'FULL WEB' | 'PAYMENT GATEWAY' | 'BACKEND'>('ALL');
  const [transitionClient, setTransitionClient] = useState<string | null>(null);

  const filters: ('ALL' | 'FULL WEB' | 'PAYMENT GATEWAY' | 'BACKEND')[] = [
    'ALL',
    'FULL WEB',
    'PAYMENT GATEWAY',
    'BACKEND',
  ];

  const handleOpenWork = (slug: WorkVisualKey, clientName?: string) => {
    setTransitionClient(clientName || slug.toUpperCase());
    setTimeout(() => {
      navigate(`/work/${slug}`);
    }, 620);
  };

  const filteredProjects = WORK_PROJECTS.filter((project) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'FULL WEB') return project.scope.includes('FULL WEB');
    if (activeFilter === 'PAYMENT GATEWAY') return project.scope.includes('PAYMENT');
    if (activeFilter === 'BACKEND') return project.scope.includes('BACKEND');
    return true;
  });

  const featuredProject = activeFilter === 'ALL' ? filteredProjects[0] : null;
  const gridProjects = activeFilter === 'ALL' ? filteredProjects.slice(1) : filteredProjects;

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] selection:bg-[#E11D2A] selection:text-white">
        <Header />

        {/* Interbrand-style Kinetic Loading Curtain on VIEW WORK tap */}
        <AnimatePresence>
          {transitionClient && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[9995] bg-[#FFFFFF] text-[#0A0A0A] flex flex-col items-center justify-center px-6"
            >
              <motion.div
                initial={{ opacity: 0, letterSpacing: '0.6em', scale: 0.94 }}
                animate={{ opacity: 1, letterSpacing: '0.26em', scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-sm sm:text-base font-bold tracking-[0.26em] uppercase text-[#0A0A0A]"
              >
                LOADING
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.15 }}
                className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C71723] font-semibold"
              >
                {transitionClient}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <main id="main-content" role="main" className="pt-28 md:pt-36">
          {/* 1. Interbrand Stepped Typographic Hero */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-6 pb-14 md:pb-20">
            <div className="max-w-5xl">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="md:pl-56 mb-4 md:mb-6"
              >
                <span className="font-serif italic text-[clamp(22px,3vw,36px)] text-[#C71723] leading-none">
                  Across global markets
                </span>
              </motion.div>

              <div className="space-y-1 sm:space-y-2">
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(38px,6.2vw,84px)] leading-[0.98] tracking-[-0.02em] text-[#0A0A0A] font-normal"
                >
                  URBrand 360
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(38px,6.2vw,84px)] leading-[0.98] tracking-[-0.02em] text-[#0A0A0A] font-normal pl-6 sm:pl-16 md:pl-28"
                >
                  engineering
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(38px,6.2vw,84px)] leading-[0.98] tracking-[-0.02em] text-[#0A0A0A] font-normal"
                >
                  Iconic <span className="italic text-[#C71723]">Moves.</span>
                </motion.div>
              </div>
            </div>

            {/* Subtle Center Scroll Cue */}
            <div className="mt-10 md:mt-14 flex items-center justify-between border-t border-[#0A0A0A]/12 pt-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0A0A0A]/70 font-semibold">
                SELECTED WORK · 05 FLAGSHIP ENGAGEMENTS
              </span>
              <a
                href="#work-showreel"
                aria-label="Scroll to animated showreel"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A] hover:text-[#C71723] transition-colors"
              >
                <span>REEL</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>
          </section>

          {/* 2. Animated Work Video Showreel Stage */}
          <section id="work-showreel" className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pb-16 md:pb-24">
            <WorkMasterShowreel
              onSelectProject={(slug) => {
                const match = WORK_PROJECTS.find((p) => p.slug === slug);
                handleOpenWork(slug, match?.client);
              }}
            />
          </section>

          {/* 3. Interbrand Contrast Manifesto + Filter Strip */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pb-16 md:pb-24">
            <div className="max-w-4xl mb-12">
              <h2 className="font-sans text-[clamp(30px,4.5vw,60px)] leading-[1.08] tracking-[-0.02em] font-medium text-[#0A0A0A]">
                We explore and engineer{' '}
                <span className="font-serif italic font-normal text-[#C71723]">
                  possibilities
                </span>{' '}
                around commerce, systems, and scale.
              </h2>
            </div>

            {/* Scope Filter Pills */}
            <div className="flex flex-wrap items-center gap-2.5 border-y border-[#0A0A0A]/12 py-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A]/65 mr-3">
                FILTER BY DISCIPLINE:
              </span>
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0A0A0A] text-white font-bold shadow-sm'
                        : 'bg-[#F6F6F4] text-[#0A0A0A]/80 hover:bg-[#0A0A0A]/10'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. Featured Full-Width Case Showcase (LEGO slot style from Interbrand video) */}
          {featuredProject && (
            <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pb-20 md:pb-28">
              <div className="group">
                <div
                  onClick={() => handleOpenWork(featuredProject.slug, featuredProject.client)}
                  className="cursor-pointer w-full h-[300px] sm:h-[420px] md:h-[520px] rounded-[16px] sm:rounded-[20px] overflow-hidden border border-[#0A0A0A]/12 shadow-xl relative transition-transform duration-500 group-hover:scale-[1.006]"
                >
                  <ClientAnimatedReel visualKey={featuredProject.id} variant="hero" />
                </div>

                <div className="mt-7 md:mt-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 mb-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C71723] font-bold">
                        {featuredProject.client}
                      </span>
                      <span className="text-[#0A0A0A]/30">—</span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A]/75 font-semibold">
                        {featuredProject.scope}
                      </span>
                    </div>

                    <h3 className="font-sans text-[clamp(24px,3vw,40px)] leading-[1.14] tracking-[-0.015em] font-medium text-[#0A0A0A] mb-4">
                      {featuredProject.editorialHeadline}
                    </h3>

                    <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-[#0A0A0A]/80 max-w-2xl font-light mb-6">
                      {featuredProject.shortDescription}
                    </p>

                    <div className="flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => handleOpenWork(featuredProject.slug, featuredProject.client)}
                        className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em] font-bold text-[#0A0A0A] border-b-2 border-[#0A0A0A] pb-1 hover:text-[#C71723] hover:border-[#C71723] transition-colors cursor-pointer"
                      >
                        <span>VIEW WORK</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <a
                        href={featuredProject.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A]/75 hover:text-[#C71723] transition-colors"
                      >
                        <span>{featuredProject.websiteLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 5. Staggered 2-Column Interbrand Editorial Showcase Grid */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pb-24 md:pb-36">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-16 md:gap-y-24 items-start">
              {gridProjects.map((project: WorkProject, idx: number) => {
                const isStaggeredRight = idx % 2 === 1;
                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col ${isStaggeredRight ? 'md:mt-20 lg:mt-28' : ''}`}
                  >
                    {/* Animated Motion Visual Card */}
                    <div
                      onClick={() => handleOpenWork(project.slug, project.client)}
                      className="cursor-pointer relative w-full h-[260px] sm:h-[320px] lg:h-[360px] rounded-[16px] overflow-hidden border border-[#0A0A0A]/12 shadow-lg transition-transform duration-500 group-hover:-translate-y-1"
                    >
                      <ClientAnimatedReel visualKey={project.id} />
                    </div>

                    {/* Interbrand-Style Copy Block Below Visual */}
                    <div className="mt-6">
                      <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] mb-2">
                        <span className="text-[#C71723] font-bold">{project.scope}</span>
                        <span className="text-[#0A0A0A]/30">·</span>
                        <span className="text-[#0A0A0A]/70">{project.market}</span>
                      </div>

                      <h3 className="font-display text-[26px] sm:text-[32px] leading-[1.08] tracking-[-0.01em] text-[#0A0A0A] mb-3">
                        {project.client}
                      </h3>

                      <p className="font-serif text-[18px] sm:text-[20px] leading-[1.4] text-[#0A0A0A]/90 mb-3">
                        {project.editorialHeadline}
                      </p>

                      <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#0A0A0A]/75 font-light mb-5">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#0A0A0A]/10">
                        <button
                          type="button"
                          onClick={() => handleOpenWork(project.slug, project.client)}
                          className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.18em] font-bold text-[#0A0A0A] border-b-2 border-[#0A0A0A] pb-0.5 hover:text-[#C71723] hover:border-[#C71723] transition-colors cursor-pointer"
                        >
                          <span>VIEW WORK</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>

                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/75 hover:text-[#C71723] transition-colors font-semibold"
                        >
                          <span>VISIT {project.websiteLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default WorkPage;
