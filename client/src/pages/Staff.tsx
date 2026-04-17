import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { Mail, BookOpen, Award, GraduationCap } from 'lucide-react';

// Données fictives pour les professeurs (à remplacer par tes vraies données)
const staffMembers = [
  {
    id: 1,
    name: "Dr. Amadou Koné",
    role: "Directeur des Études",
    subject: "Sciences de l'Éducation",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
    bio: "Docteur en pédagogie, le Dr. Koné veille à l'excellence académique et à l'innovation dans nos méthodes d'enseignement."
  },
  {
    id: 2,
    name: "Mme. Sylvie Touré",
    role: "Professeur Principal",
    subject: "Mathématiques & Physique",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
    bio: "Ancienne chercheuse, Mme. Touré transmet sa passion pour les sciences exactes avec une pédagogie immersive et rigoureuse."
  },
  {
    id: 3,
    name: "M. Jean-Baptiste Kouadio",
    role: "Chef du Pôle Littéraire",
    subject: "Lettres Modernes & Philosophie",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop",
    bio: "Auteur et conférencier, il forge l'esprit critique de nos élèves à travers l'étude des grands classiques et de la pensée moderne."
  },
  {
    id: 4,
    name: "Mme. Sarah N'Diaye",
    role: "Responsable Linguistique",
    subject: "Anglais Avancé",
    image: "https://images.unsplash.com/photo-1580820267682-426da823d514?q=80&w=2070&auto=format&fit=crop",
    bio: "Bilingue de naissance, elle prépare nos élèves aux certifications internationales (TOEFL, Cambridge) dans un cadre 100% anglophone."
  },
  {
    id: 5,
    name: "M. Cédric Bamba",
    role: "Expert Technologique",
    subject: "Informatique & Code",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=1974&auto=format&fit=crop",
    bio: "Développeur Senior, il initie les élèves à la logique de la programmation et à la gestion de projets numériques complexes."
  },
  {
    id: 6,
    name: "Dr. Aminata Diallo",
    role: "Professeur",
    subject: "SVT & Laboratoire",
    image: "https://images.unsplash.com/photo-1594824432258-2938a165684d?q=80&w=2070&auto=format&fit=crop",
    bio: "Spécialiste en biologie cellulaire, elle encadre les manipulations en laboratoire pour une approche pratique des sciences de la vie."
  }
];

const Staff: React.FC = () => {
  return (
    <div className="w-full bg-[#FAFAFA]">
      
      {/* 1. LE BANNER */}
      <PageBanner 
        title="Corps Enseignant" 
        subtitle="Des experts passionnés dédiés à la réussite de vos enfants"
        image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop"
      />

      {/* 2. INTRODUCTION */}
      <section className="py-20 px-8 md:px-16 text-center max-w-[900px] mx-auto">
        <div className="flex justify-center mb-6">
          <Award size={48} className="text-[#D4AF37]" />
        </div>
        <h2 className="text-[#0A192F] font-black text-3xl md:text-4xl uppercase tracking-tighter mb-6">
          L'Excellence par l'Exemple
        </h2>
        <p className="text-gray-600 text-lg font-medium leading-relaxed">
          Au Collège Privé du Zanzan, nous considérons que la qualité d'une école se mesure à la qualité de ses professeurs. Notre équipe pédagogique est composée d'experts certifiés, d'anciens professionnels et de passionnés de l'éducation, rigoureusement sélectionnés.
        </p>
      </section>

      {/* 3. GRILLE DES PROFESSEURS */}
      <section className="pb-32 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {staffMembers.map((member) => (
            <div 
              key={member.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-gray-200/40 group hover:-translate-y-2 transition-transform duration-500 border border-gray-100"
            >
              {/* Photo du professeur */}
              <div className="relative h-[350px] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Dégradé bas de l'image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-transparent to-transparent opacity-80"></div>
                
                {/* Badge Matière */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
                  <div className="bg-[#D4AF37] p-2 rounded-lg text-white">
                    <BookOpen size={20} />
                  </div>
                  <span className="text-white font-bold text-sm tracking-widest uppercase shadow-sm">
                    {member.subject}
                  </span>
                </div>
              </div>

              {/* Contenu de la carte */}
              <div className="p-8 relative bg-white">
                {/* Ligne dorée décorative animée */}
                <div className="absolute top-0 left-8 right-8 h-1 bg-gray-100 group-hover:bg-[#D4AF37] transition-colors duration-500"></div>
                
                <h3 className="text-[#0A192F] font-black text-2xl uppercase tracking-tight mb-2 mt-2">
                  {member.name}
                </h3>
                <h4 className="text-[#D4AF37] font-bold text-xs uppercase tracking-[0.2em] mb-6">
                  {member.role}
                </h4>
                
                <p className="text-gray-500 font-medium text-sm leading-relaxed mb-8">
                  {member.bio}
                </p>

                {/* Bouton Contact / Plus d'infos */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                  <button className="flex items-center gap-2 text-gray-400 hover:text-[#0A192F] transition-colors font-bold text-xs uppercase tracking-widest">
                    <Mail size={16} /> Contacter
                  </button>
                  <button className="flex items-center gap-2 text-[#0A192F] hover:text-[#D4AF37] transition-colors font-bold text-xs uppercase tracking-widest">
                    <GraduationCap size={18} /> Profil
                  </button>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Staff;