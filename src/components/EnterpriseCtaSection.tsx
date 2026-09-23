import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone } from 'lucide-react';

export function EnterpriseCtaSection() {
  return (
    <section className="py-16 bg-[#081633] text-white border-b border-slate-800">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 bg-white/5 border border-white/10 rounded-lg p-8 sm:p-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2">
              Corporate &middot; Commercial &middot; Research Inquiries
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight">
              Initiate a technical consultation or request a formal quotation.
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Connect directly with our synthesis chemists and project management team. Submit your target molecule, purity specification, or batch requirement for a prompt technical evaluation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded bg-blue-600 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors whitespace-nowrap shadow-sm"
            >
              Submit RFQ / Inquiry
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href="mailto:info@lithalife.com"
              className="inline-flex items-center justify-center gap-2 rounded border border-white/20 bg-white/5 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              info@lithalife.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
