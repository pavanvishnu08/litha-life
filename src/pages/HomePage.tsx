import { Hero } from '../components/Hero';
import { MoleculeToManufacturing } from '../components/MoleculeToManufacturing';
import { BusinessAreas } from '../components/BusinessAreas';
import { CroCdmoCircles } from '../components/CroCdmoCircles';
import { ApiProcessCircle } from '../components/ApiProcessCircle';
import { ProductPortfolio } from '../components/ProductPortfolio';
import { InfrastructureFullBleed } from '../components/InfrastructureFullBleed';
import { QualityCircle } from '../components/QualityCircle';
import { MissionVision } from '../components/MissionVision';
import { ContactMinimal } from '../components/ContactMinimal';

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 1. Hero — Full-bleed 95vh editorial + circular composition */}
      <Hero />

      {/* 2. "From Molecule to Manufacturing" — editorial statement */}
      <MoleculeToManufacturing />

      {/* 3. Business Areas — interactive vertical list with hover circles */}
      <BusinessAreas />

      {/* 4. CRO & CDMO — dual-circle connected layout */}
      <CroCdmoCircles />

      {/* 5. API Implementation — circular process diagram */}
      <ApiProcessCircle />

      {/* 6. Product Portfolio — typographic category explorer */}
      <ProductPortfolio />

      {/* 7. Infrastructure — full-width photography + circle */}
      <InfrastructureFullBleed />

      {/* 8. Quality — dark circular quality process */}
      <QualityCircle />

      {/* 9. Mission & Vision — pure typography */}
      <MissionVision />

      {/* 10. Contact — editorial CTA */}
      <ContactMinimal />
    </div>
  );
}
