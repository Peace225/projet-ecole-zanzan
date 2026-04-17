import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { Languages, Globe, Mic, Users } from 'lucide-react';

const Langues: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <PageBanner 
        title="Langues Vivantes" 
        subtitle="Former des citoyens du monde bilingues et polyglottes"
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-[#0A192F] font-black text-4xl uppercase tracking-tighter mb-6">Une Immersion Totale</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg">
            Au CPZ, l'apprentissage des langues ne se limite pas à la grammaire. C'est une porte ouverte sur de nouvelles cultures et des opportunités mondiales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Anglais */}
          <div className="flex gap-6 p-10 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all group">
            <div className="text-[#D4AF37] group-hover:scale-110 transition-transform"><Globe size={40} /></div>
            <div>
              <h3 className="text-[#0A192F] font-black text-xl uppercase mb-3">Anglais Intensif</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                Cours dispensés en anglais pour les matières scientifiques. Préparation aux examens du Cambridge et au TOEFL dès la classe de 4ème.
              </p>
            </div>
          </div>

          {/* Autres Langues */}
          <div className="flex gap-6 p-10 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all group">
            <div className="text-[#0A192F] group-hover:scale-110 transition-transform"><Languages size={40} /></div>
            <div>
              <h3 className="text-[#0A192F] font-black text-xl uppercase mb-3">Espagnol & Allemand</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                Dès la classe de 5ème, nos élèves choisissent une seconde langue vivante avec des ateliers de conversation hebdomadaires.
              </p>
            </div>
          </div>
        </div>

        {/* Labo de langues */}
        <div className="mt-20 relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" alt="Langues Lab" />
          <div className="absolute inset-0 bg-[#0A192F]/60 flex items-center justify-center">
            <div className="text-center px-8">
              <Mic className="text-[#D4AF37] mx-auto mb-6" size={48} />
              <h3 className="text-white font-black text-3xl uppercase tracking-tighter">Laboratoire de Langues Haute Définition</h3>
              <p className="text-gray-200 mt-4 max-w-xl mx-auto">
                Équipé des derniers logiciels de reconnaissance vocale pour perfectionner l'accent et la compréhension orale.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Langues;