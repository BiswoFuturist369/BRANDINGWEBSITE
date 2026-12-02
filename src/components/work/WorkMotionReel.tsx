import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WORK_PROJECTS, WorkVisualKey } from '../../data/work';

interface ClientAnimatedReelProps {
  visualKey: WorkVisualKey;
  variant?: 'card' | 'hero';
  className?: string;
}

/**
 * Ambient 60fps Canvas Backdrop customized per client discipline
 * Pauses automatically when outside viewport for optimal battery & composite speed.
 */
const ClientMotionCanvas: React.FC<{ visualKey: WorkVisualKey }> = ({ visualKey }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth || 600;
      const h = parent.clientHeight || 400;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: (i * 73) % 100,
      y: (i * 41) % 100,
      vx: ((i % 5) - 2) * 0.14,
      vy: 0.25 + (i % 4) * 0.12,
      r: 1 + (i % 3) * 0.8,
    }));

    const render = () => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 600;
      const h = parent?.clientHeight || 400;
      t += 0.018;

      ctx.clearRect(0, 0, w, h);

      if (visualKey === 'bora') {
        // Architectural downdraft extraction currents pulled toward center slot
        const cx = w * 0.5;
        const cy = h * 0.54;
        for (let i = 0; i < 9; i++) {
          const offset = (i - 4) * (w * 0.09);
          ctx.beginPath();
          ctx.moveTo(cx + offset * 1.4, 0);
          ctx.bezierCurveTo(
            cx + offset + Math.sin(t + i) * 28,
            h * 0.3,
            cx + offset * 0.35,
            h * 0.45,
            cx + Math.sin(t * 1.5 + i) * 14,
            cy
          );
          ctx.strokeStyle =
            i % 3 === 0 ? 'rgba(225, 29, 42, 0.38)' : 'rgba(255, 255, 255, 0.14)';
          ctx.lineWidth = i % 3 === 0 ? 1.8 : 1;
          ctx.stroke();
        }
        // Subtle induction rings
        for (let r = 1; r <= 3; r++) {
          const radius = ((t * 28 + r * 44) % 140) + 28;
          const alpha = Math.max(0, 1 - radius / 168) * 0.35;
          ctx.beginPath();
          ctx.ellipse(cx, cy, radius * 1.45, radius * 0.42, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(225, 29, 42, ${alpha})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      } else if (visualKey === 'mindmaze') {
        // Encrypted payment gateway waveform + tokenization nodes
        const rows = 5;
        for (let r = 0; r < rows; r++) {
          const yBase = h * (0.2 + r * 0.15);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 14) {
            const wave =
              Math.sin(x * 0.015 + t * 2.1 + r * 0.8) * 14 +
              Math.cos(x * 0.008 - t) * 8;
            if (x === 0) ctx.moveTo(x, yBase + wave);
            else ctx.lineTo(x, yBase + wave);
          }
          ctx.strokeStyle =
            r === 2 ? 'rgba(255, 59, 71, 0.5)' : 'rgba(255, 255, 255, 0.11)';
          ctx.lineWidth = r === 2 ? 2 : 1;
          ctx.stroke();
        }
        // Travelling token pulse dot along center payment wave
        const px = ((t * 140) % (w + 60)) - 30;
        const py =
          h * 0.5 +
          Math.sin(px * 0.015 + t * 2.1 + 1.6) * 14 +
          Math.cos(px * 0.008 - t) * 8;
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#FF3B47';
        ctx.fill();
      } else if (visualKey === 'bosch') {
        // Precision backend mesh grid & API signal packets
        const cols = 6;
        const rows = 4;
        const gx = w / (cols + 1);
        const gy = h / (rows + 1);
        for (let c = 1; c <= cols; c++) {
          for (let r = 1; r <= rows; r++) {
            const x = c * gx;
            const y = r * gy;
            if (c < cols) {
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo((c + 1) * gx, y);
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            if (r < rows) {
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x, (r + 1) * gy);
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            const active = Math.sin(t * 2.5 + c * 0.9 + r * 1.2) > 0.55;
            ctx.beginPath();
            ctx.arc(x, y, active ? 3.8 : 2, 0, Math.PI * 2);
            ctx.fillStyle = active ? '#E11D2A' : 'rgba(255,255,255,0.28)';
            ctx.fill();
          }
        }
        // Moving API signal bars
        const scanX = ((t * 110) % (w + 120)) - 60;
        const grad = ctx.createLinearGradient(scanX - 50, 0, scanX + 50, 0);
        grad.addColorStop(0, 'rgba(225,29,42,0)');
        grad.addColorStop(0.5, 'rgba(225,29,42,0.25)');
        grad.addColorStop(1, 'rgba(225,29,42,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(scanX - 50, 0, 100, h);
      } else if (visualKey === 'crompton') {
        // Radial illumination & aerodynamic kinetic rings
        const cx = w * 0.52;
        const cy = h * 0.5;
        for (let i = 0; i < 12; i++) {
          const angle = t * 0.65 + (i * Math.PI) / 6;
          const len = Math.min(w, h) * (0.34 + 0.06 * Math.sin(t * 2 + i));
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * 28, cy + Math.sin(angle) * 28);
          ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
          ctx.strokeStyle =
            i % 4 === 0 ? 'rgba(225, 29, 42, 0.48)' : 'rgba(255, 255, 255, 0.13)';
          ctx.lineWidth = i % 4 === 0 ? 2 : 1;
          ctx.stroke();
        }
        particles.forEach((p) => {
          p.x = (p.x + p.vx + 100) % 100;
          p.y = (p.y + p.vy * 0.35 + 100) % 100;
          ctx.beginPath();
          ctx.arc((p.x / 100) * w, (p.y / 100) * h, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.fill();
        });
      } else {
        // marc: Industrial precision sweeping waves + geometric grid
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 12) {
            const y =
              h * 0.52 +
              Math.sin(x * 0.011 + t * 1.4 + i * 0.45) * (24 + i * 9);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle =
            i === 0 ? 'rgba(225, 29, 42, 0.5)' : 'rgba(255, 255, 255, 0.11)';
          ctx.lineWidth = i === 0 ? 2 : 1;
          ctx.stroke();
        }
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [visualKey]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};

export const ClientAnimatedReel: React.FC<ClientAnimatedReelProps> = ({
  visualKey,
  variant = 'card',
  className = '',
}) => {
  const isHero = variant === 'hero';

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#0A0A0A] select-none ${className}`}
    >
      {/* Subtle architectural gradient depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(225,29,42,0.16),transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: isHero ? '64px 64px' : '40px 40px',
        }}
      />

      {/* 60FPS Kinetic Motion Canvas */}
      <ClientMotionCanvas visualKey={visualKey} />

      {/* Center Choreographed Brand / Product Motion Stage */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-5 sm:p-8 md:p-12">
        {visualKey === 'bora' && (
          <div className="relative w-full max-w-[440px] flex flex-col items-center">
            {/* Animated Desktop Browser Flagship Preview */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full rounded-[12px] border border-white/20 bg-[#111111]/95 backdrop-blur-md shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden"
            >
              <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-black/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E11D2A]" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                </div>
                <span className="font-mono text-[9px] tracking-[0.16em] text-white/60 uppercase">
                  BORA.COM/EN-INT
                </span>
              </div>

              <div className="p-4 sm:p-5 grid grid-cols-12 gap-3 items-center">
                <div className="col-span-7 space-y-2">
                  <span className="font-mono text-[9px] tracking-[0.18em] text-[#FF3B47] uppercase block">
                    FULL WEBSITE FLAGSHIP
                  </span>
                  <div className="font-display text-lg sm:text-2xl text-white leading-tight">
                    Architectural Extraction
                  </div>
                  <motion.div
                    animate={{ width: ['45%', '92%', '45%'] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-0.5 bg-[#E11D2A]"
                  />
                </div>
                <div className="col-span-5 flex items-center justify-center">
                  {/* Rotating BORA Downdraft Hob Ring */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/20 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-t-2 border-r-2 border-[#E11D2A]"
                    />
                    <div className="absolute w-7 h-7 rounded-full bg-black border border-white/30 flex items-center justify-center">
                      <motion.span
                        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-[#E11D2A]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {visualKey === 'mindmaze' && (
          <div className="relative w-full max-w-[400px] flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full rounded-[14px] border border-white/20 bg-[#121212]/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-white/10">
                <div>
                  <span className="font-mono text-[9px] tracking-[0.18em] text-[#FF3B47] uppercase block">
                    PAYMENT GATEWAY
                  </span>
                  <span className="font-serif text-base sm:text-lg text-white">
                    MindMaze Kuwait Checkout
                  </span>
                </div>
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="px-2 py-0.5 rounded-full bg-[#E11D2A]/20 border border-[#E11D2A] font-mono text-[9px] text-[#FF3B47] tracking-widest uppercase"
                >
                  200 OK · TLS
                </motion.span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-white/80 bg-white/[0.04] px-3 py-2 rounded-lg border border-white/10">
                  <span>TOKENIZED AUTH</span>
                  <motion.span
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-[#FF3B47]"
                  >
                    KNET / CARD →
                  </motion.span>
                </div>

                {/* Progress settlement bar */}
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#E11D2A] via-[#FF3B47] to-white"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-white/60 pt-1">
                  <span>SLOT CONFIRMED</span>
                  <span className="text-white font-semibold">INSTANT RECEIPT ✓</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {visualKey === 'bosch' && (
          <div className="relative w-full max-w-[420px]">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-[12px] border border-white/20 bg-[#0E0E0E]/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#FF3B47] uppercase font-bold">
                  BACKEND SYSTEM · BOSCH-HOME.NL
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9px] text-white/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2A] animate-pulse" />
                  SYNCED
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {['API GATEWAY', 'CATALOG DB', 'CACHE EDGE'].map((node, idx) => (
                  <motion.div
                    key={node}
                    animate={{
                      borderColor: [
                        'rgba(255,255,255,0.12)',
                        'rgba(225,29,42,0.75)',
                        'rgba(255,255,255,0.12)',
                      ],
                    }}
                    transition={{
                      duration: 2.4,
                      delay: idx * 0.7,
                      repeat: Infinity,
                    }}
                    className="p-2.5 rounded-lg border bg-white/[0.03] text-center"
                  >
                    <div className="font-mono text-[8px] tracking-wider text-white/60">
                      NODE 0{idx + 1}
                    </div>
                    <div className="font-mono text-[9px] font-bold text-white mt-1">
                      {node}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {visualKey === 'crompton' && (
          <div className="relative w-full max-w-[430px] flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full rounded-[12px] border border-white/20 bg-[#121212]/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#FF3B47] uppercase font-bold">
                  FULL WEB · CROMPTON.CO.IN
                </span>
                <span className="font-mono text-[9px] text-white/60">D2C COMMERCE</span>
              </div>
              <div className="grid grid-cols-12 gap-3 items-center">
                <div className="col-span-8 space-y-2">
                  <div className="font-serif text-lg sm:text-xl text-white">
                    Unified Consumer Flagship
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['FANS', 'LIGHTING', 'APPLIANCES', 'PUMPS'].map((cat, idx) => (
                      <motion.span
                        key={cat}
                        animate={{ opacity: [0.55, 1, 0.55] }}
                        transition={{ duration: 2.2, delay: idx * 0.35, repeat: Infinity }}
                        className="px-2 py-0.5 rounded bg-white/10 font-mono text-[8px] tracking-widest text-white"
                      >
                        {cat}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div className="col-span-4 flex justify-end">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                    className="w-14 h-14 rounded-full border-2 border-dashed border-[#E11D2A] flex items-center justify-center"
                  >
                    <span className="w-3 h-3 rounded-full bg-white" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {visualKey === 'marc' && (
          <div className="relative w-full max-w-[420px]">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-[12px] border border-white/20 bg-[#121212]/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                <span className="font-mono text-[9px] tracking-[0.18em] text-[#FF3B47] uppercase font-bold">
                  FULL WEB · MARC.CO.IN
                </span>
                <span className="font-mono text-[9px] text-white/60">EST. 1981</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-display text-lg sm:text-2xl text-white">
                    MARC. CO
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.14em] text-white/70 uppercase mt-1">
                    Electrical Appliances · OEM &amp; D2C
                  </div>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-3 py-1.5 rounded-full border border-[#E11D2A] bg-[#E11D2A]/15 font-mono text-[9px] tracking-widest text-white uppercase"
                >
                  40+ YRS SCALE
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Bottom Subtle Motion Timecode / Badge */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2A] animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/60">
            INTERACTIVE MOTION REEL
          </span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
          URBRAND 360 STUDIO
        </span>
      </div>
    </div>
  );
};

/**
 * Hero Animated Video Showreel for the /work Page
 * Loops the studio showreel video alongside dynamic kinetic client chapter transitions.
 */
export const WorkMasterShowreel: React.FC<{
  onSelectProject?: (slug: WorkVisualKey) => void;
}> = ({ onSelectProject }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORK_PROJECTS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const currentProject = WORK_PROJECTS[activeIndex];

  return (
    <div className="relative w-full h-[380px] sm:h-[480px] md:h-[580px] rounded-[16px] sm:rounded-[22px] overflow-hidden bg-[#0A0A0A] border border-[#0A0A0A]/15 shadow-[0_30px_90px_rgba(0,0,0,0.2)]">
      {/* Real Looping Studio Showreel Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/video/urbrand360-reel-poster.webp"
        aria-label="URBrand 360 Client Work Showreel"
        className="absolute inset-0 w-full h-full object-cover opacity-35 grayscale contrast-125"
      >
        <source src="/video/urbrand360-reel-720p.mp4" media="(max-width: 768px)" type="video/mp4" />
        <source src="/video/urbrand360-reel-1080p.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/70" />

      {/* Cycling Bespoke Client Motion Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-5 sm:p-8 md:p-12">
        {/* Top Reel HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/70 border border-white/15 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#E11D2A] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white font-semibold">
              WORK SHOWREEL · 2026
            </span>
          </div>

          {/* Interactive Chapter Pills */}
          <div className="hidden sm:flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/15">
            {WORK_PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#E11D2A] text-white font-bold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {proj.number} {proj.client}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Center Feature Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end my-auto"
          >
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF3B47] font-bold block">
                {currentProject.number} / {currentProject.scope}
              </span>
              <h2 className="font-display text-[clamp(28px,4vw,54px)] leading-[1.03] text-white">
                {currentProject.client}
              </h2>
              <p className="font-sans text-[14px] sm:text-[16px] text-white/85 max-w-xl font-light leading-relaxed">
                {currentProject.editorialHeadline}
              </p>

              {onSelectProject && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentProject.slug)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white border-b border-[#FF3B47] pb-1 hover:text-[#FF3B47] transition-colors cursor-pointer"
                  >
                    <span>EXPLORE CASE STUDY</span>
                    <span>→</span>
                  </button>
                </div>
              )}
            </div>

            <div className="hidden lg:block lg:col-span-5 h-52 rounded-[14px] overflow-hidden border border-white/20 shadow-2xl">
              <ClientAnimatedReel visualKey={currentProject.id} />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Progress Indicator Bars */}
        <div className="grid grid-cols-5 gap-2 pt-2">
          {WORK_PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Preview ${proj.client}`}
              className="group text-left cursor-pointer"
            >
              <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden mb-1.5">
                {idx === activeIndex ? (
                  <motion.div
                    key={`progress-${activeIndex}`}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3.6, ease: 'linear' }}
                    className="h-full bg-[#E11D2A]"
                  />
                ) : (
                  <div
                    className={`h-full ${
                      idx < activeIndex ? 'w-full bg-white/60' : 'w-0'
                    }`}
                  />
                )}
              </div>
              <span className="hidden md:block font-mono text-[9px] uppercase tracking-[0.14em] text-white/60 group-hover:text-white truncate">
                {proj.client}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
