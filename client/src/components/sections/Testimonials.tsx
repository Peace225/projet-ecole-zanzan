import React from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Mme. Koné Aminata",
    role: "Mère d'élève en classe de 3ème",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=1974&auto=format&fit=crop",
    text: "Depuis que mon fils a rejoint le Collège Privé du Zanzan, j'ai vu une transformation radicale. La rigueur des enseignants et le suivi personnalisé lui ont redonné confiance. Il vise désormais l'excellence à chaque trimestre."
  },
  {
    id: 2,
    name: "Cédric N'Goran",
    role: "Ancien élève (Promotion 2020)",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=1935&auto=format&fit=crop",
    text: "Les années passées au CPZ m'ont forgé. Les infrastructures numériques et l'exigence de la direction m'ont donné toutes les clés pour intégrer sereinement une grande école d'ingénieurs à l'étranger. Je leur dois beaucoup."
  },
  {
    id: 3,
    name: "Dr. Touré Ibrahim",
    role: "Parent de deux élèves (6ème et 4ème)",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    text: "En tant que professionnel, je cherchais un établissement où la discipline n'est pas un vain mot. Le niveau de sécurité, l'éthique et la qualité de la pédagogie ici sont incomparables dans toute la région."
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="w-full bg-[#FAFAFA] py-24 px-8 md:px-16 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        
        {/* EN-TÊTE DE LA SECTION */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-sm mb-3">
            Preuve d'Excellence
          </span>
          <h2 className="text-[#0A192F] font-black text-4xl md:text-5xl uppercase tracking-tighter">
            Paroles de Parents & Anciens
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mt-6"></div>
        </div>

        {/* GRILLE DES TÉMOIGNAGES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="relative bg-white p-10 md:p-12 rounded-3xl shadow-xl shadow-gray-200/50 border-t-4 border-[#D4AF37] group hover:-translate-y-2 transition-transform duration-500"
            >
              
              {/* Icône Quote géante en filigrane (décoration) */}
              <Quote 
                size={120} 
                className="absolute top-6 right-6 text-gray-50 opacity-50 transform -scale-x-100 group-hover:text-[#D4AF37]/5 transition-colors duration-500 pointer-events-none" 
              />

              {/* Les 5 Étoiles d'Excellence */}
              <div className="flex items-center gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Le Texte du témoignage */}
              <p className="relative z-10 text-gray-600 font-medium text-lg leading-relaxed mb-10 italic">
                "{testimonial.text}"
              </p>

              {/* L'Identité (Avatar + Nom) */}
              <div className="flex items-center gap-5 mt-auto relative z-10">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md group-hover:border-[#D4AF37] transition-colors duration-300"
                />
                <div className="flex flex-col">
                  <span className="text-[#0A192F] font-black text-[15px] uppercase tracking-wider">
                    {testimonial.name}
                  </span>
                  <span className="text-[#D4AF37] font-bold text-[11px] uppercase tracking-[0.1em]">
                    {testimonial.role}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};