import React from 'react';
import { Quote } from 'lucide-react';

export const DirectorWord: React.FC = () => {
  return (
    <section className="w-full bg-white py-24 px-8 md:px-16 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* BLOC GAUCHE : L'Image Statutaire */}
          <div className="w-full lg:w-5/12 relative group">
            {/* Élément décoratif doré en arrière-plan */}
            <div className="absolute -top-6 -left-6 w-full h-full bg-[#D4AF37]/10 rounded-3xl z-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
            
            {/* L'image du directeur */}
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
              alt="Le Directeur Général"
              className="relative z-10 w-full h-[550px] lg:h-[700px] object-cover rounded-3xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
            />
            
            {/* Badge flottant pour asseoir l'autorité */}
            <div className="absolute bottom-10 -right-8 z-20 bg-[#0A192F] text-white p-6 md:p-8 rounded-2xl shadow-2xl border-l-4 border-[#D4AF37] hidden md:block">
              <div className="font-black text-3xl tracking-tighter mb-1">30+</div>
              <div className="text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] font-bold">
                Années d'Expérience<br/>au service de l'éducation
              </div>
            </div>
          </div>

          {/* BLOC DROITE : Le Message */}
          <div className="w-full lg:w-7/12 flex flex-col justify-center">
            {/* Icône de citation géante */}
            <Quote size={80} className="text-[#D4AF37]/20 mb-8 transform -scale-x-100" />
            
            {/* Titre / Citation d'accroche */}
            <h2 className="text-[#0A192F] font-black text-4xl md:text-5xl lg:text-[4rem] uppercase tracking-tighter leading-[1.05] mb-10">
              "L'excellence n'est pas un acte, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-yellow-600">c'est une habitude."</span>
            </h2>
            
            {/* Le Corps du texte */}
            <div className="space-y-6 text-gray-600 font-medium text-lg md:text-xl leading-relaxed mb-12 max-w-3xl">
              <p>
                Au Collège Privé du Zanzan, nous ne formons pas seulement des élèves, nous forgeons les leaders de demain. Notre institution repose sur deux piliers inébranlables : <strong className="text-[#0A192F]">la rigueur académique</strong> et <strong className="text-[#0A192F]">l'épanouissement personnel</strong>.
              </p>
              <p>
                Dans un monde en perpétuelle mutation, notre mission est de transmettre à nos jeunes non seulement un savoir d'élite, mais aussi les valeurs de discipline, d'innovation et d'intégrité qui feront d'eux des citoyens éclairés et responsables de la Côte d'Ivoire.
              </p>
            </div>
            
            {/* Signature et Identité */}
            <div className="flex items-center gap-6">
              <div className="w-20 h-[3px] bg-[#D4AF37]"></div>
              <div>
                <h3 className="text-[#0A192F] font-black text-2xl uppercase tracking-widest mb-1">
                  Dr. Jean-Marc Konan
                </h3>
                <p className="text-[#D4AF37] text-[11px] uppercase tracking-[0.2em] font-bold">
                  Fondateur & Directeur Général
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};