import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IconCRO, IconCDMO, IconAPI, IconImpurities } from './icons/SciIcons';

const capabilities = [
  {
    id: 'cro',
    title: 'CRO & Route Scouting',
    subtitle: 'Contract Research & Synthesis Design',
    to: '/cro-cdmo-solutions',
    icon: <IconCRO size={20} />,
    lead: 'Overcoming synthetic bottlenecks through non-infringing route scouting, reaction parameter optimization, and analytical method development at laboratory scale.',
    scale: '10g – 5kg Kilo-Lab',
    timeline: '2 – 6 Weeks Feasibility',
    deliverables: [
      'Route evaluation & synthesis feasibility report',
      'Process optimization & yield enhancement',
      'Custom analytical method validation (HPLC / GC)',
      'Characterization data: 1H-NMR, 13C-NMR, LC-MS, HRMS'
    ],
    infrastructure: 'Modern R&D laboratories with automated parallel synthesizers and chromatographic purification.'
  },
  {
    id: 'cdmo',
    title: 'CDMO & Pilot Scale-Up',
    subtitle: 'Process Development & Technology Transfer',
    to: '/cro-cdmo-solutions',
    icon: <IconCDMO size={20} />,
    lead: 'De-risking commercial manufacturing through structured pilot trials, heat/mass transfer validation, safety calorimetric studies, and technology transfer protocols.',
    scale: '10kg – 200kg Pilot Plant',
    timeline: '4 – 12 Weeks Scale-Up',
    deliverables: [
      'Critical Process Parameter (CPP) definition',
      'Safety hazard screening & reaction calorimetry',
      'Demonstration batch manufacturing records (BMR)',
      'Comprehensive Technology Transfer Dossier'
    ],
    infrastructure: 'Pilot facility equipped with 50L to 500L glass-lined and SS316 reactors with cryogenic capability.'
  },
  {
    id: 'api',
    title: 'Commercial API Manufacturing',
    subtitle: 'Full-Scale Synthesis & Regulatory Supply',
    to: '/api-manufacturing',
    icon: <IconAPI size={20} />,
    lead: 'Multi-metric ton commercial production executed in cGMP-aligned facilities with strict in-process quality control, comprehensive documentation, and dependable supply continuity.',
    scale: 'Commercial Metric Tons',
    timeline: 'Scheduled Supply Campaigns',
    deliverables: [
      'Batch Manufacturing & Packaging Records',
      'Certificate of Analysis (COA) per release lot',
      'Stability data according to ICH Q1A guidelines',
      'Filing documentation support (DMF, CEP, ASMF)'
    ],
    infrastructure: 'Multi-purpose chemical manufacturing facility with 1,000L to 5,000L reaction vessels and cleanroom drying.'
  },
  {
    id: 'impurities',
    title: 'Impurity Standards & Synthesis',
    subtitle: 'Custom Synthesis & Reference Standards',
    to: '/catalog',
    icon: <IconImpurities size={20} />,
    lead: 'Synthesis, isolation, and structural elucidation of process-related impurities, degradation products, metabolites, and isotopic labeled internal standards.',
    scale: 'Milligram to Multi-Gram',
    timeline: 'Immediate Stock / 1-3 Wks Custom',
    deliverables: [
      'Certified Reference Material standard COA',
      'Purity determination via validated HPLC (typically \u2265 98%)',
      'Complete spectroscopic characterization pack',
      'Recommended storage & shelf-life data'
    ],
    infrastructure: 'Dedicated isolation laboratory with preparative HPLC and high-field NMR spectral verification.'
  }
];

export function SolutionsTeaser() {
  const [activeTab, setActiveTab] = useState(0);
  const current = capabilities[activeTab];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="section-eyebrow mb-3">Capabilities Architecture</div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight">
            Integrated pharmaceutical development across every lifecycle stage.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            From initial synthetic route design at the laboratory bench to metric-ton commercial cGMP campaigns, our scientific teams operate under one integrated technical governance framework.
          </p>
        </div>

        {/* Horizontal Service Navigation Tabs */}
        <div className="border-b border-slate-200 flex overflow-x-auto no-scrollbar gap-2 mb-8">
          {capabilities.map((cap, i) => {
            const isActive = activeTab === i;
            return (
              <button
                key={cap.id}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2.5 px-5 py-3.5 text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap transition-all border-b-2 -mb-px outline-none ${
                  isActive
                    ? 'border-blue-700 text-blue-800 bg-white shadow-sm'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                <span className={isActive ? 'text-blue-700' : 'text-slate-400'}>
                  {cap.icon}
                </span>
                {cap.title}
              </button>
            );
          })}
        </div>

        {/* Structured Capability Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-slate-200 shadow-sm p-6 sm:p-10 lg:p-12 rounded-lg"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Scope & Overview */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-blue-700 font-bold">
                    {current.subtitle}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#081633] mt-1">
                    {current.title}
                  </h3>
                </div>

                <p className="text-base text-slate-600 leading-relaxed">
                  {current.lead}
                </p>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                    Key Programme Deliverables
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {current.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 border border-slate-200/70 p-2.5 rounded">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-700 mt-1.5 shrink-0" />
                        <span className="font-medium leading-normal">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to={current.to}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 hover:text-blue-900"
                  >
                    Detailed technical capabilities &amp; case studies
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Technical Operating Specifications */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded p-6 sm:p-7 space-y-5">
                <div className="border-b border-slate-200 pb-3">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Technical Specifications
                  </div>
                  <div className="text-base font-heading font-bold text-slate-900 mt-0.5">
                    Operating Parameters
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <span className="text-slate-500 font-medium block">Batch Production Sizing:</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">{current.scale}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Execution Turnaround:</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">{current.timeline}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Facility Environment:</span>
                    <span className="text-slate-700 font-medium leading-relaxed block mt-0.5">
                      {current.infrastructure}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <Link
                    to="/contact"
                    className="w-full flex items-center justify-center gap-2 rounded bg-blue-700 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-800 transition-colors"
                  >
                    Submit Project Scope
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
