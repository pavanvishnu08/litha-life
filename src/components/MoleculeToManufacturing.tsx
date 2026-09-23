import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../lib/useInView';
import { useDeferredBackground } from '../lib/useDeferredBackground';

/**
 * Section 2 — "From Molecule to Manufacturing."
 * Editorial statement + large circular laboratory image.
 * NO CARDS.
 */
export function MoleculeToManufacturing() {
  const { ref, isInView } = useInView(0.2);
  const imageUrl = useDeferredBackground('/still-life-laboratory-samples.jpg');

  return (
    <section ref={ref} className="relative py-28 sm:py-36 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 items-center gap-16 lg:gap-20">
          {/* Left — Editorial Text */}
          <div className="lg:col-span-6">
            <div
              className={`section-eyebrow eyebrow-dark mb-6 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              What We Do
            </div>

            <h2 className="display-lg text-[#081633] mb-6">
              <span
                className={`block text-4xl sm:text-5xl lg:text-[56px] transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                From Molecule
              </span>
              <span
                className={`block text-4xl sm:text-5xl lg:text-[56px] mt-1 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                to Manufacturing.
              </span>
            </h2>

            <p
              className={`text-slate-500 text-base sm:text-lg max-w-lg leading-relaxed mb-8 transition-all duration-700 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Development, scale-up and pharmaceutical manufacturing for partners who demand precision.
            </p>

            <Link
              to="/about"
              className={`inline-flex items-center gap-2 text-sm font-semibold text-[#0b3a91] hover:text-[#0ea5e9] transition-all duration-700 delay-400 group ${isInView ? 'opacity-100' : 'opacity-0'}`}
            >
              About Litha Life Sciences
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right — Large Circular Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div
              className={`relative transition-all duration-[1.2s] delay-200 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
            >
              {/* Animated outer dashed orbit ring */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-slate-300/50 pointer-events-none animate-orbit-reverse"
                style={{ width: 500, height: 500 }}
              />

              {/* Main orbit ring with rotating molecular particle */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/30 pointer-events-none animate-orbit-slow"
                style={{ width: 440, height: 440 }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#0ea5e9] shadow-md shadow-[#0ea5e9]/50 animate-sonar" />
              </div>

              {/* Main circle image */}
              <div
                className="circle-mask w-[320px] h-[320px] sm:w-[380px] sm:h-[380px]"
              >
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="Pharmaceutical laboratory samples and chemical analysis"
                    className="w-full h-full object-cover animate-slow-scale"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
