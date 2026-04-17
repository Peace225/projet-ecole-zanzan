import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Microscope, Globe2 } from 'lucide-react';

const programs = [
  {
    id: 1,
    title: "Le Collège",
    subtitle: "De la 6ème à la 3ème",
    description: "Un encadrement rigoureux pour consolider les savoirs fondamentaux et préparer sereinement le Brevet.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop",
    icon: <BookOpen size={24} className="text-[#D4AF37]" />,
    link: "/pedagogie/college"
  },
  {
    id: 2,
    title: "Pôle Scientifique",
    subtitle: "Laboratoires & Technologie",
    description: "Des équipements de pointe pour développer l'esprit analytique et la démarche scientifique de nos élèves.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop",
    icon: <Microscope size={24} className="text-[#D4AF37]" />,
    link: "/pedagogie/sciences"
  },
  {
    id: 3,
    title: "Pôle Linguistique",
    subtitle: "Ouverture sur le Monde",
    description: "Apprentissage intensif des langues vivantes dans un environnement immersif pour former des citoyens du monde.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
    icon: <Globe2 size={24} className="text-[#D4AF37]" />,
    link: "/pedagogie/langues"
  }
];

export const Programs: React.FC = () => {
  return (
    <section className="w-full bg-[#FAFAFA] py-24 px-8 md:px-16">
      <div className="max-w-[1600px] mx-auto">
        
        {/* En-tête de la section */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-sm mb-3">
            Excellence Académique
          </span>
          <h2 className="text-[#0A192F] font-black text-4xl md:text-5xl uppercase tracking-tighter">
            Nos Pôles d'Enseignement
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mt-6"></div>
        </div>

        {/* Grille des programmes (Cartes XXL) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {programs.map((program) => (
            <div key={program.id} className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
              
              {/* Image de fond avec Zoom au survol */}
              <img 
                src={program.image} 
                alt={program.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay sombre dynamique */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Contenu de la carte */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-white/20 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {program.icon}
                </div>
                
                <h3 className="text-white font-black text-3xl uppercase tracking-tight mb-1 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {program.title}
                </h3>
                <h4 className="text-[#D4AF37] font-bold text-[12px] tracking-widest uppercase mb-4 transform group-hover:-translate-y-2 transition-transform duration-300">
                  {program.subtitle}
                </h4>
                
                {/* Texte qui apparaît/glisse au survol */}
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 ease-in-out">
                  <p className="text-gray-300 text-sm font-medium leading-relaxed mb-6">
                    {program.description}
                  </p>
                  <Link to={program.link} className="inline-flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors">
                    Découvrir le programme <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};