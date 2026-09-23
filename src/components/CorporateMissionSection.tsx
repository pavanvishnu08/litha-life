import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IconResponsibleBusiness, IconQuality, IconResearch } from './icons/SciIcons';

export function CorporateMissionSection() {
  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authoritative Editorial Typography */}
          <div className="lg:col-span-7">
            <div className="section-eyebrow mb-3">Corporate Purpose &amp; Governance</div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#081633] tracking-tight leading-[1.15]">
              Built on scientific integrity, engineered for patient outcomes worldwide.
            </h2>
            <div className="w-16 h-1 bg-blue-700 mt-6 mb-6" />
            <p className="text-lg text-slate-700 leading-relaxed font-normal">
              At Litha Life Sciences, our mission is to expand global access to advanced pharmaceutical therapies by mastering the chemical transformations that make medicines safe, scalable, and affordable.
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              We operate as a responsible life-sciences enterprise, holding ourselves accountable to international pharmacopoeial standards, environmental stewardship, and absolute confidentiality for our partner innovators.
            </p>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded bg-[#081633] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-900 transition-colors"
              >
                About Litha Leadership &amp; History
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Structured Principles (No generic buzzword cards) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded border border-slate-200 bg-white flex items-center justify-center text-blue-700 shrink-0">
                <IconResponsibleBusiness size={20} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
                  Green Chemistry &amp; Atom Economy
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Systematic solvent recovery, catalytic pathway design to minimize hazardous reagents, and Zero Liquid Discharge (ZLD) effluent standards.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded border border-slate-200 bg-white flex items-center justify-center text-blue-700 shrink-0">
                <IconQuality size={20} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
                  Regulatory &amp; Data Integrity
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  21 CFR Part 11-aligned data logging, auditable electronic analytical records, and uncompromised intellectual property protection.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded border border-slate-200 bg-white flex items-center justify-center text-blue-700 shrink-0">
                <IconResearch size={20} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-slate-900 mb-1">
                  Collaborative Scientific Partnership
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct scientist-to-scientist communication channels, transparent milestone reporting, and dedicated project management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
