import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  IconResponsibleBusiness, IconQuality, IconResearch,
  IconScaleUp, IconAPI, IconDossier
} from './icons/SciIcons';
import { useDeferredBackground } from '../lib/useDeferredBackground';

export function About() {
  const backgroundImage = useDeferredBackground('/still-life-laboratory-samples.jpg');

  const corePillars = [
    {
      title: 'Active Pharmaceutical Ingredients (APIs)',
      detail: 'Development, scale-up, and commercial synthesis of niche, high-value active substances.',
      icon: <IconAPI size={20} />
    },
    {
      title: 'Advanced Intermediates & KSMs',
      detail: 'Reliable supply of Key Starting Materials and multi-step complex synthetic intermediates.',
      icon: <IconScaleUp size={20} />
    },
    {
      title: 'Impurity Reference Standards',
      detail: 'Characterized reference standards (HPLC \u2265 98%) with complete spectroscopic COA dossiers.',
      icon: <IconQuality size={20} />
    },
    {
      title: 'Contract Research & Route Chemistry',
      detail: 'Laboratory-scale route scouting, DoE optimization, and custom analytical method development.',
      icon: <IconResearch size={20} />
    },
    {
      title: 'Regulatory & Filing Support',
      detail: 'Preparation of DMF, CEP, and ASMF technical documentation compliant with ICH guidelines.',
      icon: <IconDossier size={20} />
    },
    {
      title: 'Green Chemistry & Solvent Recovery',
      detail: 'Closed-loop solvent recycling, waste reduction, and environmentally responsible operations.',
      icon: <IconResponsibleBusiness size={20} />
    }
  ];

  const commitments = [
    'Strict adherence to international cGMP principles and pharmacopoeial monographs',
    'Uncompromising data integrity, electronic audit trails, and 100% batch traceability',
    'Zero-compromise intellectual property protection and confidentiality protocols',
    'Continuous environmental stewardship with Zero Liquid Discharge (ZLD) effluent management',
    'Safe working practices, continuous operator training, and advanced personal protective protocols',
    'Reliable supply chain buffer stocks to insulate partners against global logistics disruptions'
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
              Corporate Overview &amp; Leadership
            </div>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              About Litha Life Sciences.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              Founded on the conviction that precision chemistry is the cornerstone of modern medicine, we partner with pharmaceutical innovators to translate complex molecules into dependable, commercial realities.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Narrative */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-5 text-slate-700 leading-relaxed text-sm sm:text-base">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#081633] tracking-tight mb-4">
                A technical enterprise dedicated to chemical excellence.
              </h2>
              <p>
                Litha Life Sciences Private Limited is led by senior pharmaceutical scientists, process engineers, and regulatory specialists with decades of combined experience in organic synthesis, process chemistry, and global regulatory affairs.
              </p>
              <p>
                Our core operational focus is the development, scaling, and manufacturing of high-purity Active Pharmaceutical Ingredients (APIs), Advanced Intermediates, Key Starting Materials (KSMs), and Impurity Reference Standards. Serving clients across North America, Europe, Asia-Pacific, and domestic Indian pharmaceutical corridors, we have established a reputation for technical transparency, analytical rigor, and dependable delivery schedules.
              </p>
              <p>
                We recognize that behind every intermediate and API batch we produce is a patient awaiting safe, therapeutic treatment. This fundamental responsibility governs every chemical reaction we run, every analytical method we validate, and every batch record we sign.
              </p>
            </div>

            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded p-6 font-mono text-xs space-y-3">
              <div className="text-slate-500 uppercase tracking-wider font-bold">Company Profile</div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Legal Entity:</span>
                <span className="font-bold text-slate-900">Private Limited (India)</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Headquarters:</span>
                <span className="font-bold text-slate-900">Hyderabad / Telangana</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Core Business:</span>
                <span className="font-bold text-slate-900">APIs &middot; Intermediates &middot; CDMO</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span>Quality Alignment:</span>
                <span className="font-bold text-blue-700">ICH Q7 &middot; ISO 9001</span>
              </div>
              <div className="flex justify-between">
                <span>Analytical Standard:</span>
                <span className="font-bold text-emerald-700">Purity \u2265 98.0% HPLC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Activities Matrix */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="section-eyebrow mb-2">Scope of Operations</div>
            <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
              Integrated chemical capabilities.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Structured operational units designed to address chemical development challenges from bench discovery to commercial supply.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePillars.map((pillar, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded border border-blue-200 bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                    {pillar.icon}
                  </div>
                  <h3 className="font-heading font-bold text-base text-slate-900 mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Responsibility & Governance */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="section-eyebrow mb-2">Responsible Business Conduct</div>
              <h2 className="text-3xl font-heading font-extrabold text-[#081633] tracking-tight">
                Safety, sustainability, and ethical stewardship.
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Operating in the life-sciences sector demands ethical transparency and environmental vigilance. We embed sustainable chemistry into our production designs, reducing chemical waste, protecting our workforce, and ensuring absolute regulatory compliance.
              </p>
              <div className="mt-6">
                <Link
                  to="/why-us"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 hover:text-blue-900"
                >
                  Review Our Comprehensive Safety Policy &rarr;
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded p-6 sm:p-8 space-y-3">
              <h4 className="font-heading font-bold text-sm text-slate-900 mb-2">
                Operational Commitments
              </h4>
              {commitments.map((c, i) => (
                <div key={i} className="flex items-start gap-3 text-xs text-slate-700">
                  <Check className="w-3.5 h-3.5 text-blue-700 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
