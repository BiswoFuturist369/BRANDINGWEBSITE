import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WORK_PROJECTS } from '../data/work';
import { ClientAnimatedReel } from './work/WorkMotionReel';

export const CaseStudiesGallery: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full max-w-full py-20 md:py-36 px-4 sm:px-6 md:px-12 bg-[#0A0A0A] text-[#FFFFFF] overflow-hidden border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20">
          <div className="max-w-4xl">
            <div className="mb-4">
              <span className="font-mono text-[14px] sm:text-[15px] md:text-[16px] uppercase tracking-[0.22em] text-[#FF3B47] font-bold">
                SELECTED WORK · CLIENT SHOWCASE
              </span>
            </div>

            <h2 className="font-display text-[clamp(30px,4.5vw,64px)] leading-[1.03] tracking-[-0.015em] text-white font-normal max-w-full">
              Real systems &amp; platforms built{' '}
              <span className="italic text-[#FF3B47]">to command markets.</span>
            </h2>
          </div>

          <Link
            to="/work"
            className="inline-flex items-center gap-3 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.18em] px-6 py-3.5 rounded-full bg-white text-[#0A0A0A] hover:bg-[#E11D2A] hover:text-white transition-all duration-300 font-bold flex-shrink-0 self-start md:self-auto"
          >
            <span>EXPLORE ALL WORK</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Interactive Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WORK_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group rounded-[18px] bg-[#121212] border border-white/12 hover:border-[#E11D2A]/70 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-2xl ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Animated Motion Visual Preview */}
              <Link to={`/work/${project.slug}`} className="block relative h-[220px] sm:h-[260px] w-full overflow-hidden border-b border-white/10">
                <ClientAnimatedReel visualKey={project.id} />
              </Link>

              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] mb-2.5">
                    <span className="text-[#FF3B47] font-bold">{project.scope}</span>
                    <span className="text-white/60">{project.market}</span>
                  </div>

                  <h3 className="font-display text-[24px] sm:text-[28px] text-white leading-[1.1] mb-2.5">
                    {project.client}
                  </h3>

                  <p className="font-sans text-[14px] leading-[1.6] text-white/80 font-light mb-5">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white hover:text-[#FF3B47] font-bold transition-colors"
                  >
                    <span>VIEW WORK</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70 hover:text-white transition-colors"
                  >
                    <span>{project.websiteLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
