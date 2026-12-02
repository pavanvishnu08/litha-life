import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface Capability {
  num: string;
  name: string;
  summary: string;
  imageUrl: string;
  fallbackUrl: string;
  alt: string;
  to: string;
}

const CAPABILITIES: Capability[] = [
  {
    num: '01',
    name: 'CRO',
    summary:
      'Contract research, synthetic route scouting, and analytical method development.',
    imageUrl: '/examining-sample-with-microscope.jpg',
    fallbackUrl:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=85',
    alt: 'Laboratory researcher examining pharmaceutical samples',
    to: '/cro-cdmo-solutions',
  },
  {
    num: '02',
    name: 'CDMO',
    summary:
      'Contract process development, pilot execution, and manufacturing transfer.',
    imageUrl:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: '/still-life-laboratory-samples.jpg',
    alt: 'Pharmaceutical process development and manufacturing equipment',
    to: '/cro-cdmo-solutions',
  },
  {
    num: '03',
    name: 'Impurity Solutions',
    summary:
      'Synthesized, isolated, and characterized pharmaceutical impurity reference standards.',
    imageUrl: '/still-life-laboratory-samples.jpg',
    fallbackUrl:
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=85',
    alt: 'Pharmaceutical laboratory reference sample vials',
    to: '/catalog',
  },
  {
    num: '04',
    name: 'APIs & Intermediates',
    summary:
      'Pharmaceutical APIs, advanced intermediates, KSMs, and raw materials.',
    imageUrl:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=85',
    fallbackUrl: '/examining-sample-with-microscope.jpg',
    alt: 'Precision synthesis of APIs and pharmaceutical intermediates',
    to: '/api-manufacturing',
  },
];

function MinimalArrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CapabilitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const active = CAPABILITIES[activeIdx];

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="py-24 sm:py-32 bg-[#061024] text-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-16 sm:mb-20"
        >
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0ea5e9] mb-4">
            Pharmaceutical Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-white tracking-tight leading-[1.12]"
          >
            From Research to Pharmaceutical Manufacturing
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Integrated pharmaceutical solutions supporting research, development, and manufacturing requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Minimal Interactive List */}
          <div className="lg:col-span-7 border-t border-white/12">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={cap.num}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className="group border-b border-white/12 py-6 sm:py-7 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="text-left flex-1 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            isActive ? 'text-[#0ea5e9]' : 'text-slate-500'
                          }`}
                        >
                          {cap.num}
                        </span>
                        <h3
                          className={`font-heading font-semibold text-xl sm:text-2xl tracking-tight transition-colors ${
                            isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                          }`}
                        >
                          {cap.name}
                        </h3>
                      </div>
                      <p
                        className={`mt-2 pl-8 text-sm leading-relaxed max-w-lg transition-colors ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {cap.summary}
                      </p>
                    </button>

                    <Link
                      to={cap.to}
                      className={`pl-8 sm:pl-0 inline-flex items-center gap-2 text-xs font-medium tracking-wide transition-colors shrink-0 ${
                        isActive ? 'text-[#0ea5e9]' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>Explore</span>
                      <MinimalArrow className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quiet Circular Image Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative flex items-center justify-center aspect-square w-full max-w-[280px] sm:max-w-[360px]">
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="176"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              </svg>

              <div className="w-[82%] h-[82%] rounded-full overflow-hidden border border-white/15 bg-[#081633]">
                {CAPABILITIES.map((cap, idx) => {
                  const isActive = idx === activeIdx;
                  const src = failedImages[cap.num] ? cap.fallbackUrl : cap.imageUrl;
                  return (
                    <motion.img
                      key={cap.num}
                      src={src}
                      alt={cap.alt}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cap.num]: true }))
                      }
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
                      className={`absolute inset-0 w-full h-full object-cover ${
                        isActive ? 'z-10' : 'z-0 pointer-events-none'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="mt-6 w-full max-w-[340px] pt-3 border-t border-white/12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.num}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="font-mono text-[#0ea5e9]">
                    {active.num} &mdash; {active.name}
                  </span>
                  <Link
                    to={active.to}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    View details
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
