import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { Baby, Pencil, Palette, GraduationCap } from 'lucide-react';

const Primaire: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <PageBanner 
        title="Cycle Primaire" 
        subtitle="Construire des bases solides dans un environnement bienveillant"
        image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h2 className="text-[#0A192F] font-black text-4xl uppercase tracking-tighter mb-8">
              L'éveil des <span className="text-[#D4AF37]">Talents</span>
            </h2>
            <p className="text-gray-600 font-medium text-lg leading-relaxed mb-6">
              Le cycle primaire au Collège Privé du Zanzan est une étape cruciale où nous cultivons la curiosité naturelle de l'enfant tout en instaurant une rigueur de travail progressive.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border-l-4 border-[#D4AF37]">
                <Baby className="text-[#0A192F]" size={24} />
                <span className="font-bold text-[#0A192F] uppercase text-sm tracking-widest">Maternelle : Socialisation & Éveil</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border-l-4 border-[#0A192F]">
                <Pencil className="text-[#D4AF37]" size={24} />
                <span className="font-bold text-[#0A192F] uppercase text-sm tracking-widest">Élémentaire : Savoirs Fondamentaux</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=2072&auto=format&fit=crop" className="rounded-2xl shadow-lg h-64 w-full object-cover" alt="Classe" />
            <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1920&auto=format&fit=crop" className="rounded-2xl shadow-lg h-64 w-full object-cover mt-8" alt="Activités" />
          </div>
        </div>

        {/* Le Projet d'École */}
        <div className="bg-[#0A192F] rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Palette size={150} />
          </div>
          <h3 className="text-[#D4AF37] font-black text-2xl uppercase mb-6">Notre Projet d'École</h3>
          <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
            "Apprendre ensemble pour réussir demain". Notre pédagogie repose sur l'autonomie, le respect mutuel et l'usage précoce mais responsable des outils numériques dès le cours préparatoire.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Primaire;