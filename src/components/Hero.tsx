import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HeroCircle, HERO_SCENES } from './HeroCircle';

const PIPELINE_STEPS = [
  { label: '01 ROUTE SCOUTING', sub: 'Gram Scale' },
  { label: '02 PROCESS DEV', sub: 'Kilo Scale' },
  { label: '03 PILOT PLANT', sub: '100 Kg' },
  { label: '04 COMMERCIAL cGMP', sub: 'Multi-Ton' },
  { label: '05 GLOBAL REGULATORY', sub: 'DMF / CEP' },
];

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [entered, setEntered] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // Entrance animation delay
    const timer = setTimeout(() => setEntered(true), 100);

    function onScroll() {
      setScrollY(window.scrollY);
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Auto-advance scenes every 5.5s unless hovered
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeScene = HERO_SCENES[activeIdx];

  return (
    <section
      className="relative w-full overflow-hidden bg-white"
      style={{ minHeight: '96vh' }}
    >
      {/* Subtle technical dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />

      {/* Atmospheric ambient glow */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none opacity-40 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(11, 58, 145, 0.05) 50%, transparent 70%)',
        }}
      />

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 h-full">
        <div
          className="grid lg:grid-cols-12 items-center gap-12 lg:gap-4"
          style={{ minHeight: '86vh', paddingTop: '110px', paddingBottom: '40px' }}
        >
          {/* LEFT COLUMN — Editorial Brand & Capability Multiview (45%) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Live Operational Eyebrow */}
            <div
              className={`inline-flex items-center gap-2 mb-6 transition-all duration-700 ${
                entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0ea5e9] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ea5e9]" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-widest text-[#0b3a91] uppercase">
                LITHA LIFE SCIENCES · PHARMACEUTICAL MANUFACTURING
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-heading font-extrabold text-[#081633] mb-6 tracking-tight leading-[1.05]">
              <span
                className={`block text-5xl sm:text-6xl lg:text-[68px] transition-all duration-700 delay-150 ${
                  entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Chemistry.
              </span>
              <span
                className={`block text-5xl sm:text-6xl lg:text-[68px] transition-all duration-700 delay-300 ${
                  entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Engineered
              </span>
              <span
                className={`block text-5xl sm:text-6xl lg:text-[68px] text-transparent bg-clip-text bg-gradient-to-r from-[#0b3a91] via-[#0ea5e9] to-[#0b3a91] animate-text-shimmer transition-all duration-700 delay-450 ${
                  entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                at Scale.
              </span>
            </h1>

            {/* Supporting Description */}
            <p
              className={`text-slate-600 text-base sm:text-lg max-w-lg leading-relaxed mb-8 transition-all duration-700 delay-550 ${
                entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Custom organic synthesis, high-purity active pharmaceutical ingredients (APIs), and cGMP CDMO manufacturing engineered with stringent analytical precision.
            </p>

            {/* Action CTA Buttons */}
            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-700 ${
                entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Link
                to="/cro-cdmo-solutions"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-heading text-sm font-semibold tracking-wide uppercase bg-[#0b3a91] text-white hover:bg-[#07286a] transition-all shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-heading text-sm font-semibold tracking-wide text-slate-700 hover:text-[#0b3a91] bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/80 transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#0ea5e9]" />
                <span>View Product Catalog</span>
              </Link>
            </div>

            {/* Photographic Multiview Capability Selector */}
            <div
              className={`mt-10 pt-6 border-t border-slate-200/80 transition-all duration-700 delay-800 ${
                entered ? 'opacity-100' : 'opacity-0'
              }`}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-slate-500 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
                  SELECT FACILITY VIEW ({activeIdx + 1}/4)
                </span>
                <span className="font-mono text-[11px] text-[#0b3a91] font-medium">
                  {activeScene.metric} {activeScene.metricLabel}
                </span>
              </div>

              {/* 4 Interactive Thumbnail Pills with Real Unsplash Imagery */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {HERO_SCENES.map((scene, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative overflow-hidden group flex items-center gap-2.5 p-2 rounded-xl text-left transition-all duration-300 ${
                        isActive
                          ? 'bg-blue-50/90 border border-[#0b3a91]/40 shadow-xs ring-1 ring-[#0b3a91]/20'
                          : 'bg-white/80 hover:bg-slate-50/90 border border-slate-200/80 hover:shadow-xs'
                      }`}
                    >
                      {/* Circular image crop */}
                      <div
                        className={`w-9 h-9 rounded-full overflow-hidden shrink-0 transition-transform duration-300 ${
                          isActive
                            ? 'ring-2 ring-[#0b3a91] scale-105 shadow-xs'
                            : 'ring-1 ring-slate-200 group-hover:ring-[#0ea5e9]'
                        }`}
                      >
                        <img
                          src={scene.imageUrl}
                          alt={scene.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div
                          className={`font-heading text-xs font-bold truncate leading-tight ${
                            isActive ? 'text-[#0b3a91]' : 'text-slate-800'
                          }`}
                        >
                          {scene.category.split(' ')[0]}
                        </div>
                        <div className="font-mono text-[10px] text-slate-500 truncate">
                          {scene.metric}
                        </div>
                      </div>

                      {/* Auto-cycle timer progress bar indicator */}
                      {isActive && !isPaused && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-blue-100 overflow-hidden">
                          <div
                            key={`hero-timer-${activeIdx}`}
                            className="h-full bg-gradient-to-r from-[#0b3a91] to-[#0ea5e9]"
                            style={{
                              animation: 'progress-countdown 5.5s linear forwards',
                            }}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Master Orbital Multi-Lens Imagery (55%) */}
          <div
            className={`lg:col-span-7 flex items-center justify-center lg:justify-end relative transition-all duration-[1.2s] delay-200 ${
              entered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <HeroCircle
              scrollY={scrollY}
              activeIdx={activeIdx}
              setActiveIdx={setActiveIdx}
              className="lg:-mr-8 xl:-mr-16"
            />
          </div>
        </div>
      </div>

      {/* Industrial Pipeline Strip */}
      <div
        className="relative z-10 border-t border-slate-200/80 bg-slate-50/60 backdrop-blur-xs"
        style={{
          transform: `translateY(${-scrollY * 0.04}px)`,
        }}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-4">
          <div className="flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
            {PIPELINE_STEPS.map((step, i) => (
              <div key={step.label} className="flex items-center gap-4 shrink-0">
                <div>
                  <div
                    className="font-mono text-[11px] font-bold tracking-wider"
                    style={{
                      color: i === activeIdx ? '#0b3a91' : '#64748b',
                    }}
                  >
                    {step.label}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">
                    {step.sub}
                  </div>
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <div className="w-8 sm:w-16 h-px bg-slate-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
