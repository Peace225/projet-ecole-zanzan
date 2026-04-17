import React from 'react';
import { Search, Bell, User, ChevronDown, Calendar } from 'lucide-react';

interface DashboardHeaderProps {
  role: string;
  userName: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ role, userName }) => {
  // Date du jour formatée à l'ivoirienne
  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="h-24 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 px-10 flex items-center justify-between sticky top-0 z-50">
      
      {/* GAUCHE : Barre de recherche intelligente */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Rechercher un élève, un matricule, un cours..."
            className="w-full bg-gray-50 border border-transparent py-3 pl-12 pr-6 rounded-2xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/5 transition-all font-medium text-sm text-[#0A192F]"
          />
        </div>
      </div>

      {/* DROITE : Actions & Profil */}
      <div className="flex items-center gap-8">
        
        {/* Date du jour (Affichage discret) */}
        <div className="hidden xl:flex items-center gap-3 text-gray-400 border-r border-gray-100 pr-8">
          <Calendar size={18} />
          <span className="text-[11px] font-bold uppercase tracking-widest">{today}</span>
        </div>

        {/* Notifications avec badge */}
        <button className="relative p-3 bg-gray-50 rounded-xl text-[#0A192F] hover:bg-[#D4AF37] hover:text-white transition-all group">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full group-hover:border-[#D4AF37] transition-all"></span>
        </button>

        {/* Bloc Profil Utilisateur */}
        <div className="flex items-center gap-4 pl-4 cursor-pointer group">
          <div className="text-right">
            <p className="text-[#0A192F] font-black text-xs uppercase tracking-tighter leading-none mb-1">
              {userName}
            </p>
            <p className="text-[#D4AF37] font-bold text-[9px] uppercase tracking-[0.2em] leading-none">
              {role}
            </p>
          </div>
          
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-[#0A192F] flex items-center justify-center text-white overflow-hidden shadow-lg group-hover:scale-105 transition-transform">
              {/* Image de profil (ou icône par défaut) */}
              <User size={24} />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white shadow-sm"></div>
          </div>
          
          <ChevronDown size={14} className="text-gray-400 group-hover:text-[#0A192F] transition-colors" />
        </div>

      </div>

    </header>
  );
};