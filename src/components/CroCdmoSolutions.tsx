import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  IconCRO, IconCDMO, IconAPI, IconQuality, IconProcessDev,
  IconScaleUp, IconDossier, IconTurnaround, IconGlobalSupply, IconChromatogram
} from './icons/SciIcons';
import { useDeferredBackground } from '../lib/useDeferredBackground';

export function CroCdmoSolutions() {
  const backgroundImage = useDeferredBackground('/still-life-laboratory-samples.jpg');

  const croServices = [
    { title: 'Synthetic Route Scouting & DoE', description: 'Evaluating 2–4 chemical routes to establish high-yield, non-infringing, and cost-effective synthetic pathways.', icon: <IconProcessDev size={20} /> },
    { title: 'Reaction Optimization & IPC', description: 'Refining reaction kinetics, catalytic systems, solvent recovery, and in-process chromatographic controls.', icon: <IconChromatogram size={20} /> },
    { title: 'Analytical Method Development & Validation', description: 'Developing validated HPLC, GC, LC-MS, and titration assays compliant with ICH Q2(R1) guidelines.', icon: <IconQuality size={20} /> },
    { title: 'Impurity Characterization & Isolation', description: 'Preparative HPLC isolation and spectroscopic identification (1H-NMR, 13C-NMR, HRMS) of unknown degradants.', icon: <IconAPI size={20} /> },
  ];

  const cdmoServices = [
    { title: 'Technology Transfer & Process Scale-Up', description: 'Structured knowledge transfer protocols with comprehensive Process Safety Dossiers and SOP definitions.', icon: <IconScaleUp size={20} /> },
    { title: 'Kilo-Lab & Pilot-Plant Campaigns', description: 'Validation in 50L–500L pilot reactors under temperature regimes from -78\u00B0C to +220\u00B0C.', icon: <IconCDMO size={20} /> },
    { title: 'cGMP Commercial Manufacturing', description: 'Multi-ton reaction suites (1,000L to 5,000L) operating with validated Batch Manufacturing Records.', icon: <IconCRO size={20} /> },
    { title: 'Regulatory Dossier Preparation (DMF/CEP)', description: 'Compilation of CTD Module 3 chemistry documentation, ICH stability protocols, and audit defense.', icon: <IconDossier size={20} /> },
  ];

  const engagementSteps = [
    { step: '01', title: 'Target Molecule Scoping', description: 'Technical review of molecule structure, target purity (typically \u2265 98%), batch volume, and delivery timeline.' },
    { step: '02', title: 'Synthetic Feasibility & Proposal', description: 'In-depth route feasibility assessment followed by a fixed-scope milestone proposal and IP agreement.' },
    { step: '03', title: 'Laboratory Development & IPC', description: 'Bench-scale chemistry execution, reaction optimization, and analytical method development.' },
    { step: '04', title: 'Pilot Demonstration & Scale-Up', description: 'Safety calorimetry, demonstration kilo-batch production, and technology transfer dossier preparation.' },
    { step: '05', title: 'Commercial Campaign & Supply', description: 'Full-scale manufacturing execution accompanied by release Certificate of Analysis and stability documentation.' },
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
              Contract Research &amp; Manufacturing
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Integrated CRO &amp; CDMO Solutions.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Accelerating chemical development from initial laboratory route synthesis to validated commercial-scale active substance delivery, under one unified quality governance framework.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                Initiate Project Feasibility
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
              >
                View Reactor Capacities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Overview Strip */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
              <p className="font-semibold text-slate-900 text-lg">
                Eliminate the handoff risk between laboratory discovery and industrial manufacturing.
              </p>
              <p>
                At Litha Life Sciences, our contract research and contract manufacturing teams operate collaboratively. Our process development chemists directly guide the technology transfer into our pilot and commercial reactor suites, ensuring that reaction kinetics, solvent recovery protocols, and impurity profiles remain tightly controlled throughout the scale-up continuum.
              </p>
            </div>
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded p-6 font-mono text-xs space-y-3">
              <div className="text-slate-500 uppercase tracking-wider font-bold">Execution Highlights</div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Lab-scale turnaround:</span>
                <span className="font-bold text-slate-900">2 – 4 Weeks</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Pilot-scale vessel range:</span>
                <span className="font-bold text-slate-900">50 L – 500 L</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Commercial reactor size:</span>
                <span className="font-bold text-slate-900">Up to 5,000 L</span>
              </div>
              <div className="flex justify-between">
                <span>Analytical release:</span>
                <span className="font-bold text-emerald-700">100% COA with NMR/MS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CRO vs CDMO Asymmetric Breakdown */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* CRO Panel */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-6">
                <div className="w-10 h-10 rounded border border-blue-200 bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                  <IconCRO size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-slate-900">CRO: Laboratory Synthesis &amp; Optimization</h3>
                  <span className="text-xs font-mono text-blue-700 font-bold uppercase tracking-wider">Discovery to Kilo Scale</span>
                </div>
              </div>

              <div className="space-y-6">
                {croServices.map((service, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded border border-slate-200 bg-slate-50 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                      {service.icon}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">{service.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CDMO Panel */}
            <div className="bg-[#081633] text-white border border-slate-800 rounded-lg p-8 shadow-sm">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                <div className="w-10 h-10 rounded border border-cyan-400/30 bg-cyan-950 text-cyan-300 flex items-center justify-center shrink-0">
                  <IconCDMO size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold text-white">CDMO: Industrial Scale &amp; Commercial Supply</h3>
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">Pilot to Multi-Ton Supply</span>
                </div>
              </div>

              <div className="space-y-6">
                {cdmoServices.map((service, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded border border-white/10 bg-white/5 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                      {service.icon}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-white mb-1">{service.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Model: Industrial Stage Gates */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="section-eyebrow mb-2">Engagement Framework</div>
            <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
              Structured partnership workflow.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Clear milestones, defined deliverables, and transparent stage-gate criteria ensure you maintain full oversight of your development campaign.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {engagementSteps.map((step, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded p-5 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 mb-3 inline-block">
                    Stage {step.step}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-slate-900 mb-2 leading-snug">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Check className="w-3 h-3 text-emerald-600" /> Milestone Checkpoint
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Call to Action */}
      <section className="py-16 bg-[#081633] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white mb-4">
            Discuss a Target Molecule with our Chemical Team
          </h3>
          <p className="text-sm text-slate-300 mb-8 leading-relaxed">
            Send your synthetic chemistry structure, target volume, and delivery requirement for a prompt, non-binding feasibility evaluation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded bg-blue-600 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            Submit Synthesis Request <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
