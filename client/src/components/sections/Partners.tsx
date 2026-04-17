import React from 'react';

// Données des partenaires (On utilise des textes stylisés ici, 
// mais tu pourras remplacer par de vraies balises <img> avec leurs logos)
const partners = [
  {
    id: 1,
    name: "Elite Upwork",
    type: "Cabinet Éducatif",
    logoText: "ELITE UPWORK"
  },
  {
    id: 2,
    name: "Welldone Entreprise",
    type: "Partenaire Stratégique",
    logoText: "WELLDONE."
  },
  {
    id: 3,
    name: "UNDP RDC",
    type: "Appui Institutionnel",
    logoText: "UNDP RDC"
  },
  {
    id: 4,
    name: "Messay",
    type: "Mobilité Étudiante",
    logoText: "MESSAY" // Parfait pour le transport urbain des élèves
  },
  {
    id: 5,
    name: "Microsoft Education",
    type: "Partenaire Technologique",
    logoText: "Microsoft"
  }
];

export const Partners: React.FC = () => {
  return (
    <section className="w-full bg-white py-20 px-8 md:px-16 border-t border-gray-100">
      <div className="max-w-[1600px] mx-auto">
        
        {/* En-tête minimaliste */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-[#0A192F] font-black text-2xl md:text-3xl uppercase tracking-tighter">
              Nos Partenaires Stratégiques
            </h2>
            <div className="w-16 h-1 bg-[#D4AF37] mt-4"></div>
          </div>
          <p className="text-gray-500 font-medium text-sm md:text-base max-w-md md:text-right">
            Un réseau d'excellence pour garantir les meilleures opportunités et infrastructures à nos élèves.
          </p>
        </div>

        {/* Grille des Logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {partners.map((partner) => (
            <div 
              key={partner.id} 
              className="group flex flex-col items-center justify-center p-8 rounded-2xl cursor-pointer hover:bg-gray-50 transition-colors duration-300"
            >
              {/* Le "Logo" (monochrome par défaut, devient Bleu Nuit au survol) */}
              <div className="text-gray-300 font-black text-xl md:text-2xl uppercase tracking-widest transition-all duration-500 group-hover:text-[#0A192F] group-hover:scale-105">
                {partner.logoText}
              </div>
              
              {/* Le type de partenariat (invisible par défaut, apparaît au survol) */}
              <div className="mt-3 text-[#D4AF37] font-bold text-[10px] uppercase tracking-[0.2em] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                {partner.type}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};