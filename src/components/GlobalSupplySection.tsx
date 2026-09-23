import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IconGlobalSupply, IconColdChain, IconTurnaround } from './icons/SciIcons';

const corridors = [
  { region: 'North America', status: 'Active Export', hubs: 'USA & Canada' },
  { region: 'Europe', status: 'Active Export', hubs: 'EU Member States & UK' },
  { region: 'Asia-Pacific', status: 'Active Export', hubs: 'Japan, Korea, Southeast Asia' },
  { region: 'Domestic India Hub', status: 'Manufacturing HQ', hubs: 'Hyderabad & Pan-India Centers' },
  { region: 'Latin America & MENA', status: 'Direct Supply', hubs: 'Selected Pharma Hubs' }
];

export function GlobalSupplySection() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Logistics Information */}
          <div className="lg:col-span-6">
            <div className="section-eyebrow mb-2">Worldwide Distribution Network</div>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#081633] tracking-tight">
              Global supply chain built for chemical integrity.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Pharmaceutical APIs and unstable impurity standards require disciplined logistics. We coordinate validated temperature-controlled freight with complete export documentation and regulatory customs clearance.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 mb-1">
                  <IconColdChain size={16} />
                  Validated Cold Chain
                </div>
                <p className="text-xs text-slate-600">
                  Calibrated temperature data loggers accompany all sensitive consignments (-20&deg;C, 2–8&deg;C, and ambient).
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 mb-1">
                  <IconTurnaround size={16} />
                  Expedited Dispatch
                </div>
                <p className="text-xs text-slate-600">
                  Stock catalog items dispatched within 24–48 hours with full Certificate of Analysis and MSDS.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 hover:text-blue-900"
              >
                Inquire About International Shipping Protocols
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Export Corridors Diagram */}
          <div className="lg:col-span-6 bg-[#081633] text-white border border-slate-800 rounded-lg p-6 sm:p-8 relative overflow-hidden shadow-sm">
            {/* Subtle Globe Watermark Motif */}
            <div className="absolute -right-8 -bottom-8 opacity-10 text-cyan-400 pointer-events-none">
              <IconGlobalSupply size={240} />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <IconGlobalSupply size={20} className="text-cyan-300" />
                  <span className="font-heading font-bold text-sm text-white">
                    Active Export Corridors &amp; Supply Reach
                  </span>
                </div>
                <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-400/20">
                  GLOBAL IATA / UN COMPLIANT
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {corridors.map((c, i) => (
                  <div
                    key={i}
                    className="p-3 rounded bg-white/5 border border-white/5 flex items-center justify-between"
                  >
                    <div>
                      <span className="text-white font-bold block">{c.region}</span>
                      <span className="text-[11px] text-slate-400">{c.hubs}</span>
                    </div>
                    <span className="text-[11px] text-cyan-300 font-semibold">
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Direct customs documentation included</span>
                <span className="text-cyan-300">100% Traceability</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
