import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Dumbbell, MonitorPlay, Coffee, ArrowRight } from 'lucide-react';

export const CampusLife: React.FC = () => {
  return (
    <section className="w-full bg-white py-24 px-8 md:px-16">
      <div className="max-w-[1600px] mx-auto">
        
        {/* HEADER DE LA SECTION (En ligne pour gagner de l'espace et faire moderne) */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-2xl">
            <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-sm mb-3 block">
              Cadre de Vie
            </span>
            <h2 className="text-[#0A192F] font-black text-4xl md:text-5xl uppercase tracking-tighter leading-[1.1]">
              Un Campus pensé pour l'épanouissement
            </h2>
          </div>
          <Link 
            to="/infrastructures" 
            className="flex items-center gap-2 text-[#0A192F] font-bold text-xs uppercase tracking-widest hover:text-[#D4AF37] transition-colors pb-2 border-b-2 border-transparent hover:border-[#D4AF37]"
          >
            Visite virtuelle <ArrowRight size={16} />
          </Link>
        </div>

        {/* LA GRILLE ASYMÉTRIQUE (BENTO GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 lg:gap-6 h-auto md:h-[600px] lg:h-[700px]">
          
          {/* BLOC 1 : Bibliothèque (Le plus grand - prend 2 colonnes et 2 lignes) */}
          <div className="group relative md:col-span-2 md:row-span-2 rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer h-[400px] md:h-full">
            <img 
              src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2069&auto=format&fit=crop" 
              alt="Bibliothèque" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Dégradé sombre pour lisibilité */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/20 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
              <div className="bg-[#D4AF37] text-white w-12 h-12 rounded-full flex items-center justify-center mb-6 shadow-lg transform group-hover:-translate-y-2 transition-transform duration-500">
                <BookOpen size={20} />
              </div>
              <h3 className="text-white font-black text-3xl md:text-4xl uppercase tracking-tight mb-3">La Médiathèque</h3>
              <p className="text-gray-200 font-medium max-w-md transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                Un sanctuaire du savoir avec plus de 10 000 références et des espaces de travail silencieux dédiés à la concentration.
              </p>
            </div>
          </div>

          {/* BLOC 2 : Tech Labs (Prend 2 colonnes, 1 ligne en haut) */}
          <div className="group relative md:col-span-2 md:row-span-1 rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer h-[300px] md:h-full">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
              alt="Laboratoires Tech" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white w-10 h-10 rounded-full flex items-center justify-center">
                  <MonitorPlay size={18} />
                </div>
                <h3 className="text-white font-black text-2xl uppercase tracking-tight">Hub Technologique</h3>
              </div>
              <p className="text-gray-300 font-medium text-sm transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                Équipements de pointe, laboratoires de sciences et salles informatiques dernière génération.
              </p>
            </div>
          </div>

          {/* BLOC 3 : Sport (1 colonne, 1 ligne en bas) */}
          <div className="group relative md:col-span-1 md:row-span-1 rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer h-[300px] md:h-full">
            <img 
              src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=2029&auto=format&fit=crop" 
              alt="Complexe Sportif" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 text-[#D4AF37] w-10 h-10 rounded-full flex items-center justify-center mb-3">
                <Dumbbell size={18} />
              </div>
              <h3 className="text-white font-black text-xl uppercase tracking-tight">Pôle Sportif</h3>
            </div>
          </div>

          {/* BLOC 4 : Cafétéria / Détente (1 colonne, 1 ligne en bas) */}
          <div className="group relative md:col-span-1 md:row-span-1 rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer h-[300px] md:h-full">
            <img 
              src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=2070&auto=format&fit=crop" 
              alt="Espaces de détente" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 text-[#D4AF37] w-10 h-10 rounded-full flex items-center justify-center mb-3">
                <Coffee size={18} />
              </div>
              <h3 className="text-white font-black text-xl uppercase tracking-tight">Détente & Nutrition</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};