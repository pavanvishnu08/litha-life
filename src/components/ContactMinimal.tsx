import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../lib/useInView';

/**
 * Section 10 — Contact CTA
 * Editorial minimal contact section. Large headline + supporting line + CTA.
 * Contact details cleanly below, separated by thin lines.
 * NO form box.
 */
export function ContactMinimal() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section ref={ref} className="relative py-28 sm:py-36 bg-[#f8fafc] overflow-hidden border-t border-slate-200">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          {/* Heading */}
          <h2 className="display-lg text-[#081633] mb-6">
            <span
              className={`block text-4xl sm:text-5xl lg:text-[56px] transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Let's build
            </span>
            <span
              className={`block text-4xl sm:text-5xl lg:text-[56px] mt-1 transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              better healthcare.
            </span>
          </h2>

          {/* Supporting line */}
          <p
            className={`text-slate-500 text-base sm:text-lg max-w-lg leading-relaxed mb-10 transition-all duration-700 delay-200 ${isInView ? 'opacity-100' : 'opacity-0'}`}
          >
            Discuss your product, development or manufacturing requirements with our team.
          </p>

          {/* CTA */}
          <div className={`mb-16 transition-all duration-700 delay-300 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b3a91] hover:text-[#0ea5e9] transition-colors group"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Contact details — thin lines, no cards */}
          <div
            className={`space-y-0 transition-all duration-700 delay-400 ${isInView ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-4 border-t border-slate-200">
              <span className="tech-annotation text-slate-400 w-20 shrink-0">EMAIL</span>
              <a href="mailto:info@lithalife.com" className="text-sm font-medium text-[#081633] hover:text-[#0b3a91] transition-colors">
                info@lithalife.com
              </a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-4 border-t border-slate-200">
              <span className="tech-annotation text-slate-400 w-20 shrink-0">PHONE</span>
              <a href="tel:+918790545679" className="text-sm font-medium font-mono text-[#081633] hover:text-[#0b3a91] transition-colors">
                +91 8790545679
              </a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 py-4 border-t border-slate-200">
              <span className="tech-annotation text-slate-400 w-20 shrink-0 mt-0.5">ADDRESS</span>
              <span className="text-sm text-slate-600 leading-relaxed">
                #Block A-205, Pagadala Pride, Bachupally (V),<br />
                Medchal-Malkajigiri, Telangana, India — 500090
              </span>
            </div>
            <div className="border-t border-slate-200" />
          </div>
        </div>
      </div>
    </section>
  );
}
