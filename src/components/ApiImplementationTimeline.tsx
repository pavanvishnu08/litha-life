import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IconProcessDev, IconScaleUp, IconManufacturing, IconQuality } from './icons/SciIcons';

const stages = [
  {
    step: '01',
    phase: 'Synthetic Route Scouting',
    objective: 'Laboratory Feasibility',
    details: 'Evaluation of raw material availability, synthetic chemistry steps, projected yield, and patent landscape.',
    gate: 'Route Selection Locked',
    icon: <IconProcessDev size={18} />
  },
  {
    step: '02',
    phase: 'Process Optimization',
    objective: 'DoE & In-Process Controls',
    details: 'Establishing Critical Process Parameters (CPPs), solvent recovery, crystallization protocols, and IPC methods.',
    gate: 'Impurity Profile ≤ 0.10%',
    icon: <IconQuality size={18} />
  },
  {
    step: '03',
    phase: 'Kilo-Lab Demonstration',
    objective: 'Hazard & Safety Evaluation',
    details: 'Exotherm assessment, reaction calorimetry (RC1), off-gas monitoring, and reproducible 1-5 kg batch runs.',
    gate: 'Process Safety Dossier',
    icon: <IconScaleUp size={18} />
  },
  {
    step: '04',
    phase: 'Pilot Scale-Up',
    objective: 'Technology Transfer',
    details: 'Transfer into 50L–500L pilot reactors, mass/heat transfer verification, and demonstration batch documentation.',
    gate: 'BMR Validated',
    icon: <IconScaleUp size={18} />
  },
  {
    step: '05',
    phase: 'Commercial cGMP Runs',
    objective: 'Multi-Ton Production',
    details: 'Full-scale manufacturing in multi-thousand-litre reactors under strict cGMP quality assurance oversight.',
    gate: 'Release COA Generated',
    icon: <IconManufacturing size={18} />
  },
  {
    step: '06',
    phase: 'Regulatory Support',
    objective: 'DMF / CEP Filing',
    details: 'Preparation of Open/Closed DMF parts, stability testing protocols under ICH Q1A, and audit coordination.',
    gate: 'Filing-Ready Submission',
    icon: <IconQuality size={18} />
  }
];

export function ApiImplementationTimeline() {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="section-eyebrow mb-2">Stage-Gated Roadmap</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight">
              API Implementation: From molecule to commercial pipeline.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every compound progresses through six disciplined quality gates, minimizing regulatory risk and ensuring seamless tech-transfer to commercial production.
            </p>
          </div>
          <Link
            to="/api-manufacturing"
            className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-blue-700 hover:border-blue-700 hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            Explore API Capabilities
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Technical Process Flow Timeline */}
        <div className="relative">
          {/* Desktop connecting baseline rule */}
          <div className="hidden xl:block absolute top-7 left-10 right-10 h-0.5 bg-slate-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-6 relative z-10">
            {stages.map((stage, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded p-5 flex flex-col justify-between hover:border-blue-600 hover:bg-white transition-all shadow-sm"
              >
                <div>
                  {/* Top Step indicator */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-8 h-8 rounded-full bg-white border border-slate-300 text-blue-700 flex items-center justify-center font-mono font-bold text-xs shadow-sm">
                      {stage.step}
                    </span>
                    <span className="text-slate-400">
                      {stage.icon}
                    </span>
                  </div>

                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 mb-1">
                    {stage.objective}
                  </div>
                  <h3 className="font-heading font-bold text-sm text-slate-900 leading-snug mb-2.5">
                    {stage.phase}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {stage.details}
                  </p>
                </div>

                {/* Quality Gate Checkpoint */}
                <div className="mt-5 pt-3 border-t border-slate-200 text-[11px] font-mono">
                  <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Quality Gate:</span>
                  <span className="font-bold text-slate-800">{stage.gate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
