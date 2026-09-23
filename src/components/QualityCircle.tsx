import { useInView } from '../lib/useInView';
import { useScrollProgress } from '../lib/useScrollProgress';

const QUALITY_STEPS = [
  { label: 'RAW MATERIAL', angle: -90 },
  { label: 'PROCESS CONTROL', angle: -18 },
  { label: 'ANALYSIS', angle: 54 },
  { label: 'DOCUMENTATION', angle: 126 },
  { label: 'RELEASE', angle: 198 },
];

/**
 * Section 8 — Quality
 * Dark section with circular quality process diagram.
 * Steps activate on scroll.
 */
export function QualityCircle() {
  const { ref, isInView } = useInView(0.15);
  const { ref: scrollRef, progress } = useScrollProgress();

  const activeSteps = Math.floor(progress * QUALITY_STEPS.length * 2.5);
  const diagramSize = 420;
  const radius = diagramSize / 2 - 30;

  return (
    <section ref={scrollRef} className="relative py-28 sm:py-36 bg-[#061024] overflow-hidden">
      <div className="absolute inset-0 dot-grid-dark opacity-40 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 items-center gap-16">
          {/* Left — Text */}
          <div className="lg:col-span-5">
            <div
              className={`section-eyebrow eyebrow-light mb-6 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              Quality Assurance
            </div>
            <h2 className="display-lg text-white mb-6">
              <span
                className={`block text-4xl sm:text-5xl transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                Quality
              </span>
              <span
                className={`block text-4xl sm:text-5xl mt-1 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                Without Compromise.
              </span>
            </h2>
            <p
              className={`text-slate-400 text-base max-w-md leading-relaxed transition-all duration-700 delay-300 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              Every batch is released against strict pharmacopoeial monographs with guaranteed chemical purity and complete analytical characterization.
            </p>
          </div>

          {/* Right — Quality Circle Diagram */}
          <div className="lg:col-span-7 flex justify-center">
            <div
              className={`relative transition-all duration-[1.2s] delay-300 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
              style={{ width: diagramSize, height: diagramSize }}
            >
              {/* Outer orbit */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 pointer-events-none"
                style={{ width: diagramSize, height: diagramSize }}
              />

              {/* Animated outer dashed orbit */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-400/25 pointer-events-none animate-orbit-slow"
                style={{ width: diagramSize + 30, height: diagramSize + 30 }}
              />

              {/* Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="relative w-20 h-20 rounded-full border-2 border-[#0ea5e9]/50 bg-[#061024] flex items-center justify-center shadow-lg shadow-cyan-950/50">
                  <span className="absolute -inset-2 rounded-full border border-cyan-400/30 animate-sonar pointer-events-none" />
                  <span className="font-heading font-extrabold text-sm text-[#0ea5e9] tracking-wider">QUALITY</span>
                </div>
              </div>

              {/* Steps */}
              {QUALITY_STEPS.map((step, idx) => {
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
                    {/* Dot */}
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? 'border-[#0ea5e9] bg-[#0ea5e9]/25 shadow-sm shadow-[#0ea5e9]/60 animate-glow-pulse'
                          : 'border-white/20 bg-transparent'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${isActive ? 'bg-[#0ea5e9]' : 'bg-white/20'}`} />
                    </div>

                    {/* Label */}
                    <span
                      className={`tech-annotation whitespace-nowrap transition-colors duration-500 ${
                        isActive ? 'text-white' : 'text-slate-600'
                      }`}
                    >
                      {step.label}
                    </span>

                    {/* Connecting line to center */}
                    <div
                      className="absolute top-1/2 left-1/2 pointer-events-none"
                      style={{
                        width: radius * 0.45,
                        height: '1px',
                        background: isActive ? 'rgba(14, 165, 233, 0.25)' : 'rgba(255, 255, 255, 0.06)',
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
