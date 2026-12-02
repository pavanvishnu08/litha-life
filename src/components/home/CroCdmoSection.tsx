import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

const CAPABILITY_LINES = [
  'Research & analytical method development',
  'Custom synthesis and route scouting',
  'Pharmaceutical process development',
  'Contract manufacturing and supply',
];

export function CroCdmoSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="cro-cdmo-heading"
      className="py-24 sm:py-32 bg-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Clean Editorial Image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
              <img
                src={
                  imgError
                    ? 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=85'
                    : '/examining-sample-with-microscope.jpg'
                }
                alt="Pharmaceutical research and analytical sample examination"
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Asymmetric Minimal Editorial Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0b3a91] mb-4">
              CRO &amp; CDMO
            </p>

            <h2
              id="cro-cdmo-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#081633] tracking-tight leading-[1.1] mb-5"
            >
              Research. Develop. Manufacture.
            </h2>

            <p className="text-base text-slate-600 leading-relaxed max-w-lg mb-8">
              Contract research and contract manufacturing teams work together across route chemistry, process development, and product supply.
            </p>

            <ul className="border-t border-slate-200 divide-y divide-slate-200 mb-9 max-w-lg">
              {CAPABILITY_LINES.map((line, idx) => (
                <li
                  key={line}
                  className="py-3 flex items-baseline gap-4 text-sm text-[#081633]"
                >
                  <span className="font-mono text-xs text-slate-400">
                    0{idx + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/cro-cdmo-solutions"
              className="inline-block px-6 py-3 rounded-[4px] bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors active:scale-[0.98]"
            >
              Explore CRO &amp; CDMO
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
