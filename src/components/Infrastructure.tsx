import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  IconManufacturing, IconScaleUp, IconResearch, IconProcessDev,
  IconQuality, IconChromatogram, IconDossier, IconResponsibleBusiness
} from './icons/SciIcons';
import { useDeferredBackground } from '../lib/useDeferredBackground';

export function Infrastructure() {
  const labImage = useDeferredBackground('/still-life-laboratory-samples.jpg');
  const microscopeImage = useDeferredBackground('/examining-sample-with-microscope.jpg');

  const reactorSpecs = [
    { type: 'Glass-Lined Reactors (GLR)', range: '100 L to 3,000 L', temp: '-20\u00B0C to +200\u00B0C', metallurgy: 'Corrosion-resistant borosilicate lining for acidic transformations' },
    { type: 'Stainless Steel Reactors (SS-316L)', range: '250 L to 5,000 L', temp: '-78\u00B0C to +220\u00B0C', metallurgy: 'Electropolished SS-316L for organometallic & basic reactions' },
    { type: 'High-Pressure Hydrogenators', range: '50 L to 500 L', temp: 'Up to 15 kg/cm\u00B2', metallurgy: 'Hastelloy & SS-316 with automated pressure relief & safety interlocks' },
    { type: 'Cryogenic Reaction Units', range: '100 L to 1,000 L', temp: '-78\u00B0C continuous', metallurgy: 'Closed-loop liquid nitrogen circulation with jacket insulation' },
    { type: 'Agitated Nutsche Filter Dryers (ANFD)', range: '0.5 m\u00B2 to 2.0 m\u00B2', temp: 'Vacuum drying', metallurgy: 'Fully closed solids isolation, washing, and inertized discharging' },
    { type: 'Cleanroom Finishing Suite', range: 'ISO Class 8 (100,000)', temp: '20\u00B0C \u00B1 2\u00B0C, 45% RH', metallurgy: 'HEPA filtration, airlocks, micronization, and cGMP packaging' }
  ];

  const analyticalInstruments = [
    { instrument: 'High-Performance Liquid Chromatography (HPLC)', model: 'Shimadzu Prominence & Agilent 1260', detector: 'PDA, UV-Vis', application: 'Assay purity, related substances, enantiomeric separation' },
    { instrument: 'Gas Chromatography (GC)', model: 'Agilent 7890B with Headspace', detector: 'Flame Ionization (FID)', application: 'Residual solvent quantification per USP <467> / ICH Q3C' },
    { instrument: 'Fourier Transform Infrared (FT-IR)', model: 'Thermo Scientific Nicolet', detector: 'ATR diamond crystal', application: 'Functional group confirmation & polymorph verification' },
    { instrument: 'UV-Vis Spectrophotometer', model: 'Shimadzu UV-2600', detector: 'Double-beam optical', application: 'Absorbance spectra, quantitative assay, dissolution' },
    { instrument: 'Karl Fischer Titrators', model: 'Metrohm Volumetric & Coulometric', detector: 'Potentiometric endpoint', application: 'Trace moisture and hydration determination' },
    { instrument: 'Stability Test Chambers', model: 'Walk-in & reach-in environmental', detector: 'Calibrated sensors', application: 'ICH Q1A condition monitoring (25\u00B0C/60%RH, 40\u00B0C/75%RH)' }
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* Corporate Editorial Hero */}
      <section className="pt-28 pb-20 relative bg-[#061024] text-white border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none" style={labImage ? { backgroundImage: `url("${labImage}")` } : undefined} />
        <div className="absolute inset-0 tech-grid-dark opacity-40 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="section-eyebrow eyebrow-light mb-4">
              Manufacturing Plant &amp; Analytical Facilities
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Pharmaceutical Infrastructure.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Purpose-built synthesis suites, versatile reactor metallurgy, and advanced analytical instrumentation engineered to support cGMP-compliant scale-up and regulatory commercial supply.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                Schedule Facility Audit
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/why-us"
                className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
              >
                Quality Assurance Protocols
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Production Infrastructure Matrix */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="section-eyebrow mb-2">Synthesis Capacity</div>
            <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
              Reactor suites &amp; process equipment.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Multi-purpose reaction trains configured with independent utility circuits, automated temperature monitoring, and segregated cleanroom recovery.
            </p>
          </div>

          <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 font-mono text-xs font-bold text-slate-700 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 uppercase">Equipment Type</div>
              <div className="md:col-span-2 uppercase">Operating Volume</div>
              <div className="md:col-span-2 uppercase">Temperature / Press.</div>
              <div className="md:col-span-4 uppercase">Design Application</div>
            </div>
            <div className="divide-y divide-slate-100 bg-white text-xs font-mono">
              {reactorSpecs.map((item, idx) => (
                <div key={idx} className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-4 font-bold text-slate-900 font-sans text-sm">
                    {item.type}
                  </div>
                  <div className="md:col-span-2 font-bold text-blue-700">
                    {item.range}
                  </div>
                  <div className="md:col-span-2 text-slate-600">
                    {item.temp}
                  </div>
                  <div className="md:col-span-4 text-slate-500 font-sans text-xs">
                    {item.metallurgy}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Analytical Suite Section with Photo */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center mb-14">
            <div className="lg:col-span-7">
              <div className="section-eyebrow mb-2">Quality Control &amp; Testing</div>
              <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
                Analytical instrumentation &amp; QA laboratories.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Our on-site analytical testing facilities operate under stringent calibration schedules, electronic audit trail compliance, and pharmacopoeial validation procedures (USP, EP, IP, BP).
              </p>
            </div>
            <div className="lg:col-span-5 relative h-56 rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={microscopeImage ? { backgroundImage: `url("${microscopeImage}")` } : undefined}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061024]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 font-mono text-xs text-white">
                <span className="font-bold block text-cyan-300">CALIBRATED QC SUITE</span>
                <span className="text-[11px] text-slate-300">Daily verification against USP reference standards</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {analyticalInstruments.map((inst, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold text-blue-700 mb-1">
                    {inst.model}
                  </div>
                  <h3 className="font-heading font-bold text-base text-slate-900 mb-2 leading-snug">
                    {inst.instrument}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {inst.application}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500 flex justify-between">
                  <span>Detector:</span>
                  <span className="font-semibold text-slate-800">{inst.detector}</span>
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
            Arrange a Physical or Virtual Facility Inspection
          </h3>
          <p className="text-sm text-slate-300 mb-8 leading-relaxed">
            Quality audit teams and procurement officers are welcome to inspect our batch records, calibration certificates, and manufacturing lines.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded bg-blue-600 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            Contact Quality &amp; Audit Team <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
