import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

const INFRASTRUCTURE_AREAS = [
  {
    title: 'R&D Laboratories',
    detail: 'Route scouting, process chemistry, and analytical verification.',
  },
  {
    title: 'Process Synthesis Suites',
    detail: 'Chemical synthesis environments for intermediates and APIs.',
  },
  {
    title: 'Quality Control',
    detail: 'Analytical characterization and batch documentation.',
  },
];

export function InfrastructureSection() {
  const [primaryError, setPrimaryError] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="infrastructure-heading"
      className="py-24 sm:py-32 bg-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0b3a91] mb-4">
              Infrastructure
            </p>
            <h2
              id="infrastructure-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#081633] tracking-tight leading-[1.12]"
            >
              Infrastructure for Pharmaceutical Excellence
            </h2>
          </div>

          <Link
            to="/infrastructure"
            className="px-6 py-3 rounded-[4px] bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors self-start lg:self-auto active:scale-[0.98]"
          >
            Explore Infrastructure
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Primary Facility Image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 overflow-hidden border border-slate-200 bg-white aspect-[16/10]"
          >
            <img
              src={
                primaryError
                  ? '/examining-sample-with-microscope.jpg'
                  : 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85'
              }
              alt="Pharmaceutical manufacturing and process engineering infrastructure"
              loading="lazy"
              onError={() => setPrimaryError(true)}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Secondary Image + Minimal Fact List */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="overflow-hidden border border-slate-200 bg-white aspect-[16/9]">
              <img
                src={
                  secondaryError
                    ? '/still-life-laboratory-samples.jpg'
                    : '/examining-sample-with-microscope.jpg'
                }
                alt="Laboratory analytical inspection"
                loading="lazy"
                onError={() => setSecondaryError(true)}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="border-t border-slate-200 divide-y divide-slate-200">
              {INFRASTRUCTURE_AREAS.map((area) => (
                <div key={area.title} className="py-4">
                  <h3 className="font-heading font-semibold text-sm text-[#081633]">
                    {area.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{area.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
