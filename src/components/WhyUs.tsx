import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  IconQuality, IconCostEfficiency, IconTurnaround,
  IconDossier, IconResponsibleBusiness, IconColdChain
} from './icons/SciIcons';
import { useDeferredBackground } from '../lib/useDeferredBackground';

export function WhyUs() {
  const labImage = useDeferredBackground('/examining-sample-with-microscope.jpg');
  const samplesImage = useDeferredBackground('/still-life-laboratory-samples.jpg');

  const pillars = [
    {
      title: 'Uncompromising Quality & Quantitative Release',
      description: 'Quality is not an aspirational claim; it is a measurable, auditable specification. Every Active Pharmaceutical Ingredient and reference standard leaving our facility is released against strict pharmacopoeial monographs (USP, EP, IP, BP) with guaranteed chemical purity (\u2265 98.0%) and complete analytical characterization (1H-NMR, 13C-NMR, LC-MS, HPLC).',
      icon: <IconQuality size={22} />,
      image: labImage,
      specs: [
        'Validated HPLC purity assay (\u2265 98.0% typical)',
        'Full structural confirmation by 1H & 13C NMR',
        'Residual solvent testing by GC-Headspace per USP <467>',
        'Complete Certificate of Analysis (COA) per lot'
      ]
    },
    {
      title: 'Process Economics & Cost-Effective Scale-Up',
      description: 'We engineer synthetic routes for high atom economy, high chemical yield, and efficient solvent recycling. By minimizing step counts, eliminating unnecessary chromatographic separations at commercial scale, and leveraging strategic raw material sourcing, we reduce Cost of Goods Sold (COGS) without sacrificing quality.',
      icon: <IconCostEfficiency size={22} />,
      image: samplesImage,
      specs: [
        'Route optimization reducing high-cost reagents',
        'High-volume solvent recovery and recycling systems',
        'Direct bulk sourcing of Key Starting Materials',
        'Scalable crystallization replacing costly column purifications'
      ]
    },
    {
      title: 'Turnaround Reliability & Supply Chain Buffer',
      description: 'In pharmaceutical development, delays compromise clinical timelines and commercial market launches. Our operations maintain verified inventory buffers for over 500 catalog items, coupled with express temperature-controlled logistics, guaranteeing dispatch within 24 to 48 hours for stocked products.',
      icon: <IconTurnaround size={22} />,
      image: labImage,
      specs: [
        '24–48 hour dispatch for catalog impurity standards',
        'Real-time temperature data loggers (-20\u00B0C, 2–8\u00B0C, ambient)',
        'Dual-sourced raw material supply chains to avoid shortages',
        'Direct tracking and global customs export clearance support'
      ]
    },
    {
      title: 'Deep Technical & Regulatory Expertise',
      description: 'Litha Life Sciences is operated by seasoned chemical process researchers, analytical method developers, and regulatory affairs executives. We understand the technical rigors of CTD Module 3 chemistry documentation, response to regulatory agency queries, and audit defensibility.',
      icon: <IconDossier size={22} />,
      image: samplesImage,
      specs: [
        'Decades of combined synthetic organic chemistry experience',
        'Proven track record in DMF, CEP, and ASMF documentation',
        'Direct scientist-to-scientist communication channels',
        'Confidential, non-infringing route design & IP security'
      ]
    }
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* Corporate Editorial Hero */}
      <section className="pt-28 pb-20 relative bg-[#061024] text-white border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none" style={samplesImage ? { backgroundImage: `url("${samplesImage}")` } : undefined} />
        <div className="absolute inset-0 tech-grid-dark opacity-40 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="section-eyebrow eyebrow-light mb-4">
              The Litha Advantage
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Why Pharmaceutical Innovators Partner With Us.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Verifiable chemical purity, disciplined process economics, dependable turnaround, and audit-ready regulatory dossiers &mdash; engineered to eliminate risk from your development program.
            </p>
          </div>
        </div>
      </section>

      {/* Core Differentiation Pillars */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {pillars.map((item, idx) => (
              <div
                key={idx}
                className={`grid lg:grid-cols-12 gap-10 items-center ${
                  idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content Side */}
                <div className={`lg:col-span-7 space-y-4 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded border border-blue-200 bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-blue-700 font-bold">
                      Advantage 0{idx + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#081633] tracking-tight">
                    {item.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-3 grid sm:grid-cols-2 gap-2.5 font-mono text-xs">
                    {item.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-slate-700 bg-slate-50 border border-slate-200/80 p-2.5 rounded">
                        <Check className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                        <span className="leading-snug">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Imagery Side */}
                <div className={`lg:col-span-5 ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="relative h-80 rounded-lg overflow-hidden border border-slate-200 shadow-sm">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={item.image ? { backgroundImage: `url("${item.image}")` } : undefined}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061024]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white font-mono text-xs">
                      <span className="text-cyan-300 font-bold block">[VERIFIED BENCHMARK]</span>
                      <span className="text-[11px] text-slate-300">Auditable quality systems &amp; batch release records</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formal Safety, Health & Environmental (EHS) Policy */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="section-eyebrow justify-center mb-2">Corporate EHS Governance</div>
            <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
              Safety, Health &amp; Environmental Policy.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Unconditional commitment to workplace safety, zero occupational illness, and chemical waste minimization.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-10 shadow-sm max-w-4xl mx-auto text-slate-700 leading-relaxed text-sm space-y-4">
            <p>
              We at <strong>Litha Life Sciences Private Limited</strong> consider safety, occupational health, and environmental conservation to be an inseparable component of our corporate existence and chemical manufacturing operations. We conduct all synthesis, testing, and handling activities with rigorous care for our workforce, facility neighbors, and the surrounding ecosystem.
            </p>
            <p>
              Our primary goal is to maintain a zero-incident workplace free of occupational injuries, accidental releases, and process deviations. Accident prevention begins at the route design phase &mdash; screening reaction exotherms through reaction calorimetry before scaling up into pilot vessels. We enforce standardized Standard Operating Procedures (SOPs), provide advanced personal protective equipment (PPE), and conduct mandatory ongoing operator safety training.
            </p>
            <p>
              Environmentally, we minimize waste generation by maximizing solvent recovery circuits, utilizing multi-stage exhaust scrubbers for hazardous gases, and integrating with certified Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) systems.
            </p>
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-3">
              <span>Policy Reference: LLS-EHS-POL-2025</span>
              <span className="text-blue-700 font-bold">Executive Board Ratified</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
