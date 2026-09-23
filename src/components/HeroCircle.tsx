import { useState } from 'react';

export interface HeroScene {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  metric: string;
  metricLabel: string;
  imageUrl: string;
  alt: string;
  angle: number; // orbital angle on the outer ring (degrees)
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'api',
    category: 'API SYNTHESIS',
    title: 'Precision Chemical Synthesis',
    subtitle: 'Custom organic synthesis & complex molecular active ingredients',
    metric: '>99.8%',
    metricLabel: 'HPLC PURITY',
    imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=85',
    alt: 'High-purity chemical reaction in pharmaceutical laboratory',
    angle: 315,
  },
  {
    id: 'manufacturing',
    category: 'COMMERCIAL CDMO',
    title: 'Industrial Manufacturing Plants',
    subtitle: 'Stainless steel GLR/SSR reactor blocks from kilograms to metric tons',
    metric: '20,000L',
    metricLabel: 'REACTOR CAPACITY',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    alt: 'Industrial pharmaceutical manufacturing facility reactors and pipelines',
    angle: 45,
  },
  {
    id: 'rd',
    category: 'ANALYTICAL R&D',
    title: 'Advanced Molecular Profiling',
    subtitle: 'High-throughput chromatography, spectrometry & stability chambers',
    metric: '0.01 ppm',
    metricLabel: 'DETECTION LIMIT',
    imageUrl: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=85',
    alt: 'Laboratory scientist performing precision pharmaceutical analysis',
    angle: 135,
  },
  {
    id: 'cleanroom',
    category: 'STERILE QUALITY',
    title: 'Controlled cGMP Cleanrooms',
    subtitle: 'HEPA-filtered positive pressure environments with audit-ready batch records',
    metric: 'CLASS 7',
    metricLabel: 'ISO CLEANROOM',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=85',
    alt: 'Cleanroom technician conducting sterile pharmaceutical quality testing',
    angle: 225,
  },
];

interface HeroCircleProps {
  scrollY?: number;
  className?: string;
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
}

/**
 * Enhanced Hero Visual:
 * - Multi-image central lens crossfading between 4 high-res Unsplash scenes
 * - 4 orbiting satellite lenses with real photographic previews
 * - Real-time scientific HUD telemetry
 * - Parallax and orbital rotation effects
 */
