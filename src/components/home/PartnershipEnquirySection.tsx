import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

export function PartnershipEnquirySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="partnership-heading"
      className="py-24 sm:py-32 bg-[#081633] text-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0ea5e9] mb-4">
              Enquiries &amp; Partnerships
            </p>

            <h2
              id="partnership-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[46px] text-white tracking-tight leading-[1.1] mb-5"
            >
              Let&apos;s Build Better Pharmaceutical Solutions Together.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed max-w-lg mb-10">
              Connect with Litha Life Sciences for product enquiries, research requirements and manufacturing partnerships.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-[4px] bg-[#0ea5e9] hover:bg-sky-400 text-[#061024] font-heading text-xs font-bold tracking-wider uppercase transition-colors active:scale-[0.98]"
              >
                Contact Our Team
              </Link>

              <Link
                to="/catalog"
                className="px-6 py-3.5 rounded-[4px] border border-white/25 hover:border-white text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                Explore Products
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 border-t border-white/15 divide-y divide-white/15"
          >
            <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 w-24 shrink-0">
                Email
              </span>
              <a
                href="mailto:info@lithalife.com"
                className="text-sm text-white hover:text-[#0ea5e9] transition-colors"
              >
                info@lithalife.com
              </a>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 w-24 shrink-0">
                Phone
              </span>
              <a
                href="tel:+918790545679"
                className="text-sm font-mono text-white hover:text-[#0ea5e9] transition-colors"
              >
                +91 8790545679
              </a>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 w-24 shrink-0">
                WhatsApp
              </span>
              <a
                href="https://wa.me/918790545679"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-200 hover:text-[#0ea5e9] transition-colors"
              >
                +91 8790545679
              </a>
            </div>

            <div className="py-5 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 w-24 shrink-0 mt-0.5">
                Address
              </span>
              <span className="text-sm text-slate-300 leading-relaxed">
                #Block A-205, Pagadala Pride, Bachupally (V),
                <br />
                Medchal-Malkajigiri, Telangana, India &mdash; 500090
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
