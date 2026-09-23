import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useInView } from '../lib/useInView';
import { useDeferredBackground } from '../lib/useDeferredBackground';

const CATEGORIES = [
  {
    title: 'PHARMACEUTICAL INTERMEDIATES',
    desc: 'Multi-step synthetic intermediates for regulated drug substance production.',
    image: '/still-life-laboratory-samples.jpg',
  },
  {
    title: 'ADVANCED INTERMEDIATES',
    desc: 'Complex stereoselective and heterocyclic building blocks.',
    image: '/examining-sample-with-microscope.jpg',
  },
  {
    title: 'APIs & KSMs',
    desc: 'Active pharmaceutical ingredients and key starting materials.',
    image: '/still-life-laboratory-samples.jpg',
  },
  {
    title: 'CUSTOM MANUFACTURING',
    desc: 'Bespoke contract synthesis for specific molecular targets.',
    image: '/examining-sample-with-microscope.jpg',
  },
];

/**
 * Section 6 — Product Portfolio
 * Editorial typographic explorer with large rows, circular hover images.
 * NOT a card grid.
 */
export function ProductPortfolio() {
  const { ref, isInView } = useInView(0.15);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const img0 = useDeferredBackground(CATEGORIES[0].image);
  const img1 = useDeferredBackground(CATEGORIES[1].image);
  const img2 = useDeferredBackground(CATEGORIES[2].image);
  const img3 = useDeferredBackground(CATEGORIES[3].image);
  const images = [img0, img1, img2, img3];

  return (
    <section ref={ref} className="relative py-28 sm:py-36 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-16 sm:mb-24">
          <div
            className={`section-eyebrow eyebrow-dark mb-6 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
          >
            Product Portfolio
          </div>
          <h2
            className={`display-lg text-[#081633] text-4xl sm:text-5xl lg:text-[56px] transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            Our Chemistry.
          </h2>
        </div>

        {/* Category rows */}
        <div className="relative">
          {CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className={`group flex items-center gap-6 sm:gap-10 py-7 sm:py-8 border-t border-slate-200 cursor-pointer transition-all duration-500 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${idx * 100 + 200}ms` }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Small circle image preview */}
              <div
                className={`circle-mask w-12 h-12 sm:w-16 sm:h-16 shrink-0 transition-transform duration-500 ${
                  hoveredIdx === idx ? 'scale-110' : 'scale-100'
                }`}
              >
                {images[idx] && (
                  <img src={images[idx]} alt={cat.title} className="w-full h-full object-cover" />
                )}
              </div>

              {/* Title + Description */}
              <div className="flex-1">
                <h3
                  className={`font-heading font-extrabold text-lg sm:text-xl lg:text-2xl tracking-tight transition-colors duration-300 ${
                    hoveredIdx === idx ? 'text-[#0b3a91]' : 'text-[#081633]'
                  }`}
                >
                  {cat.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1 max-w-lg">{cat.desc}</p>
              </div>

              {/* Arrow */}
              <div
                className={`shrink-0 transition-all duration-300 ${
                  hoveredIdx === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                }`}
              >
                <ArrowRight className="w-5 h-5 text-[#0b3a91]" />
              </div>
            </div>
          ))}
          <div className="border-t border-slate-200" />
        </div>

        {/* CTA */}
        <div className={`mt-12 transition-all duration-700 delay-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b3a91] hover:text-[#0ea5e9] transition-colors group"
          >
            Explore Full Catalog
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
