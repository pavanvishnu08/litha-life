import { useInView } from '../lib/useInView';
import { useScrollProgress } from '../lib/useScrollProgress';

const STEPS = [
  { num: '01', label: 'Research', angle: -90 },
  { num: '02', label: 'Process Development', angle: -30 },
  { num: '03', label: 'Optimization', angle: 30 },
  { num: '04', label: 'Scale-Up', angle: 90 },
  { num: '05', label: 'Manufacturing', angle: 150 },
  { num: '06', label: 'Quality', angle: 210 },
];

/**
 * Section 5 — API Implementation as circular process diagram.
 * Central "API" circle with 6 steps radially positioned.
 * Steps light up on scroll.
 */
export function ApiProcessCircle() {
  const { ref, isInView } = useInView(0.15);
  const { ref: scrollRef, progress } = useScrollProgress();

  // How many steps are active based on scroll progress
  const activeSteps = Math.floor(progress * STEPS.length * 2.5);

  const diagramSize = 480;
  const radius = diagramSize / 2 - 20;

  return (
    <section ref={scrollRef} className="relative py-28 sm:py-36 bg-[#f8fafc] overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 items-center gap-16">
          {/* Left — Heading */}
          <div className="lg:col-span-5">
            <div
              className={`section-eyebrow eyebrow-dark mb-6 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              API Implementation
            </div>
            <h2 className="display-lg text-[#081633] mb-6">
              <span
                className={`block text-4xl sm:text-5xl transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                From Molecule
              </span>
              <span
                className={`block text-4xl sm:text-5xl mt-1 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                to API.
              </span>
            </h2>
            <p
              className={`text-slate-500 text-base max-w-md leading-relaxed transition-all duration-700 delay-300 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              Every active pharmaceutical ingredient is developed through verified checkpoints — from initial route chemistry to final regulatory release.
            </p>
          </div>

          {/* Right — Circular Diagram */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              className={`relative transition-all duration-[1.2s] delay-300 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
              style={{ width: diagramSize, height: diagramSize }}
            >
              {/* Outer orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-200 pointer-events-none"
                style={{ width: diagramSize, height: diagramSize }}
              />

              {/* Animated outer dashed orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-500/30 pointer-events-none animate-orbit-slow"
                style={{ width: diagramSize + 24, height: diagramSize + 24 }}
              />

              {/* Inner orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-200/60 pointer-events-none animate-orbit-reverse"
                style={{ width: diagramSize * 0.55, height: diagramSize * 0.55 }}
              />

              {/* Center circular badge with sonar pulse */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-center">
                <span className="absolute -inset-2 rounded-full border border-[#0ea5e9]/30 animate-sonar pointer-events-none" />
                <span className="font-heading font-extrabold text-2xl text-[#0b3a91]">API</span>
              </div>

              {/* Steps positioned radially */}
              {STEPS.map((step, idx) => {
                const rad = (step.angle * Math.PI) / 180;
                const x = 50 + (Math.cos(rad) * radius / (diagramSize / 2)) * 50;
                const y = 50 + (Math.sin(rad) * radius / (diagramSize / 2)) * 50;
                const isActive = idx < activeSteps;

                return (
                  <div
                    key={idx}
                    className="absolute flex flex-col items-center gap-1.5"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    {/* Step dot */}
                    <div
                      className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? 'border-[#0ea5e9] bg-[#0ea5e9]/15 shadow-sm shadow-[#0ea5e9]/40 animate-glow-pulse'
                          : 'border-slate-300 bg-white hover:border-[#0ea5e9]/60'
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold font-mono transition-colors duration-500 ${
                          isActive ? 'text-[#0ea5e9]' : 'text-slate-400'
                        }`}
                      >
                        {step.num}
                      </span>
                    </div>

                    {/* Step label */}
                    <span
                      className={`tech-annotation whitespace-nowrap transition-colors duration-500 ${
                        isActive ? 'text-[#081633]' : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                    </span>

                    {/* Connecting line to center */}
                    <div
                      className="absolute top-1/2 left-1/2 pointer-events-none"
                      style={{
                        width: radius * 0.5,
                        height: '1px',
                        background: isActive ? 'rgba(14, 165, 233, 0.3)' : 'rgba(148, 163, 184, 0.2)',
                        transformOrigin: '0 0',
                        transform: `rotate(${step.angle + 180}deg)`,
                        transition: 'background 0.5s',
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
