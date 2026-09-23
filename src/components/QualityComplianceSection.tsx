import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IconQuality, IconChromatogram, IconDossier } from './icons/SciIcons';

const qualityStages = [
  {
    step: 'Q-01',
    title: 'Starting Material & Reagent Qualification',
    standard: 'Vendor Audit & Identity Testing',
    description: 'Every incoming Key Starting Material (KSM) and solvent undergoes 100% identity verification, impurity assay, and water content analysis before entering the production stream.'
  },
  {
    step: 'Q-02',
    title: 'In-Process Analytical Monitoring (IPC)',
    standard: 'Reaction Completion Checks',
    description: 'Continuous sampling at defined time points using calibrated HPLC and GC systems to verify conversion thresholds, unreacted intermediates, and isomeric ratios.'
  },
  {
    step: 'Q-03',
    title: 'Impurity Profiling & Elucidation',
    standard: 'ICH Q3A / Q3B Compliance',
    description: 'Comprehensive characterization of all organic, inorganic, and residual solvent impurities above the 0.05% identification threshold using high-resolution spectroscopic techniques.'
  },
  {
    step: 'Q-04',
    title: 'Final Batch Release & Dossier Issuance',
    standard: 'Independent Quality Assurance Release',
    description: 'Autonomous QA approval with complete Certificate of Analysis (COA), 1H-NMR, LC-MS, HPLC chromatograms, and ICH Q1A stability testing protocols.'
  }
];

const standards = [
  { code: 'ICH Q7', label: 'cGMP for Active Pharmaceutical Ingredients' },
  { code: 'ICH Q3A / B', label: 'Impurities in New Drug Substances & Products' },
  { code: 'ICH Q1A (R2)', label: 'Stability Testing of New Drug Substances' },
  { code: 'USP / EP / BP / IP', label: 'Pharmacopoeial Monograph Compliance' }
];

export function QualityComplianceSection() {
  return (
    <section className="py-20 bg-[#061024] text-white border-b border-slate-800 relative overflow-hidden">
      {/* Subtle fine technical grid */}
      <div className="absolute inset-0 tech-grid-dark opacity-40 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14 border-b border-white/10 pb-8">
          <div className="max-w-2xl">
            <div className="section-eyebrow eyebrow-light mb-2">Quality Assurance &amp; Compliance</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
              Analytical verification at every synthesis checkpoint.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Quality is governed as a quantitative, reproducible scientific discipline &mdash; not a final rubber stamp. Our independent QA/QC oversight enforces strict traceability from raw material to released lot.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded border border-cyan-400/30 bg-cyan-950/50 flex items-center justify-center text-cyan-300">
              <IconQuality size={22} />
            </div>
            <div className="text-xs font-mono text-slate-400">
              <span className="block text-white font-bold">Independent QA</span>
              <span>Zero-compromise release</span>
            </div>
          </div>
        </div>

        {/* Dark Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {qualityStages.map((stage, idx) => (
            <div
              key={idx}
              className="bg-white/5 border border-white/10 rounded p-6 flex flex-col justify-between hover:border-cyan-400/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-400/20">
                    {stage.step}
                  </span>
                  <IconChromatogram size={18} className="text-slate-400" />
                </div>

                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  {stage.standard}
                </div>

                <h3 className="font-heading font-bold text-base text-white leading-snug mb-3">
                  {stage.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span>Auditable batch record</span>
              </div>
            </div>
          ))}
        </div>

        {/* Standards Matrix & Compliance Strip */}
        <div className="bg-white/[0.03] border border-white/10 rounded p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="w-12 h-12 rounded border border-white/20 bg-white/5 flex items-center justify-center text-cyan-300 shrink-0">
              <IconDossier size={24} />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">
                Regulatory Standards &amp; Filings Alignment
              </h4>
              <p className="text-xs text-slate-400">
                All production campaigns are documented to withstand rigorous sponsor and regulatory authority audits.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            {standards.map((std, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-mono text-slate-200"
              >
                <strong className="text-cyan-300">{std.code}:</strong> {std.label}
              </span>
            ))}
          </div>

          <Link
            to="/why-us"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300 hover:text-white transition-colors shrink-0"
          >
            Review Quality Policy <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
