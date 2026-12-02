import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

const PRINCIPLES = [
  'Exceptional Quality Standards',
  'Innovative Research and Development',
  'Responsible Business',
  'Ethical Practices',
  'Environmental Sustainability',
  'Community Well-Being',
];

export function QualityBusinessSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="quality-heading"
      className="py-24 sm:py-32 bg-[#061024] text-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Clean Circular Quality Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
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
                <img
                  src={
                    imgError
                      ? 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=85'
                      : '/still-life-laboratory-samples.jpg'
                  }
                  alt="Pharmaceutical quality control samples"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Minimal Principles List */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0ea5e9] mb-4">
              Quality &amp; Responsible Business
            </p>

            <h2
              id="quality-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-white tracking-tight leading-[1.12] mb-5"
            >
              Quality Is Built Into Every Process
            </h2>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl mb-10">
              Quality and responsible stewardship guide every synthesis step, analytical verification, and release decision.
            </p>

            <ul className="border-t border-white/12 divide-y divide-white/12 mb-9">
              {PRINCIPLES.map((title, idx) => (
                <li
                  key={title}
                  className="py-4 flex items-baseline gap-5"
                >
                  <span className="font-mono text-xs text-[#0ea5e9]">
                    0{idx + 1}
                  </span>
                  <span className="font-heading font-medium text-base text-slate-100">
                    {title}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              to="/why-us"
              className="text-xs font-heading font-semibold uppercase tracking-wider text-[#0ea5e9] hover:text-white transition-colors"
            >
              Review Quality Principles &rarr;
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
