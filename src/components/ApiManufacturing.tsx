import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  IconAPI, IconProcessDev, IconScaleUp, IconManufacturing,
  IconQuality, IconDossier, IconChromatogram, IconColdChain
} from './icons/SciIcons';
import { useDeferredBackground } from '../lib/useDeferredBackground';

export function ApiManufacturing() {
  const backgroundImage = useDeferredBackground('/examining-sample-with-microscope.jpg');

  const implementationStages = [
    {
      step: '01',
      title: 'Process Chemistry & Route Selection',
      detail: 'Synthetic pathway locking focused on yield economics, solvent conservation, and regulatory safety margins at laboratory scale.',
      icon: <IconProcessDev size={18} />,
      metric: 'Bench 50g – 1kg'
    },
    {
      step: '02',
      title: 'In-Process Controls & Method Validation',
      detail: 'Establishing reproducible crystallization parameters, IPC sampling points, and ICH-compliant chromatographic assays.',
      icon: <IconChromatogram size={18} />,
      metric: 'Purity \u2265 98.0%'
    },
    {
      step: '03',
      title: 'Safety Calorimetry & Kilo Scale-Up',
      detail: 'Evaluation of thermal hazards (RC1/DSC), mass transfer dynamics, and off-gas management ahead of pilot campaign.',
      icon: <IconScaleUp size={18} />,
      metric: 'Kilo-Lab 5kg – 25kg'
    },
    {
      step: '04',
      title: 'Technology Transfer to Pilot Plant',
      detail: 'Formal technology transfer protocols with comprehensive Batch Manufacturing Records (BMR) and operator qualification.',
      icon: <IconScaleUp size={18} />,
      metric: 'Pilot 50L – 500L'
    },
    {
      step: '05',
      title: 'cGMP Commercial Manufacturing',
      detail: 'Multi-ton campaigns executed under stringent quality assurance with automated batch records and environmental controls.',
      icon: <IconManufacturing size={18} />,
      metric: 'Vessels to 5,000L'
    },
    {
      step: '06',
      title: 'Dossier Filing & Regulatory Documentation',
      detail: 'Issuance of Certificate of Analysis, CTD Module 3 chemistry documentation, and complete DMF/CEP filing support.',
      icon: <IconDossier size={18} />,
      metric: 'ICH Q7 Release'
    }
  ];

  const reactions = [
    { name: 'Acetylation & Acylation', condition: 'Catalyzed & non-catalyzed protocols with high regioselectivity' },
    { name: 'Halogenation Reactions', condition: 'Chlorination, bromination, and iodination under controlled off-gas scrubbing' },
    { name: 'Cryogenic Chemistry (-78\u00B0C)', condition: 'Lithiation, organometallic additions, and stereoselective coupling' },
    { name: 'Catalytic Hydrogenation', condition: 'Raney Ni, Pd/C, Pt/C reductions up to 15 kg/cm\u00B2 pressure' },
    { name: 'Grignard Transformations', condition: 'In-situ organomagnesium reagent formation and controlled quenching' },
    { name: 'Selective Reductions', condition: 'Hydride-mediated (NaBH4, DIBAL, Vitride) and chemical transfer reductions' },
    { name: 'Condensation & Cyclization', condition: 'Heterocyclic ring construction for complex aromatic pharmacophores' },
    { name: 'Optical Resolution', condition: 'Diastereomeric salt formation, chiral crystallization, and racemization loops' }
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* Corporate Editorial Hero */}
      <section className="pt-28 pb-20 relative bg-[#061024] text-white border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none" style={backgroundImage ? { backgroundImage: `url("${backgroundImage}")` } : undefined} />
        <div className="absolute inset-0 tech-grid-dark opacity-40 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="section-eyebrow eyebrow-light mb-4">
              Core Manufacturing Capability
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              API &amp; Intermediate Manufacturing.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Disciplined, stage-gated chemical synthesis from route optimization through validated commercial campaigns &mdash; delivering active substances with dependable purity and regulatory readiness.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                Inquire About API Capacity
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
              >
                Browse API Impurity Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Engineering Stage-Gate Architecture */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="section-eyebrow mb-2">Stage-Gated Execution</div>
            <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
              Implementation roadmap: from route to release.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Each active substance is executed through verified checkpoints, eliminating process drift and ensuring audit-ready documentation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {implementationStages.map((stage, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded p-6 flex flex-col justify-between hover:border-blue-600 hover:bg-white transition-all shadow-sm">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                    <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Step {stage.step}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {stage.metric}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-slate-900 mb-2 leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Quality Assured</span>
                  <span className="text-blue-700 font-bold">&rarr; Next Gate</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chemical Reaction Capabilities Grid */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="section-eyebrow mb-2">Chemical Transformation Spectrum</div>
            <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
              Complex reactions handled at industrial scale.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Our reactor infrastructure is configured to handle hazardous, air-sensitive, cryogenic, and high-pressure transformations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reactions.map((rxn, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded p-5 shadow-sm">
                <div className="font-mono text-xs font-bold text-blue-700 mb-1">
                  [CHEM-{String(idx + 1).padStart(2, '0')}]
                </div>
                <h4 className="font-heading font-bold text-sm text-slate-900 mb-2">
                  {rxn.name}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {rxn.condition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Governance Band */}
      <section className="py-16 bg-[#081633] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold mb-2">
              ICH Q7 Compliance Guarantee
            </div>
            <h3 className="text-2xl font-heading font-extrabold text-white">
              Every API batch delivered with complete analytical verification.
            </h3>
            <p className="mt-2 text-xs text-slate-300">
              Certificates of Analysis (COA), NMR spectra, Mass Spectrometry, Residual Solvents (GC-HS), and ICH Q1A stability testing support.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded bg-blue-600 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors shrink-0 shadow-sm"
          >
            Request API Consultation <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
