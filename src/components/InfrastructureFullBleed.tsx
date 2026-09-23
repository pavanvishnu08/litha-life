import { useInView } from '../lib/useInView';
import { useScrollProgress } from '../lib/useScrollProgress';
import { useDeferredBackground } from '../lib/useDeferredBackground';

const FACILITY_LABELS = [
  { label: 'RESEARCH', angle: -60 },
  { label: 'MANUFACTURING', angle: 10 },
  { label: 'QUALITY', angle: 120 },
  { label: 'SCALE-UP', angle: 200 },
];

/**
 * Section 7 — Infrastructure
 * Full-width photographic section with large circular facility crop + technical labels.
 * NO CARDS. Full-bleed imagery.
 */
export function InfrastructureFullBleed() {
  const { ref, isInView } = useInView(0.1);
  const { ref: scrollRef, progress } = useScrollProgress();
  const bgImage = useDeferredBackground('/examining-sample-with-microscope.jpg');
  const circleImage = useDeferredBackground('/still-life-laboratory-samples.jpg');

  const parallaxY = progress * 60 - 30;
  const circleSize = 320;
  const orbitSize = circleSize + 80;

  return (
    <section ref={scrollRef} className="relative overflow-hidden">
      {/* Full-bleed background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: bgImage ? `url("${bgImage}")` : undefined,
          transform: `translateY(${parallaxY}px) scale(1.1)`,
          transition: 'transform 0.1s linear',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061024]/90 via-[#061024]/70 to-[#061024]/40" />

      <div ref={ref} className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-28 sm:py-36">
        <div className="grid lg:grid-cols-12 items-center gap-16">
          {/* Left — Text */}
          <div className="lg:col-span-5">
            <div
              className={`section-eyebrow eyebrow-light mb-6 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              Infrastructure
            </div>
            <h2 className="display-lg text-white mb-6">
              <span
                className={`block text-4xl sm:text-5xl lg:text-[56px] transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                Built for
              </span>
              <span
                className={`block text-4xl sm:text-5xl lg:text-[56px] mt-1 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                Precision.
              </span>
            </h2>
            <p
              className={`text-slate-300 text-base max-w-md leading-relaxed transition-all duration-700 delay-300 ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              Purpose-built synthesis suites, versatile reactor metallurgy, and advanced analytical instrumentation.
            </p>
          </div>

          {/* Right — Circular facility image with labels */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div
              className={`relative transition-all duration-[1.2s] delay-300 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
            >
              {/* Orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 pointer-events-none"
                style={{ width: orbitSize, height: orbitSize }}
              />

              {/* Labels around the circle */}
              {FACILITY_LABELS.map((item, idx) => {
                const rad = (item.angle * Math.PI) / 180;
                const labelR = orbitSize / 2 + 24;
                const lx = circleSize / 2 + Math.cos(rad) * labelR + (orbitSize - circleSize) / 2;
                const ly = circleSize / 2 + Math.sin(rad) * labelR + (orbitSize - circleSize) / 2;
                return (
                  <span
                    key={idx}
                    className="absolute tech-annotation text-cyan-400/70 whitespace-nowrap"
                    style={{
                      left: lx,
                      top: ly,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    {item.label}
                  </span>
                );
              })}

              {/* Main circle */}
              <div
                className="circle-mask relative"
                style={{ width: circleSize, height: circleSize, margin: (orbitSize - circleSize) / 2 }}
              >
                {circleImage && (
                  <img
                    src={circleImage}
                    alt="Pharmaceutical manufacturing facility"
                    className="w-full h-full object-cover"
                  />
                )}
                <div
                  className="absolute inset-0"
                  style={{ background: 'radial-gradient(circle, transparent 40%, rgba(6,16,36,0.4) 100%)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
