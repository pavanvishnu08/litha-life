import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../lib/useInView';
import { useDeferredBackground } from '../lib/useDeferredBackground';

const AREAS = [
  {
    num: '01',
    title: 'IMPURITIES',
    desc: 'Advanced impurity profiling, isolation, and reference standard synthesis.',
    image: '/still-life-laboratory-samples.jpg',
    link: '/catalog',
  },
  {
    num: '02',
    title: 'CRO',
    desc: 'Research, route scouting, and analytical method development.',
    image: '/examining-sample-with-microscope.jpg',
    link: '/cro-cdmo-solutions',
  },
  {
    num: '03',
    title: 'CDMO',
    desc: 'Process development, scale-up, and contract manufacturing.',
    image: '/still-life-laboratory-samples.jpg',
    link: '/cro-cdmo-solutions',
  },
  {
    num: '04',
    title: 'API — INTERMEDIATES',
    desc: 'Precision pharmaceutical chemistry from bench to commercial supply.',
    image: '/examining-sample-with-microscope.jpg',
    link: '/api-manufacturing',
  },
];

/**
 * Section 3 — Business Areas
 * Interactive vertical editorial list with hover circular images.
 * NO CARDS. Full-width rows separated by thin lines.
 */
export function BusinessAreas() {
  const { ref, isInView } = useInView(0.1);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Pre-load images
  const img0 = useDeferredBackground(AREAS[0].image);
  const img1 = useDeferredBackground(AREAS[1].image);
  const img2 = useDeferredBackground(AREAS[2].image);
  const img3 = useDeferredBackground(AREAS[3].image);
  const images = [img0, img1, img2, img3];

  return (
    <section ref={ref} className="relative py-24 sm:py-32 bg-[#061024] text-white overflow-hidden">
      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid-dark opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section eyebrow */}
        <div
          className={`section-eyebrow eyebrow-light mb-16 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}
        >
          Core Business
        </div>

        {/* Business area rows */}
        <div className="relative">
          {AREAS.map((area, idx) => (
            <Link
              key={idx}
              to={area.link}
              className="block group"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div
                className={`flex items-center gap-6 sm:gap-10 py-8 sm:py-10 border-t border-white/10 transition-all duration-500 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${idx * 100 + 200}ms` }}
              >
                {/* Number */}
                <span
                  className={`text-sm font-mono font-bold transition-colors duration-300 shrink-0 w-8 ${
                    hoveredIdx === idx ? 'text-[#0ea5e9]' : 'text-slate-500'
                  }`}
                >
                  {area.num}
                </span>

                {/* Title + Description */}
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
                  <h3
                    className={`font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight transition-colors duration-300 ${
                      hoveredIdx === idx ? 'text-white' : hoveredIdx !== null ? 'text-slate-500' : 'text-slate-200'
                    }`}
                  >
                    {area.title}
                  </h3>

                  <p
                    className={`text-sm max-w-md transition-all duration-300 ${
                      hoveredIdx === idx ? 'text-slate-300 opacity-100' : 'text-slate-500 opacity-70'
                    }`}
                  >
                    {area.desc}
                  </p>
                </div>

                {/* Arrow */}
                <div
                  className={`shrink-0 transition-all duration-300 ${
                    hoveredIdx === idx ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                  }`}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-[#0ea5e9]">
                    <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
          {/* Bottom border */}
          <div className="border-t border-white/10" />

          {/* Hover circular image — appears beside hovered row */}
          <div
            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 -mr-4 pointer-events-none transition-all duration-500"
            style={{
              opacity: hoveredIdx !== null ? 1 : 0,
              transform: `translateY(-50%) scale(${hoveredIdx !== null ? 1 : 0.9})`,
            }}
          >
            <div className="circle-mask w-[240px] h-[240px] xl:w-[280px] xl:h-[280px]">
              {images.map((img, i) => (
                img && (
                  <img
                    key={i}
                    src={img}
                    alt={AREAS[i].title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      hoveredIdx === i ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
