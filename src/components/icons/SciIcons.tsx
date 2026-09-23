/**
 * Litha Life Sciences — Bespoke Scientific Line-Icon System
 * 
 * Specifically engineered for a pharmaceutical / chemical manufacturing & CDMO enterprise.
 * Characteristics:
 * - Consistent 24x24 viewBox with 1.5px stroke width
 * - Technical, minimal, pharmaceutical-inspired geometry
 * - No childish illustrations, no generic shield-checkmarks, no cartoon leaves
 * - Brand blue & cyan palette support
 */
import { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  className?: string;
};

const defaultProps = (size: number | string = 24) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

/**
 * IMPURITIES
 * Molecular structure coupled with analytical HPLC chromatography retention trace
 */
export function IconImpurities({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Aromatic ring node */}
      <polygon points="6,4 10,2 14,4 14,8 10,10 6,8" />
      <line x1="8" y1="5" x2="10" y2="4" strokeWidth={1.2} />
      <line x1="12" y1="5.5" x2="12" y2="7.5" strokeWidth={1.2} />
      {/* Bond connecting to analytical detection coordinate */}
      <line x1="14" y1="6" x2="18" y2="6" />
      <circle cx="18" cy="6" r="1" fill="currentColor" />
      {/* Analytical HPLC baseline + retention peak */}
      <line x1="2" y1="21" x2="22" y2="21" />
      <path d="M4 21h3l2-7 1.5 5 1-2 1.5 4h9" />
      {/* Retention time marker tick */}
      <line x1="9" y1="14" x2="9" y2="12" strokeDasharray="1 1" />
      <circle cx="9" cy="12" r="0.75" fill="currentColor" />
    </svg>
  );
}

/**
 * CRO (Contract Research Organization)
 * Molecular research, capillary analysis, and laboratory route development
 */
export function IconCRO({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Analytical probe / capillary column */}
      <path d="M12 2v6" />
      <path d="M9 4h6" />
      {/* Optical detection chamber */}
      <rect x="8" y="8" width="8" height="6" rx="1" />
      <circle cx="12" cy="11" r="1.5" />
      {/* Reaction vessel flow */}
      <path d="M10 14v4a2 2 0 0 0 2 2 2 2 0 0 0 2-2v-4" />
      {/* Molecular synthesis coordination nodes */}
      <circle cx="4" cy="15" r="1.5" />
      <circle cx="20" cy="15" r="1.5" />
      <path d="M5.5 15L8 14M18.5 15L16 14" strokeDasharray="1 1" />
      <line x1="10" y1="22" x2="14" y2="22" />
    </svg>
  );
}

/**
 * CDMO (Contract Development & Manufacturing Organization)
 * Industrial reactor with mechanical agitator shaft, baffles, and process manifold
 */
export function IconCDMO({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Drive motor & agitator shaft */}
      <rect x="10" y="2" width="4" height="3" rx="0.5" />
      <line x1="12" y1="5" x2="12" y2="17" />
      {/* Agitator impeller blades */}
      <path d="M9 16h6M8 17.5l2-1.5M16 17.5l-2-1.5" />
      {/* Jacketed vessel profile */}
      <path d="M5 8h14v7a7 7 0 0 1-14 0V8z" />
      {/* Process feed pipe manifold */}
      <path d="M2 9h3M19 9h3" />
      <path d="M2 13h3M19 13h3" />
      {/* Bottom discharge valve */}
      <path d="M11 20v2h2v-2" />
    </svg>
  );
}

/**
 * API & ADVANCED INTERMEDIATES
 * Stereochemical molecular compound with wedge/dash bonds and functional groups
 */
export function IconAPI({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Core hexagonal molecular ring */}
      <polygon points="12,4 18,7.5 18,14.5 12,18 6,14.5 6,7.5" />
      {/* Conjugated double bonds */}
      <line x1="12" y1="6" x2="16.5" y2="8.6" strokeWidth={1.2} />
      <line x1="16.5" y1="13.5" x2="12" y2="16.1" strokeWidth={1.2} />
      <line x1="7.5" y1="13.5" x2="7.5" y2="8.6" strokeWidth={1.2} />
      {/* Stereochemical wedge bond to heteroatom */}
      <polygon points="12,18 10.5,22 13.5,22" fill="currentColor" />
      {/* Functional branching group */}
      <line x1="18" y1="7.5" x2="22" y2="5" />
      <circle cx="22" cy="5" r="1" />
      {/* Dash bond group */}
      <line x1="6" y1="7.5" x2="2" y2="5" strokeDasharray="1.5 1.5" />
      <circle cx="2" cy="5" r="1" />
    </svg>
  );
}

/**
 * QUALITY & ANALYTICAL VERIFICATION
 * Calibrated scientific reticle / analytical target with purity tolerance limits
 * (Strictly avoids generic shield-with-checkmark)
 */
