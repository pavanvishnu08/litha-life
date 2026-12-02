import { Hero } from '../components/Hero';
import { CapabilitiesSection } from '../components/home/CapabilitiesSection';
import { ProductDiscoverySection } from '../components/home/ProductDiscoverySection';
import { CroCdmoSection } from '../components/home/CroCdmoSection';
import { ApiIntermediatesSection } from '../components/home/ApiIntermediatesSection';
import { QualityBusinessSection } from '../components/home/QualityBusinessSection';
import { InfrastructureSection } from '../components/home/InfrastructureSection';
import { AboutSection } from '../components/home/AboutSection';
import { PartnershipEnquirySection } from '../components/home/PartnershipEnquirySection';

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Approved Hero Section — Preserved Untouched */}
      <Hero />

      {/* SECTION 01 — Pharmaceutical Capabilities */}
      <CapabilitiesSection />

      {/* SECTION 02 — Product Discovery / Product Portfolio */}
      <ProductDiscoverySection />

      {/* SECTION 03 — CRO & CDMO */}
      <CroCdmoSection />

      {/* SECTION 04 — API & Pharmaceutical Intermediates */}
      <ApiIntermediatesSection />

      {/* SECTION 05 — Quality & Responsible Business */}
      <QualityBusinessSection />

      {/* SECTION 06 — Infrastructure & Manufacturing */}
      <InfrastructureSection />

      {/* SECTION 07 — About Litha Life Sciences */}
      <AboutSection />

      {/* SECTION 08 — Global Partnership / Enquiry */}
      <PartnershipEnquirySection />
    </div>
  );
}
