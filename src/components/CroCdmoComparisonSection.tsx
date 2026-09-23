import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { IconCRO, IconCDMO } from './icons/SciIcons';

export function CroCdmoComparisonSection() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="section-eyebrow mb-2">Service Models Comparison</div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight">
            CRO vs. CDMO: Seamless transition from lab to commercial scale.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Eliminate tech-transfer friction. Whether you require novel synthesis route design or immediate multi-kilo campaign manufacturing, our cross-functional team delivers continuity under one roof.
          </p>
        </div>

        {/* Two-Column Technical Comparison */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* CRO Column (Laboratory & Synthesis Focus) */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded border border-blue-200 bg-blue-50 text-blue-700 flex items-center justify-center">
                    <IconCRO size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-slate-900">
                      Contract Research (CRO)
                    </h3>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                      Discovery &middot; Route Chemistry &middot; Analytical Dev
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                  Lab to Kilo
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Tailored for innovators seeking non-infringing synthetic pathways, impurity profiling, and robust process optimization before committing to commercial capital.
              </p>

              {/* Technical Capability Checklist */}
              <div className="space-y-3 mb-8">
                {[
                  { label: 'Synthetic Route Scouting', detail: 'Exploration of 2-4 synthetic routes for yield, raw material cost, and IP safety' },
                  { label: 'Process Chemistry Optimization', detail: 'Design of Experiments (DoE) for temperature, solvent, catalyst, and time' },
                  { label: 'Analytical Method Development', detail: 'Custom HPLC, GC, LC-MS methods for assay and impurity detection' },
                  { label: 'Reference Standard Characterization', detail: 'Structure elucidation by 1H-NMR, 13C-NMR, Mass Spec, and elemental analysis' },
                  { label: 'Impurity Profiling & Isolation', detail: 'Preparative chromatography isolation of unknown process-related degradants' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs">
                    <div className="w-4 h-4 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">{item.label}: </span>
                      <span className="text-slate-600">{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500">Typical Output: 10g – 5kg</span>
              <Link
                to="/cro-cdmo-solutions"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900"
              >
                CRO Capabilities <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* CDMO Column (Development & Commercial Manufacturing Focus) */}
          <div className="bg-[#081633] border border-slate-800 text-white rounded-lg p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded border border-cyan-400/30 bg-white/5 text-cyan-300 flex items-center justify-center">
                    <IconCDMO size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-white">
                      Contract Development &amp; Mfg (CDMO)
                    </h3>
                    <span className="text-xs font-mono text-cyan-300/80 uppercase tracking-wider">
                      Scale-Up &middot; cGMP Production &middot; Filing Support
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded border border-cyan-400/30">
                  Pilot to Metric Tons
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Engineered for pharmaceutical sponsors scaling up to pilot validation batches and regular multi-ton commercial supply campaigns with full regulatory dossier support.
              </p>

              {/* Technical Capability Checklist */}
              <div className="space-y-3 mb-8">
                {[
                  { label: 'Pilot Plant Validation', detail: '50L to 500L trials validating reaction kinetics, heat transfer, and safety calorimetry' },
                  { label: 'Technology Transfer Protocols', detail: 'Disciplined transfer packages with full SOPs, BMRs, and in-process controls' },
                  { label: 'Commercial Synthesis Facilities', detail: '1,000L to 5,000L glass-lined and SS-316 reactor vessels with cleanroom drying' },
                  { label: 'Regulatory Compliance Packages', detail: 'Batch manufacturing records, validation documentation, and DMF/CEP data' },
                  { label: 'Supply Chain Redundancy', detail: 'Dual-sourced raw materials and inventory buffers to prevent line outages' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs">
                    <div className="w-4 h-4 rounded-full bg-cyan-400/10 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-bold text-white">{item.label}: </span>
                      <span className="text-slate-300">{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Typical Output: 50kg – Commercial Tons</span>
              <Link
                to="/api-manufacturing"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-white"
              >
                CDMO Infrastructure <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
