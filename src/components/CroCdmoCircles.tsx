import { useInView } from '../lib/useInView';
import { useScrollProgress } from '../lib/useScrollProgress';
import { useDeferredBackground } from '../lib/useDeferredBackground';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CRO_LABELS = ['Research', 'Development', 'Analytical Support'];
const CDMO_LABELS = ['Scale-Up', 'Manufacturing', 'Supply'];

/**
 * Section 4 — CRO & CDMO with dual circles
 * Two large circles connected by a line, scroll-driven motion.
 */
export function CroCdmoCircles() {
  const { ref, isInView } = useInView(0.15);
  const { ref: scrollRef, progress } = useScrollProgress();
  const croImage = useDeferredBackground('/examining-sample-with-microscope.jpg');
  const cdmoImage = useDeferredBackground('/still-life-laboratory-samples.jpg');

  // Circles move toward each other on scroll
  const convergence = Math.min(progress * 40, 20);

  return (
    <section ref={scrollRef} className="relative py-28 sm:py-36 bg-white overflow-hidden">
      <div ref={ref} className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-20 sm:mb-28">
          <div
            className={`section-eyebrow eyebrow-dark justify-center mb-6 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
          >
            Integrated Solutions
          </div>
          <h2 className="display-lg text-[#081633]">
            <span
              className={`block text-4xl sm:text-5xl lg:text-[56px] transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Research.
            </span>
            <span
              className={`block text-4xl sm:text-5xl lg:text-[56px] mt-1 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Develop.
            </span>
            <span
              className={`block text-4xl sm:text-5xl lg:text-[56px] mt-1 transition-all duration-700 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Manufacture.
            </span>
          </h2>
        </div>

        {/* Dual Circles */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0 relative">
          {/* CRO Circle */}
          <div
            className={`relative flex flex-col items-center transition-all duration-[1.2s] ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
            style={{ transform: isInView ? `translateX(${convergence}px)` : undefined }}
          >
            <div className="relative">
              {/* Animated outer orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/40 pointer-events-none animate-orbit-slow"
                style={{ width: 340, height: 340 }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0b3a91] shadow-xs" />
              </div>

              <div className="circle-mask w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] shadow-xl shadow-slate-900/10">
                <img
                  src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=800&q=80"
                  alt="CRO laboratory research"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
            </div>
            <div className="mt-8 text-center">
              <h3 className="font-heading font-extrabold text-xl text-[#081633] mb-3">CRO</h3>
              <div className="flex flex-col items-center gap-1.5">
                {CRO_LABELS.map((label) => (
                  <span key={label} className="tech-annotation text-slate-400">{label}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Connector line with animated traveling data signal */}
          <div
            className={`hidden lg:block relative w-24 xl:w-36 h-[2px] bg-slate-200 overflow-hidden transition-all duration-1000 ${isInView ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}
            style={{ transitionDelay: '0.6s' }}
          >
            <div className="absolute inset-0 w-2/3 bg-gradient-to-r from-transparent via-[#0ea5e9] to-transparent animate-signal" />
          </div>

          {/* CDMO Circle */}
          <div
            className={`relative flex flex-col items-center transition-all duration-[1.2s] delay-200 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
            style={{ transform: isInView ? `translateX(-${convergence}px)` : undefined }}
          >
            <div className="relative">
              {/* Animated outer orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/40 pointer-events-none animate-orbit-reverse"
                style={{ width: 340, height: 340 }}
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-[#0ea5e9] shadow-xs" />
              </div>

              <div className="circle-mask w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] shadow-xl shadow-slate-900/10">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                  alt="CDMO manufacturing operations"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
            </div>
            <div className="mt-8 text-center">
              <h3 className="font-heading font-extrabold text-xl text-[#081633] mb-3">CDMO</h3>
              <div className="flex flex-col items-center gap-1.5">
                {CDMO_LABELS.map((label) => (
                  <span key={label} className="tech-annotation text-slate-400">{label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-16 transition-all duration-700 delay-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <Link
            to="/cro-cdmo-solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b3a91] hover:text-[#0ea5e9] transition-colors group"
          >
            Explore CRO & CDMO Services
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
