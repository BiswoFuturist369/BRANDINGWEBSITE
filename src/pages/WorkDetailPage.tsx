import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PageTransition } from '../components/PageTransition';
import { WORK_PROJECTS } from '../data/work';
import { ClientAnimatedReel } from '../components/work/WorkMotionReel';

export const WorkDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [introParted, setIntroParted] = useState(false);

  const projectIndex = WORK_PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? WORK_PROJECTS[projectIndex] : WORK_PROJECTS[0];
  const nextProject = WORK_PROJECTS[(projectIndex >= 0 ? projectIndex + 1 : 1) % WORK_PROJECTS.length];

  useEffect(() => {
    setIntroParted(false);
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setIntroParted(true);
    }, 650);
    return () => clearTimeout(timer);
  }, [slug]);

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] selection:bg-[#E11D2A] selection:text-white">
        <Header />

        <main id="main-content" role="main" className="pt-24 md:pt-28">
          {/* Top Contextual Bar */}
          <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#0A0A0A]/12">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A]/80 hover:text-[#C71723] transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>BACK TO ALL WORK</span>
            </Link>

            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#C71723] font-bold">{project.number} / {project.client}</span>
              <span className="text-[#0A0A0A]/30">·</span>
              <span className="text-[#0A0A0A]/70 hidden sm:inline">{project.scope}</span>
            </div>

            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] px-4 py-2 rounded-full bg-[#0A0A0A] text-white hover:bg-[#E11D2A] transition-colors font-semibold"
            >
              <span>VISIT LIVE SITE</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Kinetic Interbrand Split-Text Intro Hero Stage (matches work_animation.mp4) */}
          <section className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-8 pb-16">
            <div className="relative w-full h-[380px] sm:h-[480px] md:h-[580px] rounded-[18px] sm:rounded-[24px] overflow-hidden bg-[#0A0A0A] border border-[#0A0A0A]/15 shadow-2xl">
              {/* Bespoke Looping Animated Client Visual Stage */}
              <ClientAnimatedReel visualKey={project.id} variant="hero" />

              {/* Kinetic Parting Wordmark Overlay: URBRAND | 360 splits outward to reveal Case Headline */}
              <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none px-6 overflow-hidden">
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: introParted ? 0 : 1 }}
                  transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
                  className="flex items-center justify-center gap-2 sm:gap-4"
                >
                  <motion.span
                    initial={{ x: 0 }}
                    animate={{ x: introParted ? '-38vw' : 0 }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    className="font-display text-[clamp(32px,7.5vw,108px)] tracking-[-0.03em] text-white font-bold uppercase drop-shadow-2xl"
                  >
                    URBRAND
                  </motion.span>
                  <motion.span
                    initial={{ x: 0 }}
                    animate={{ x: introParted ? '38vw' : 0 }}
                    transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                    className="font-display italic text-[clamp(32px,7.5vw,108px)] tracking-[-0.03em] text-[#FF3B47] font-bold drop-shadow-2xl"
                  >
                    360
                  </motion.span>
                </motion.div>
              </div>

              {/* Contrast Case Headline Revealed After Split */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={introParted ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="absolute inset-x-0 top-6 sm:top-10 z-20 px-6 sm:px-10 md:px-14 pointer-events-none"
              >
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FF3B47] font-bold block mb-2">
                  {project.accentLabel}
                </span>
                <h1 className="font-sans text-[clamp(26px,4.5vw,60px)] leading-[1.04] tracking-[-0.02em] text-white max-w-4xl drop-shadow-lg">
                  <span className="font-serif italic font-normal text-[#FF3B47]">
                    {project.heroSerif}
                  </span>{' '}
                  <span className="font-semibold">{project.heroSans}</span>
                </h1>
              </motion.div>
            </div>

            {/* Center Scroll Prompt */}
            <div className="flex justify-center pt-6">
              <a
                href="#case-narrative"
                aria-label="Scroll to case study details"
                className="w-10 h-10 rounded-full border border-[#0A0A0A]/20 flex items-center justify-center text-[#0A0A0A] hover:border-[#C71723] hover:text-[#C71723] transition-colors"
              >
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </section>

          {/* Editorial Narrative & Architecture Details */}
          <section id="case-narrative" className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pb-20 md:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Narrative Column */}
              <div className="lg:col-span-8 space-y-12">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C71723] font-bold block mb-3">
                    01 · OVERVIEW
                  </span>
                  <h2 className="font-serif text-[28px] sm:text-[36px] md:text-[42px] leading-[1.12] text-[#0A0A0A] mb-5">
                    {project.editorialHeadline}
                  </h2>
                  <p className="font-sans text-[16px] sm:text-[18px] leading-[1.7] text-[#0A0A0A]/80 font-light">
                    {project.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#0A0A0A]/12">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C71723] font-bold block mb-3">
                      02 · THE CHALLENGE
                    </span>
                    <p className="font-sans text-[15px] leading-[1.65] text-[#0A0A0A]/80 font-light">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C71723] font-bold block mb-3">
                      03 · OUR APPROACH
                    </span>
                    <p className="font-sans text-[15px] leading-[1.65] text-[#0A0A0A]/80 font-light">
                      {project.approach}
                    </p>
                  </div>
                </div>

                {/* Architecture Highlights */}
                <div className="pt-8 border-t border-[#0A0A0A]/12">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C71723] font-bold block mb-6">
                    04 · EXECUTION HIGHLIGHTS
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {project.architectureHighlights.map((item, idx) => (
                      <div
                        key={item.title}
                        className="p-6 rounded-[14px] bg-[#F6F6F4] border border-[#0A0A0A]/10 flex flex-col justify-between"
                      >
                        <div>
                          <span className="font-mono text-[11px] text-[#C71723] font-bold block mb-2">
                            0{idx + 1}
                          </span>
                          <h3 className="font-serif text-[20px] leading-[1.2] text-[#0A0A0A] mb-2.5">
                            {item.title}
                          </h3>
                          <p className="font-sans text-[13.5px] leading-[1.6] text-[#0A0A0A]/75 font-light">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar: Scope, Website Link & Deliverables */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="rounded-[18px] bg-[#0A0A0A] text-white p-7 sm:p-8 shadow-xl space-y-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF3B47] font-bold block mb-1">
                      CLIENT ENGAGEMENT
                    </span>
                    <h3 className="font-display text-3xl text-white">{project.client}</h3>
                    <p className="font-mono text-[11px] text-white/70 uppercase tracking-[0.14em] mt-1">
                      {project.market} · {project.year}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="space-y-3 py-5 border-y border-white/15">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="flex items-center justify-between gap-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">
                          {metric.label}
                        </span>
                        <span className="font-sans text-sm font-semibold text-white">
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Deliverables */}
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF3B47] font-bold block mb-3">
                      KEY DELIVERABLES
                    </span>
                    <ul className="space-y-2.5">
                      {project.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5 text-sm text-white/85 font-light">
                          <CheckCircle2 className="w-4 h-4 text-[#FF3B47] flex-shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* External Website Link CTA */}
                  <div className="pt-2">
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-5 rounded-full bg-[#E11D2A] hover:bg-white text-white hover:text-[#0A0A0A] font-mono text-[11px] uppercase tracking-[0.18em] font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                    >
                      <span>VISIT {project.websiteLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </section>

          {/* Bottom Next Case Study Navigator */}
          <section className="bg-[#0A0A0A] text-white border-t border-white/10 py-16 md:py-24 px-5 sm:px-8 md:px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF3B47] font-bold block mb-2">
                  NEXT CASE STUDY · {nextProject.scope}
                </span>
                <h2 className="font-display text-[clamp(30px,4.5vw,58px)] leading-[1.04] text-white">
                  {nextProject.client}
                </h2>
                <p className="font-sans text-[15px] text-white/75 mt-2 max-w-xl font-light">
                  {nextProject.editorialHeadline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/work/${nextProject.slug}`)}
                className="group inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white text-[#0A0A0A] hover:bg-[#E11D2A] hover:text-white font-mono text-[12px] uppercase tracking-[0.18em] font-bold transition-all duration-300 cursor-pointer self-start md:self-auto"
              >
                <span>VIEW NEXT WORK</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default WorkDetailPage;
