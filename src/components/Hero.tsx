import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface CapabilityItem {
  id: string;
  num: string;
  label: string;
  title: string;
  caption: string;
  annotation: string;
  description: string;
  imageUrl: string;
  fallbackImageUrl: string;
  alt: string;
  to: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cro',
    num: '01',
    label: 'CRO',
    title: 'Contract Research Organization',
    caption: 'Route Scouting & Analytical Method Development',
    annotation: 'BENCH SYNTHESIS · METHOD VALIDATION',
    description:
      'Synthetic route scouting, reaction parameter optimization, and custom analytical method development at laboratory scale.',
    imageUrl: '/examining-sample-with-microscope.jpg',
    fallbackImageUrl:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=85',
    alt: 'Laboratory researcher conducting pharmaceutical sample analysis',
    to: '/cro-cdmo-solutions',
  },
  {
    id: 'cdmo',
    num: '02',
    label: 'CDMO',
    title: 'Contract Development & Manufacturing',
    caption: 'Process Development & Scale-Up',
    annotation: 'PILOT SCALE-UP · TECHNOLOGY TRANSFER',
    description:
      'Structured process development, pilot trials, and technology transfer from laboratory routes into commercial reactor suites.',
    imageUrl:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    fallbackImageUrl: '/still-life-laboratory-samples.jpg',
    alt: 'Pharmaceutical CDMO process development and manufacturing equipment',
    to: '/cro-cdmo-solutions',
  },
  {
    id: 'impurity',
    num: '03',
    label: 'Impurity Solutions',
    title: 'Impurity Reference Standards',
    caption: 'Isolation, Synthesis & Characterization',
    annotation: 'REFERENCE STANDARDS · COA DOSSIERS',
    description:
      'Synthesized, isolated, and characterized pharmaceutical impurity reference standards supported by spectroscopic COA dossiers.',
    imageUrl: '/still-life-laboratory-samples.jpg',
    fallbackImageUrl:
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=85',
    alt: 'Pharmaceutical laboratory reference standard vials and sample bottles',
    to: '/catalog',
  },
  {
    id: 'api-intermediates',
    num: '04',
    label: 'APIs & Intermediates',
    title: 'APIs & Advanced Intermediates',
    caption: 'Precision Chemistry to Commercial Supply',
    annotation: 'REGULATED SYNTHESIS · KSMs & APIs',
    description:
      'Development, scaling, and manufacturing of Active Pharmaceutical Ingredients, Advanced Intermediates, and Key Starting Materials.',
    imageUrl:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=85',
    fallbackImageUrl: '/examining-sample-with-microscope.jpg',
    alt: 'Precision pharmaceutical chemical synthesis glassware',
    to: '/api-manufacturing',
  },
];

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || isPaused) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, isPaused]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setScrollY(0);
      return;
    }

    function onScroll() {
      setScrollY(Math.min(window.scrollY, 400));
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [shouldReduceMotion]);

  const activeCapability = CAPABILITIES[activeIdx];
  const parallaxOffset = shouldReduceMotion ? 0 : scrollY * 0.05;

  return (
    <section
      aria-label="Litha Life Sciences Hero"
      className="relative w-full overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Subtle architectural dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundSize: '28px 28px',
          backgroundImage:
            'radial-gradient(circle, rgba(11, 58, 145, 0.07) 1px, transparent 1px)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div
          className="grid lg:grid-cols-12 items-center gap-10 lg:gap-12 xl:gap-16"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* LEFT CONTENT AREA (~50%) — Editorial Headline & Capability Selector */}
          <div className="lg:col-span-6 lg:order-1 flex flex-col justify-center">
            {/* Eyebrow */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="section-eyebrow eyebrow-dark mb-5"
            >
              LITHA LIFE SCIENCES / PHARMACEUTICAL SOLUTIONS
            </motion.div>

            {/* Staggered Main Headline */}
            <h1 className="font-heading font-extrabold tracking-tight leading-[1.06] text-[#081633] text-4xl sm:text-5xl xl:text-[56px] mb-5">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  Advancing Chemistry.
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  Enabling{' '}
                  <span className="text-[#0b3a91]">
                    Better <span className="text-[#0ea5e9]">Health.</span>
                  </span>
                </motion.span>
              </span>
            </h1>

            {/* Supporting Text */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mb-7"
            >
              Your trusted partner in pharmaceutical intermediates, APIs, and specialised research and manufacturing solutions for domestic and international partners.
            </motion.p>

            {/* 4-Option Capability Selector (Architectural Hairline List) */}
            <motion.div
              role="tablist"
              aria-label="Pharmaceutical Capabilities"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 mb-6"
            >
              {CAPABILITIES.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.42 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group relative flex items-center justify-between gap-3 py-3.5 px-3 sm:px-4 border-b border-slate-200 text-left transition-colors cursor-pointer sm:odd:border-r ${isActive
                      ? 'bg-slate-50/95 text-[#081633]'
                      : 'bg-white text-slate-600 hover:bg-slate-50/60 hover:text-[#081633]'
                      }`}
                  >
                    {/* Animated active vertical indicator bar */}
                    {isActive && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'hero-capability-indicator'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#0ea5e9]"
                      />
                    )}

                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold transition-colors ${isActive ? 'text-[#0ea5e9]' : 'text-slate-400'
                          }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-slate-300 font-mono text-xs" aria-hidden="true">
                        &mdash;
                      </span>
                      <span
                        className={`font-heading text-sm font-bold truncate transition-colors ${isActive ? 'text-[#081633]' : 'text-slate-700'
                          }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-all duration-300 ${isActive
                        ? 'text-[#0b3a91] translate-x-0 opacity-100'
                        : 'text-slate-400 -translate-x-1 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                        }`}
                    />
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Active Capability Details Readout */}
            <div className="min-h-[84px] mb-7 pl-4 border-l-2 border-[#0b3a91]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapability.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: 8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="font-heading text-sm sm:text-base font-bold text-[#081633] mb-1">
                    {activeCapability.num} &mdash; {activeCapability.title}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                    {activeCapability.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Calls to Action */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <Link
                to={activeCapability.to}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm font-heading text-xs sm:text-sm font-bold tracking-wider uppercase bg-[#0b3a91] text-white hover:bg-[#07286a] transition-all active:scale-[0.99] group"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/catalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm font-heading text-xs sm:text-sm font-bold tracking-wider uppercase text-[#081633] hover:text-[#0b3a91] bg-white border border-slate-300 hover:border-[#0b3a91] transition-all active:scale-[0.99]"
              >
                <span>View Product Portfolio</span>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT VISUAL AREA (~50%) — Large Circular Scientific Composition */}
          <div className="lg:col-span-6 lg:order-2 flex flex-col items-center">
            <motion.div
              className="relative flex items-center justify-center aspect-square w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[460px] xl:max-w-[500px]"
              style={{ y: parallaxOffset }}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Outer Orbital Measurement Ring (extremely slow rotation) */}
              <motion.svg
                viewBox="0 0 500 500"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 110, repeat: Infinity, ease: 'linear' }
                }
              >
                {/* Primary fine orbital circle */}
                <circle
                  cx="250"
                  cy="250"
                  r="242"
                  fill="none"
                  stroke="rgba(11, 58, 145, 0.14)"
                  strokeWidth="1"
                />
                {/* Precision measurement arc highlight */}
                <path
                  d="M 250 8 A 242 242 0 0 1 421 79"
                  fill="none"
                  stroke="rgba(14, 165, 233, 0.45)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {/* Fine measurement ticks on cardinal & diagonal bearings */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const r1 = 236;
                  const r2 = deg % 90 === 0 ? 248 : 242;
                  return (
                    <line
                      key={deg}
                      x1={250 + Math.cos(rad) * r1}
                      y1={250 + Math.sin(rad) * r1}
                      x2={250 + Math.cos(rad) * r2}
                      y2={250 + Math.sin(rad) * r2}
                      stroke={
                        deg % 90 === 0
                          ? 'rgba(14, 165, 233, 0.55)'
                          : 'rgba(148, 163, 184, 0.45)'
                      }
                      strokeWidth={deg % 90 === 0 ? '1.5' : '1'}
                    />
                  );
                })}
                {/* Orbital node point with gentle pulse */}
                <motion.circle
                  cx="250"
                  cy="8"
                  r="3.2"
                  fill="#0ea5e9"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { r: [3, 4.5, 3], opacity: [0.95, 0.45, 0.95] }
                  }
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                />
              </motion.svg>

              {/* Inner Dashed Precision Ring & Molecular Hexagon Geometry */}
              <motion.svg
                viewBox="0 0 500 500"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 140, repeat: Infinity, ease: 'linear' }
                }
              >
                <circle
                  cx="250"
                  cy="250"
                  r="218"
                  fill="none"
                  stroke="rgba(14, 165, 233, 0.22)"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
                {/* Subtle benzene / molecular hexagon reference on upper-right arc */}
                <g
                  transform="translate(396, 86) rotate(14)"
                  fill="none"
                  stroke="rgba(11, 58, 145, 0.28)"
                  strokeWidth="1.2"
                >
                  <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" />
                  <circle cx="0" cy="0" r="8" strokeDasharray="2 2" />
                </g>
              </motion.svg>

              {/* Top-Left Numbered Indicator */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="hidden sm:flex items-center gap-2 absolute top-4 left-2 z-20 bg-white/95 px-2 py-0.5"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeCapability.num}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="font-mono text-xs font-bold text-[#0b3a91]"
                  >
                    {activeCapability.num}
                  </motion.span>
                </AnimatePresence>
                <span className="w-4 h-px bg-slate-300" />
                <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                  0{CAPABILITIES.length}
                </span>
              </motion.div>

              {/* Bottom-Right Technical Annotation */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="hidden sm:block absolute bottom-5 right-0 z-20 bg-white/95 px-2.5 py-0.5 text-right"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeCapability.id}
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase"
                  >
                    {activeCapability.annotation}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              {/* Primary Circular Image Viewport */}
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-[78%] h-[78%] rounded-full overflow-hidden border border-slate-200 bg-slate-100"
              >
                {CAPABILITIES.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  const src = failedImages[item.id]
                    ? item.fallbackImageUrl
                    : item.imageUrl;

                  return (
                    <motion.img
                      key={item.id}
                      src={src}
                      alt={item.alt}
                      loading="eager"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? 1 : 1.05,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`absolute inset-0 w-full h-full object-cover ${isActive ? 'z-10' : 'z-0 pointer-events-none'
                        }`}
                    />
                  );
                })}
                {/* Subtle hair-thin inner rim for crisp edge separation */}
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-slate-900/10 pointer-events-none z-20" />
              </motion.div>
            </motion.div>

            {/* Clean Editorial Caption Identifying Active Capability */}
            <div className="mt-5 w-full max-w-[420px] pt-3.5 border-t border-slate-200 flex items-center justify-between gap-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapability.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="w-full flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#0ea5e9] shrink-0">
                      {activeCapability.num}
                    </span>
                    <span className="font-heading text-xs sm:text-sm font-bold text-[#081633] truncate">
                      {activeCapability.label}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 text-right truncate">
                    {activeCapability.caption}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