export function IconQuality({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Outer calibration ring with gap markers */}
      <circle cx="12" cy="12" r="9" strokeDasharray="4 2" />
      {/* Inner concentric specification boundary */}
      <circle cx="12" cy="12" r="5" />
      {/* Analytical reticle crosshairs */}
      <line x1="12" y1="1" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="23" />
      <line x1="1" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="23" y2="12" />
      {/* Center precision coordinate */}
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      {/* Analytical tolerance markers */}
      <line x1="7" y1="9" x2="8" y2="9" />
      <line x1="16" y1="9" x2="17" y2="9" />
    </svg>
  );
}

/**
 * RESEARCH & MOLECULAR ANALYSIS
 * High-resolution crystallographic lattice & spectroscopic resonance coordinates
 */
export function IconResearch({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* 3D molecular lattice coordination */}
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
      <line x1="12" y1="22" x2="12" y2="12" />
      <line x1="12" y1="12" x2="20" y2="7" />
      <line x1="12" y1="12" x2="4" y2="7" />
      {/* Lattice atomic vertices */}
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="2" r="1" />
      <circle cx="20" cy="7" r="1" />
      <circle cx="4" cy="7" r="1" />
      <circle cx="12" cy="22" r="1" />
    </svg>
  );
}

/**
 * PROCESS DEVELOPMENT
 * Multi-step connected synthesis workflow with reaction nodes and stoichiometry
 */
export function IconProcessDev({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Step 1: Starting Material node */}
      <circle cx="4" cy="8" r="2.5" />
      {/* Forward reaction path */}
      <line x1="6.5" y1="8" x2="10.5" y2="8" />
      <polygon points="10.5,6.5 12.5,8 10.5,9.5" fill="currentColor" />
      {/* Catalytic / intermediate transition state */}
      <rect x="13.5" y="5.5" width="5" height="5" rx="1" />
      <line x1="16" y1="4" x2="16" y2="5.5" strokeDasharray="1 1" />
      {/* Downstream scale-up path */}
      <path d="M16 10.5v3.5a2 2 0 0 1-2 2H9.5" />
      <polygon points="9.5,14.5 7.5,16 9.5,17.5" fill="currentColor" />
      {/* Final API crystalline product node */}
      <polygon points="4,14 6.5,17.5 4,21 1.5,17.5" />
      {/* Product yield metric */}
      <path d="M14 19h7M18 16l3 3-3 3" />
    </svg>
  );
}

/**
 * SCALE-UP & REACTION VOLUME
 * Jacketed industrial reaction vessel with volumetric level graduations and heating flow
 */
export function IconScaleUp({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Outer thermal jacket */}
      <path d="M4 7h16v8a8 8 0 0 1-16 0V7z" />
      {/* Inner vessel liner */}
      <path d="M7 7h10v7a5 5 0 0 1-10 0V7z" strokeDasharray="2 1.5" />
      {/* Thermal fluid inlet/outlet */}
      <path d="M2 9h2M2 13h2M20 9h2M20 13h2" />
      {/* Top charging port and vapor condenser neck */}
      <path d="M10 7V3h4v4" />
      {/* Volume graduation marks */}
      <line x1="8" y1="10" x2="10" y2="10" strokeWidth={1} />
      <line x1="8" y1="12" x2="11" y2="12" strokeWidth={1} />
      {/* Scale progression upward arrow */}
      <path d="M12 21v-4m-2 2l2-2 2 2" />
    </svg>
  );
}

/**
 * MANUFACTURING & PRODUCTION FACILITY
 * cGMP cleanroom facility architecture with laminar flow filtration and process conduits
 */