export function HeroCircle({
  scrollY = 0,
  className = '',
  activeIdx,
  setActiveIdx,
}: HeroCircleProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Responsive dimensions
  const circleSize = 510;              // Master central viewport (px)
  const orbitSize = circleSize + 130;  // Satellite orbit ring diameter (640px)
  const orbit2Size = circleSize + 220; // Ambient outer ring (730px)

  // Smooth scroll parallax & orbit rotation
  const parallaxY = scrollY * 0.1;
  const orbitRotation = scrollY * 0.04;

  const currentScene = HERO_SCENES[activeIdx] || HERO_SCENES[0];

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{
        width: orbit2Size,
        height: orbit2Size,
        transform: `translateY(${parallaxY}px)`,
        transition: 'transform 0.08s linear',
      }}
    >
      {/* Outer ambient decorative orbit */}
      <div
        className="orbit-ring opacity-25"
        style={{
          width: orbit2Size,
          height: orbit2Size,
          transform: `translate(-50%, -50%) rotate(${orbitRotation * 0.25}deg)`,
        }}
      />

      {/* Main satellite orbit ring */}
      <div
        className="orbit-ring border-slate-300/60"
        style={{
          width: orbitSize,
          height: orbitSize,
          transform: `translate(-50%, -50%) rotate(${orbitRotation}deg)`,
        }}
      >
        {/* 4 Orbiting Photographic Satellites */}
        {HERO_SCENES.map((scene, idx) => {
          const angle = scene.angle;
          const rad = (angle * Math.PI) / 180;
          const r = orbitSize / 2;
          const mx = 50 + (Math.cos(rad) * r / orbitSize) * 100;
          const my = 50 + (Math.sin(rad) * r / orbitSize) * 100;

          const isSelected = activeIdx === idx;
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={scene.id}
              className="absolute z-20"
              style={{
                left: `${mx}%`,
                top: `${my}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {/* Satellite Node Button */}
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                aria-label={`View ${scene.category} facility image`}
                className={`relative group flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full transition-all duration-300 shadow-md ${
                  isSelected
                    ? 'ring-4 ring-[#0b3a91] ring-offset-2 scale-110 shadow-xl shadow-blue-900/20'
                    : 'ring-2 ring-slate-300/80 hover:ring-[#0ea5e9] hover:scale-105'
                }`}
                style={{
                  transform: `rotate(${-orbitRotation}deg)`,
                }}
              >
                {/* Selected Sonar Pulsing Aura */}
                {isSelected && (
                  <>
                    <span className="absolute -inset-2.5 rounded-full border border-[#0ea5e9]/60 animate-ping pointer-events-none opacity-40" />
                    <span className="absolute -inset-1.5 rounded-full border border-[#0ea5e9] animate-sonar pointer-events-none" />
                  </>
                )}

                {/* Satellite Circular Image */}
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
                  <img
                    src={scene.imageUrl}
                    alt={scene.alt}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isSelected || isHovered ? 'scale-115' : 'scale-100 opacity-90'
                    }`}
                  />
                  {/* Subtle dark vignette */}
                  <div
                    className={`absolute inset-0 rounded-full transition-colors ${
                      isSelected
                        ? 'bg-blue-950/20'
                        : 'bg-black/30 group-hover:bg-black/10'
                    }`}
                  />
                </div>

                {/* Satellite Number Badge */}
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0b3a91] text-white text-[10px] font-mono font-bold flex items-center justify-center shadow-sm">
                  0{idx + 1}
                </span>

                {/* Micro Label Chip */}
                <span
                  className={`absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider transition-all uppercase ${
                    isSelected
                      ? 'bg-[#0b3a91] text-white shadow-sm scale-105'
                      : 'bg-white/90 text-slate-700 border border-slate-200 shadow-xs'
                  }`}
                >
                  {scene.category.split(' ')[0]}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Precision reticle compass ring */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-500/25 pointer-events-none animate-orbit-slow"
        style={{
          width: circleSize + 44,
          height: circleSize + 44,
        }}
      />

      {/* Master Viewport — Large Circular Image with Crossfade */}
      <div
        className="circle-mask absolute shadow-2xl shadow-slate-900/15"
        style={{
          width: circleSize,
          height: circleSize,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Layered Unsplash Scenes */}
        {HERO_SCENES.map((scene, idx) => {
          const isActive = activeIdx === idx;
          return (
            <div
              key={scene.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img
                src={scene.imageUrl}
                alt={scene.alt}
                className="w-full h-full object-cover"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />

              {/* High-end cinematic radial gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at center, transparent 40%, rgba(6, 16, 36, 0.5) 85%, rgba(6, 16, 36, 0.75) 100%)',
                }}
              />
            </div>
          );
        })}

        {/* Animated scientific radar sweep */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none overflow-hidden animate-radar opacity-30"
          style={{ mixBlendMode: 'screen' }}
        >
          <div
            className="w-full h-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 65%, rgba(14, 165, 233, 0.45) 100%)',
            }}
          />
        </div>

        {/* Central HUD Information Overlay */}
        <div className="absolute inset-x-8 bottom-10 z-10 text-white flex flex-col items-center text-center">
          {/* Live telemetry pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/20 text-[11px] font-mono tracking-wider text-cyan-300 mb-2.5 shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{currentScene.category}</span>
            <span className="text-white/40">|</span>
            <span className="text-white font-semibold">{currentScene.metric} {currentScene.metricLabel}</span>
          </div>

          <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-white drop-shadow-sm">
            {currentScene.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-slate-200/90 max-w-sm mt-1 line-clamp-2 leading-relaxed">
            {currentScene.subtitle}
          </p>
        </div>

        {/* Top Camera Channel Indicator */}
        <div className="absolute top-8 inset-x-0 flex justify-center z-10">
          <div className="px-3 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-widest text-slate-300 uppercase">
            FEED 0{activeIdx + 1} / LITHA SCIENTIFIC FACILITY
          </div>
        </div>
      </div>

      {/* Decorative Radiating Technical Measurement Rays with Signal Travel */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: orbit2Size + 40, height: orbit2Size + 40 }}
      >
        {[25, 115, 205, 295].map((angle, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 origin-left overflow-hidden"
            style={{
              width: orbit2Size * 0.42,
              height: '1px',
              background: 'linear-gradient(90deg, rgba(14, 165, 233, 0.2), transparent)',
              transform: `rotate(${angle}deg)`,
              transformOrigin: '0 0',
            }}
          >
            {/* Animated signal light traveling along the ray */}
            <div
              className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#0ea5e9] to-transparent animate-signal"
              style={{ animationDelay: `${i * 0.7}s` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
