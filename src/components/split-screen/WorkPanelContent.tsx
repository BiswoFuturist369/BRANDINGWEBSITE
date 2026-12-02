import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { WORK_PROJECTS } from '../../data/work';
import { ClientAnimatedReel } from '../work/WorkMotionReel';
import { Footer } from '../Footer';

interface WorkPanelContentProps {
  isReadyToAnimateText?: boolean;
}

export const WorkPanelContent: React.FC<WorkPanelContentProps> = ({
  isReadyToAnimateText = true,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');

  const filters = ['ALL', 'FULL WEB', 'PAYMENT GATEWAY', 'BACKEND'];

  const filteredProjects = WORK_PROJECTS.filter((project) => {
    if (selectedFilter === 'ALL') return true;
    return project.scope.includes(selectedFilter);
  });

  return (
    <div className="w-full relative min-h-screen text-white select-text">
      {/* HERO SECTION */}
      <section className="relative min-h-[80vh] flex flex-col justify-between pt-36 pb-20 px-6 md:px-14 lg:px-20 overflow-hidden bg-[#0A0A0A]">
        <div className="relative z-10 max-w-5xl">
          <div className="overflow-hidden mb-6">
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={isReadyToAnimateText ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="flex items-center gap-3"
            >
              <span className="w-2 h-2 rounded-full bg-[#E11D2A]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-normal text-white/90">
                Selected Portfolio · URBrand 360 Client Work
              </span>
            </motion.div>
          </div>

          <div className="space-y-1 mb-8 overflow-hidden">
            <h1 className="font-serif text-[clamp(2.75rem,7vw,7rem)] font-light leading-[1.02] tracking-tight text-white">
              Brands &amp; systems built to command markets.
            </h1>
          </div>

          <div className="max-w-2xl">
            <p className="font-sans text-xl md:text-2xl font-light leading-relaxed text-white/90">
              From global website transformations to enterprise backend engineering and payment gateways.
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO GRID */}
      <section className="relative z-20 bg-white text-[#0A0A0A] py-24 md:py-32 px-6 md:px-14 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-8 border-b border-black/15">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C71723] font-semibold block mb-2">
                FLAGSHIP ENGAGEMENTS
              </span>
              <h2 className="font-serif text-[38px] md:text-[52px] text-[#0A0A0A]">
                Our Work
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:gap-3" role="tablist">
              {filters.map((filter) => {
                const isActive = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-5 py-2.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] font-medium transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#0A0A0A] text-white shadow-md'
                        : 'bg-black/5 text-black/75 hover:bg-black/10 hover:text-black'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-[16px] overflow-hidden bg-[#141414] border border-black/10 shadow-lg text-white flex flex-col justify-between"
              >
                <div className="h-[260px] w-full">
                  <ClientAnimatedReel visualKey={project.id} />
                </div>

                <div className="p-7 space-y-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#FF3B47] font-bold block">
                    {project.scope}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white">
                    {project.client}
                  </h3>
                  <p className="font-sans text-sm text-white/75 font-light">
                    {project.shortDescription}
                  </p>
                  <div className="pt-3 flex items-center justify-between border-t border-white/10">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white hover:text-[#FF3B47] font-bold"
                    >
                      <span>VIEW WORK</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 hover:text-white"
                    >
                      <span>{project.websiteLabel}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