export function IconManufacturing({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Facility cleanroom envelope */}
      <path d="M3 21h18V8l-9-5-9 5v13z" />
      {/* Laminar airflow / HEPA filtration ceiling */}
      <line x1="7" y1="10" x2="17" y2="10" strokeDasharray="1.5 1.5" />
      {/* Process pipeline integration */}
      <path d="M7 21v-7h4v7" />
      <path d="M14 14h3v7" />
      {/* Cleanroom air monitoring indicator */}
      <circle cx="12" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * GLOBAL SUPPLY
 * Orthographic globe with subtle orbital molecular connection tracks and logistical supply nodes
 */
export function IconGlobalSupply({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Globe perimeter */}
      <circle cx="12" cy="12" r="9" />
      {/* Equator & prime meridian lines */}
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3c3.5 3 5.5 6 5.5 9s-2 6-5.5 9c-3.5-3-5.5-6-5.5-9s2-6 5.5-9z" />
      {/* Orbital molecular bond link */}
      <path d="M4 6c4-2 12-2 16 0" strokeDasharray="2 1.5" />
      <circle cx="18" cy="6.5" r="1.5" fill="currentColor" />
      <circle cx="6" cy="17.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * RESPONSIBLE BUSINESS & GREEN CHEMISTRY
 * Closed-loop atom economy, solvent recovery cycle, and sustainable synthesis
 * (Strictly avoids cartoon leaf)
 */
export function IconResponsibleBusiness({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      {/* Circular molecular recycling cycle (upper loop) */}
      <path d="M7 6a8 8 0 0 1 11.5 2.5" />
      <polygon points="18.5,5.5 19,8.8 15.8,8.5" fill="currentColor" />
      {/* Lower return cycle */}
      <path d="M17 18a8 8 0 0 1-11.5-2.5" />
      <polygon points="5.5,18.5 5,15.2 8.2,15.5" fill="currentColor" />
      {/* Center atom conservation node */}
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      {/* Orbital bond efficiency arcs */}
      <line x1="12" y1="6" x2="12" y2="7.5" strokeDasharray="1 1" />
      <line x1="12" y1="16.5" x2="12" y2="18" strokeDasharray="1 1" />
    </svg>
  );
}

/**
 * ANALYTICAL CHROMATOGRAM (HPLC / GC-MS Trace)
 */
export function IconChromatogram({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <line x1="3" y1="20" x2="21" y2="20" />
      <line x1="3" y1="4" x2="3" y2="20" />
      <path d="M3 18h3l1.5-3 1.5 3h2l2-12 2 12h2l1.5-6 1.5 6h1" />
      <line x1="11.5" y1="4" x2="11.5" y2="6" strokeDasharray="1 1" />
    </svg>
  );
}

/**
 * REGULATORY DOSSIER / CERTIFICATE OF ANALYSIS
 */
export function IconDossier({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="8" y1="16" x2="13" y2="16" />
      <circle cx="16" cy="16" r="1.75" />
    </svg>
  );
}

/**
 * COLD-CHAIN & LOGISTICS
 */
export function IconColdChain({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <rect x="2" y="6" width="13" height="11" rx="1" />
      <path d="M15 9h4l3 4v4h-7V9z" />
      <circle cx="6.5" cy="18.5" r="1.5" />
      <circle cx="18.5" cy="18.5" r="1.5" />
      {/* Thermal temperature control indicator */}
      <path d="M8 9.5v4M6.5 11.5h3" strokeWidth={1.2} />
    </svg>
  );
}

/**
 * TECHNICAL TURNAROUND / ON-SCHEDULE
 */
export function IconTurnaround({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 6 12 12 16 14" />
      <path d="M12 3v-2M12 23v-2M3 12h-2M23 12h-2" strokeWidth={1} />
    </svg>
  );
}

/**
 * COST EFFICIENCY & SCALABLE VALUE
 */
export function IconCostEfficiency({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M9 9.5c0-1.4 1.3-2.5 3-2.5s3 1.1 3 2.5c0 3-6 2-6 5 0 1.4 1.3 2.5 3 2.5s3-1.1 3-2.5" />
    </svg>
  );
}

/**
 * TECHNICAL PRESSURE / VACUUM GAUGE
 */
export function IconTechnicalGauge({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <path d="M4 14a8 8 0 1 1 16 0" />
      <line x1="12" y1="14" x2="16" y2="8" />
      <circle cx="12" cy="14" r="2" />
      <line x1="4" y1="14" x2="6" y2="14" />
      <line x1="18" y1="14" x2="20" y2="14" />
      <line x1="12" y1="4" x2="12" y2="6" />
    </svg>
  );
}

/**
 * MICROSCOPE / OPTICAL INSPECTION
 */
export function IconMicroscope({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <path d="M6 21h12" />
      <path d="M10 21v-4" />
      <path d="M14 17a4 4 0 0 1-4-4V7" />
      <rect x="11" y="4" width="4" height="7" rx="1" transform="rotate(-30 13 7.5)" />
      <circle cx="15.5" cy="4" r="1.5" />
      <line x1="7" y1="13" x2="13" y2="13" />
    </svg>
  );
}

/**
 * TECHNICAL PARTNERSHIP / CROSS-COLLABORATION
 */
export function IconPartnership({ size = 24, ...props }: IconProps) {
  return (
    <svg {...defaultProps(size)} {...props}>
      <path d="M3 11l5-5 5 5-3 3" />
      <path d="M21 11l-5-5-5 5 3 3" />
      <path d="M8 16l4 4 4-4" />
      <line x1="10" y1="12" x2="14" y2="12" />
    </svg>
  );
}

/**
 * REPLACEMENT / BACKWARD-COMPATIBLE ALIASES
 * Maps old generic names to the new pharmaceutical icon set so no existing component breaks
 */
export const IconFlask = IconCRO;
export const IconMolecule = IconAPI;
export const IconHelix = IconAPI;
export const IconShield = IconQuality;
export const IconReactor = IconScaleUp;
export const IconGlobe = IconGlobalSupply;
export const IconCertificate = IconDossier;
export const IconLeaf = IconResponsibleBusiness;
export const IconAtom = IconResearch;
export const IconTarget = IconQuality;
export const IconEye = IconMicroscope;
export const IconDroplet = IconImpurities;
export const IconLayers = IconProcessDev;
export const IconGauge = IconTechnicalGauge;
export const IconClock = IconTurnaround;
export const IconCoin = IconCostEfficiency;
export const IconTruck = IconColdChain;
export const IconFileCheck = IconDossier;
export const IconHandshake = IconPartnership;
export const IconBeaker = IconCRO;
export const IconCapsule = IconAPI;
export const IconChartUp = IconProcessDev;
