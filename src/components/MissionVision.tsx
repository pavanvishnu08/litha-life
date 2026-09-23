import { useState, useEffect } from 'react';
import { useInView } from '../lib/useInView';

const STATEMENTS = [
  {
    label: 'MISSION',
    text: 'High-quality and affordable pharmaceutical solutions for better global healthcare.',
  },
  {
    label: 'VISION',
    text: 'Global leadership in APIs and Pharmaceutical Intermediates through innovation and quality.',
  },
];

/**
 * Section 9 — Mission & Vision
 * Large typography only. Animated crossfade between Mission and Vision.
 * NO CARDS. Pure editorial typography + negative space.
 */
export function MissionVision() {
  const { ref, isInView } = useInView(0.2);
  const [activeIdx, setActiveIdx] = useState(0);

  // Auto-rotate between Mission and Vision
  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STATEMENTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section ref={ref} className="relative py-28 sm:py-40 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Toggle indicators */}
          <div className="flex items-center justify-center gap-8 mb-12">
            {STATEMENTS.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`tech-annotation transition-all duration-500 pb-2 border-b-2 ${
                  activeIdx === idx
                    ? 'text-[#0b3a91] border-[#0b3a91]'
                    : 'text-slate-400 border-transparent hover:text-slate-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Statement */}
          <div className="relative min-h-[160px] flex items-center justify-center">
            {STATEMENTS.map((s, idx) => (
              <p
                key={idx}
                className={`absolute inset-0 flex items-center justify-center font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#081633] leading-tight tracking-tight transition-all duration-700 ${
                  activeIdx === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                {s.text}
              </p>
            ))}
          </div>

          {/* Thin decorative line */}
          <div className="mt-16 mx-auto w-16 h-px bg-slate-300" />
        </div>
      </div>
    </section>
  );
}
