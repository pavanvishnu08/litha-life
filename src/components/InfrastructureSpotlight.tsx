import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDeferredBackground } from '../lib/useDeferredBackground';
import { IconManufacturing, IconScaleUp, IconResearch } from './icons/SciIcons';

export function InfrastructureSpotlight() {
  const labImage = useDeferredBackground('/still-life-laboratory-samples.jpg');

  const specs = [
    { label: 'Reactor Metallurgy', value: 'Glass-Lined (GLR) & Stainless Steel (SS-316L)' },
    { label: 'Reactor Capacity Range', value: '50 Litres to 5,000 Litres' },
    { label: 'Operating Thermal Spectrum', value: '-78\u00B0C (Cryogenic) to +220\u00B0C (High-Temp Reflux)' },
    { label: 'Operating Pressures', value: 'High Vacuum (0.5 mmHg) to 15 kg/cm\u00B2' },
    { label: 'Cleanroom Classification', value: 'ISO Class 8 (Class 100,000) with HEPA filtration' },
    { label: 'Drying & Milling', value: 'Agitated Nutsche Filters (ANFD), VTD, Micronization' },
    { label: 'Chromatography Systems', value: 'Shimadzu / Agilent Analytical HPLC with PDA & UV' },
    { label: 'Volatile & Residual Solvents', value: 'Gas Chromatography (GC-FID with Headspace)' },
    { label: 'Environmental Controls', value: 'Multistage Scrubbers, VOC condensers, ZLD aligned' }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="section-eyebrow mb-2">Facility &amp; Plant Architecture</div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight">
            Infrastructure built for rigorous cGMP chemistry.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Our manufacturing and R&amp;D facilities combine versatile reactor suites with high-resolution analytical instrumentation, ensuring reproducibility from early development through commercial campaigns.
          </p>
        </div>

        {/* Asymmetric Split: Large Photography + Technical Matrix */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Full-Bleed High-Res Lab Photo with Technical Metadata */}
          <div className="lg:col-span-6 relative min-h-[460px] lg:min-h-full rounded-lg overflow-hidden border border-slate-200 shadow-sm">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={labImage ? { backgroundImage: `url("${labImage}")` } : undefined}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061024]/90 via-transparent to-[#081633]/20" />

            {/* Inset Technical Facility Badge */}
            <div className="absolute top-6 left-6 font-mono text-[10px] text-white/80 tracking-widest uppercase bg-[#081633]/80 px-2.5 py-1 rounded border border-white/20">
              FACILITY: UNIT-1 / SYNTHESIS &amp; QA
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#061024]/90 rounded border border-white/10 text-white backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 font-bold uppercase mb-1">
                <IconManufacturing size={16} />
                cGMP Synthesis Plant
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Segregated cleanroom finishing suites, temperature-controlled warehouse, and integrated analytical testing laboratories under centralized quality assurance.
              </p>
            </div>
          </div>

          {/* Right Column: Technical Specification Table */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <IconScaleUp size={20} className="text-blue-700" />
                  <h3 className="font-heading font-bold text-lg text-slate-900">
                    Plant Technical Specifications
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-500 uppercase">
                  Verified Data
                </span>
              </div>

              {/* Data Table */}
              <div className="divide-y divide-slate-100 text-xs font-mono">
                {specs.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-slate-500 font-medium">
                      {item.label}:
                    </span>
                    <span className="text-slate-900 font-semibold sm:text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <IconResearch size={16} className="text-blue-700 shrink-0" />
                <span>On-site analytical laboratory available for client audits</span>
              </div>
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 whitespace-nowrap"
              >
                Full Equipment Dossier <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
