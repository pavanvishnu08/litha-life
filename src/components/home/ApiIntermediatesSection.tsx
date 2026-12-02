import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

const PROCESS_NODES = [
  { num: '01', label: 'Research', angle: -90 },
  { num: '02', label: 'Process Dev', angle: -30 },
  { num: '03', label: 'Optimization', angle: 30 },
  { num: '04', label: 'Scale-Up', angle: 90 },
  { num: '05', label: 'Manufacturing', angle: 150 },
  { num: '06', label: 'Quality', angle: 210 },
];

const CHEMISTRY_ITEMS = [
  {
    id: 'api',
    label: 'APIs',
    image:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    fallback: '/examining-sample-with-microscope.jpg',
    to: '/api-manufacturing',
  },
  {
    id: 'intermediates',
    label: 'Intermediates & KSMs',
    image: '/still-life-laboratory-samples.jpg',
    fallback: '/still-life-laboratory-samples.jpg',
    to: '/api-manufacturing',
  },
  {
    id: 'raw-materials',
    label: 'Raw Materials',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    fallback: '/examining-sample-with-microscope.jpg',
    to: '/catalog',
  },
];

export function ApiIntermediatesSection() {
  const [activeNode, setActiveNode] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="api-intermediates-heading"
      className="py-24 sm:py-32 bg-white border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Minimal Copy + Clean Image Thumbnails */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#0b3a91] mb-4">
              APIs &amp; Pharmaceutical Intermediates
            </p>

            <h2
              id="api-intermediates-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#081633] tracking-tight leading-[1.12] mb-5"
            >
              Building the Chemistry Behind Better Healthcare
            </h2>

            <p className="text-base text-slate-600 leading-relaxed max-w-lg mb-8">
              Developing, scaling, and supplying Active Pharmaceutical Ingredients, Pharmaceutical Intermediates, Key Starting Materials, and raw materials.
            </p>

            {/* Restrained 3-Item Visual Strip */}
            <div className="grid grid-cols-3 gap-4 mb-9">
              {CHEMISTRY_ITEMS.map((item) => (
                <Link key={item.id} to={item.to} className="group block">
                  <div className="aspect-[4/3] overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={failed[item.id] ? item.fallback : item.image}
                      alt={item.label}
                      loading="lazy"
                      onError={() =>
                        setFailed((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                  <div className="mt-2 font-heading text-xs font-semibold text-[#081633] group-hover:text-[#0b3a91] transition-colors">
                    {item.label}
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/api-manufacturing"
                className="px-6 py-3 rounded-[4px] bg-[#081633] hover:bg-[#0b3a91] text-white font-heading text-xs font-semibold tracking-wider uppercase transition-colors active:scale-[0.98]"
              >
                Explore APIs &amp; Intermediates
              </Link>
              <Link
                to="/catalog"
                className="text-xs font-heading font-semibold uppercase tracking-wider text-[#081633] hover:text-[#0b3a91] transition-colors"
              >
                View Catalogue &rarr;
              </Link>
            </div>
          </motion.div>

          {/* Right: Clean Circular Process Diagram */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative aspect-square w-full max-w-[300px] sm:max-w-[400px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="160"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              </svg>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-slate-200 bg-white flex items-center justify-center">
                <span className="font-heading font-bold text-lg text-[#081633]">API</span>
              </div>

              {PROCESS_NODES.map((node, idx) => {
                const rad = (node.angle * Math.PI) / 180;
                const radiusPct = 40; // 160 / 400 * 100
                const x = 50 + Math.cos(rad) * radiusPct;
                const y = 50 + Math.sin(rad) * radiusPct;
                const isActive = idx === activeNode;

                return (
                  <button
                    key={node.num}
                    type="button"
                    onClick={() => setActiveNode(idx)}
                    onMouseEnter={() => setActiveNode(idx)}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute flex flex-col items-center gap-1 cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-[10px] transition-colors ${
                        isActive
                          ? 'bg-[#081633] border-[#081633] text-white'
                          : 'bg-white border-slate-300 text-slate-500 hover:border-[#0b3a91]'
                      }`}
                    >
                      {node.num}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider whitespace-nowrap bg-white px-1 ${
                        isActive ? 'text-[#081633] font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
