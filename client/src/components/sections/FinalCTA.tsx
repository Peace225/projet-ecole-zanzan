import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative w-full py-32 px-8 md:px-16 bg-[#0A192F] overflow-hidden">
      
      {/* IMAGE DE FOND EN FILIGRANE (Texture architecturale pour le prestige) */}
      <img 
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
        alt="Architecture institutionnelle" 
        className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-luminosity"
      />
      
      {/* OVERLAY GRADIENT POUR FONDRE L'IMAGE */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/80 to-transparent"></div>

      {/* CERCLES LUMINEUX (Glow effect) pour attirer l'œil vers le centre */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* CONTENU CENTRAL */}
      <div className="relative z-10 max-w-[1000px] mx-auto text-center flex flex-col items-center">
        
        {/* Badge "Session Ouverte" */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-[11px] font-bold uppercase tracking-widest mb-8">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
          Admissions 2025-2026 Ouvertes
        </div>

        {/* Titre Impactant */}
        <h2 className="text-white font-black text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter leading-[1.05] mb-6">
          Prêt à rejoindre <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-yellow-600">
            L'Excellence ?
          </span>
        </h2>

        {/* Sous-titre de réassurance */}
        <p className="text-gray-300 text-lg md:text-xl font-medium max-w-2xl leading-relaxed mb-12">
          Offrez à votre enfant un encadrement d'élite, des infrastructures de pointe et un suivi personnalisé. Les places sont strictement limitées pour garantir notre standard de qualité.
        </p>

        {/* BOUTONS D'ACTION (Double choix : Engagement direct ou Information) */}
        <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
          
          {/* Bouton Primaire (Dossier d'admission) */}
          <Link 
            to="/admissions" 
            className="group relative flex items-center justify-center gap-3 bg-[#D4AF37] text-white w-full sm:w-auto px-10 py-5 rounded-xl font-black text-[13px] tracking-[0.2em] shadow-xl shadow-[#D4AF37]/20 hover:bg-white hover:text-[#0A192F] transition-all duration-300 uppercase overflow-hidden"
          >
            {/* Effet de brillance au survol */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1s_forwards] bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"></div>
            Déposer un dossier <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Bouton Secondaire (Télécharger la brochure) */}
          <button 
            className="group flex items-center justify-center gap-3 bg-transparent border border-white/20 text-white w-full sm:w-auto px-10 py-5 rounded-xl font-black text-[13px] tracking-[0.2em] hover:bg-white/10 hover:border-white/40 transition-all duration-300 uppercase"
          >
            Télécharger la brochure <Download size={18} className="transform group-hover:-translate-y-1 transition-transform" />
          </button>
          
        </div>
        
        {/* Mentions légales ou de réassurance sous les boutons */}
        <div className="mt-10 text-white/40 text-[11px] uppercase tracking-widest font-medium">
          Frais de dossier : 25 000 FCFA | Réponse sous 72h
        </div>

      </div>
    </section>
  );
};