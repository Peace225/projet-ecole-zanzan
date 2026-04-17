import React from 'react';

// Importation de toutes les sections
import { HeroSection } from '../components/sections/HeroSection';
import { Stats } from '../components/sections/Stats';
import { DirectorWord } from '../components/sections/DirectorWord';
import { Programs } from '../components/sections/Programs';
import { CampusLife } from '../components/sections/CampusLife';
import { Testimonials } from '../components/sections/Testimonials';
import { Partners } from '../components/sections/Partners';
import { FinalCTA } from '../components/sections/FinalCTA';

const Home: React.FC = () => {
  return (
    <> 
      {/* 1. L'Accroche Visuelle */}
      <HeroSection />

      {/* 2. La preuve par les chiffres */}
      <Stats />

      {/* 3. L'autorité (Le mot du Directeur) */}
      <DirectorWord />

      {/* 4. Ce que propose l'école */}
      <Programs />

      {/* 5. Le cadre de vie */}
      <CampusLife />

      {/* 6. La preuve sociale */}
      <Testimonials />

      {/* 7. La crédibilité réseau */}
      <Partners />

      {/* 8. L'Action Finale */}
      <FinalCTA />
    </> 
  );
};

export default Home;