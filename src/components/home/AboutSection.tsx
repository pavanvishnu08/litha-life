import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

const ABOUT_POINTS = [
  'Led by dedicated professionals with a strong technical orientation.',
  'Focused on Active Pharmaceutical Ingredients and intermediates.',
  'Active development of an organised pharmaceutical product portfolio.',
  'Committed to chemical quality and practical affordability.',
  'Serving domestic partners alongside international business ambitions.',
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-home-heading"
      className="py-24 sm:py-32 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0b3a91] mb-4">
              About Litha Life Sciences
            </p>

            <h2
              id="about-home-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#081633] tracking-tight leading-[1.12] mb-6"
            >
              A Focused Approach to Pharmaceutical Progress
            </h2>

            <p className="text-base text-slate-600 leading-relaxed max-w-lg mb-8">
              Litha Life Sciences Private Limited combines technical chemistry expertise with a disciplined focus on APIs, intermediates, and portfolio development.
            </p>

            <Link
              to="/about"
              className="text-xs font-heading font-semibold uppercase tracking-wider text-[#0b3a91] hover:text-[#081633] transition-colors"
            >
              Read Full Company Story &rarr;
            </Link>
          </motion.div>

          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 border-t border-slate-200 divide-y divide-slate-200"
          >
            {ABOUT_POINTS.map((point, idx) => (
              <li
                key={point}
                className="py-5 flex items-baseline gap-5 text-sm sm:text-base text-[#081633]"
              >
                <span className="font-mono text-xs text-slate-400">
                  0{idx + 1}
                </span>
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
