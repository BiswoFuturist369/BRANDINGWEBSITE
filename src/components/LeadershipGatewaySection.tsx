import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDER_DATA } from '../data/team';

export const LeadershipGatewaySection: React.FC = () => {
  return (
    <section
      id="founder"
      className="relative w-full max-w-full py-20 md:py-40 px-4 sm:px-6 md:px-12 bg-[#0A0A0A] text-[#FFFFFF] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Orbit Ring Accent */}
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-[#E11D2A]/15" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Eyebrow — Increased font size */}
        <div className="mb-6">
          <span className="font-mono text-[14px] sm:text-[15px] md:text-[16px] uppercase tracking-[0.22em] text-[#FF3B47] font-bold">
            FOUNDER &amp; LEADERSHIP
          </span>
        </div>

        {/* Basic Display Heading (Fluids Clamped) */}
        <div className="max-w-5xl mb-14 md:mb-20">
          <h2 className="font-display text-[clamp(28px,4.2vw,62px)] leading-[1.03] tracking-[-0.015em] text-white font-normal max-w-full">
            Led by a founder who is{' '}
            <span className="italic text-[#FF3B47]">personally accountable.</span>
          </h2>
          <p className="font-sans text-[17px] md:text-[19px] leading-[1.65] text-white/85 font-light mt-6 max-w-2xl">
            Meet our Founder &amp; CEO Vaishnavi Ahuja — bringing strategic leadership, cross-industry executive insight, and founder-level accountability to your brand, growth, and technology roadmap.
          </p>
        </div>

        {/* ONE Big Designed Gateway Button -> Navigates to /founder */}
        <motion.div
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <Link
            to="/founder"
            className="group relative block w-full rounded-[20px] sm:rounded-[24px] p-6 sm:p-10 md:p-14 bg-gradient-to-br from-[#141414] via-[#0F0F0F] to-[#17090B] border border-white/20 hover:border-[#E11D2A] shadow-[0_30px_80px_rgba(0,0,0,0.65)] transition-all duration-500 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2A]"
          >
            {/* Hover Subtle Crimson Sweep */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E11D2A]/0 via-[#E11D2A]/10 to-[#E11D2A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 lg:gap-12">
              {/* Left Info + Giant Button Text */}
              <div className="flex-1">
                {/* Single Red-Ringed Founder Avatar Preview */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-5 mb-5 sm:mb-7">
                  <div className="relative rounded-full p-0.5 ring-2 ring-[#E11D2A] bg-[#0A0A0A] w-14 h-14 sm:w-16 sm:h-16 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={FOUNDER_DATA.image}
                      alt={FOUNDER_DATA.name}
                      className="w-full h-full object-cover rounded-full grayscale contrast-115"
                      loading="lazy"
                    />
                  </div>
                  <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#FF3B47] font-bold">
                    {FOUNDER_DATA.role}
                  </div>
                </div>

                {/* Primary Explicit Button Headline (Fluids Clamped) */}
                <div className="font-display text-[clamp(22px,3.2vw,46px)] leading-[1.1] text-white group-hover:text-white transition-colors max-w-full">
                  Tap on it to know about the founder
                </div>

                <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-white/80">
                  <span className="text-white">Vaishnavi Ahuja</span>
                  <span className="text-[#FF3B47]">→</span>
                  <span>Vision, Leadership &amp; Principles</span>
                </div>
              </div>

              {/* Right Oversized Circular Action Badge */}
              <div className="flex-shrink-0 flex items-center justify-start lg:justify-end">
                <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-[#E11D2A] text-white flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-[#0A0A0A] shadow-[0_0_40px_rgba(225,29,42,0.4)]">
                  <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

