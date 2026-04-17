import React from 'react';
import { Link } from 'react-router-dom';
// On a retiré Facebook, Instagram et Linkedin d'ici pour éviter le crash de Vite !
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

// --- COMPOSANTS SVG NATIFS (Pour contourner le bug de Vite) ---
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);
// --------------------------------------------------------------

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A192F] text-white pt-20 pb-10 px-8 md:px-16 border-t border-white/10">
      <div className="max-w-[1600px] mx-auto">
        
        {/* GRILLE PRINCIPALE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Colonne 1 : Identité */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="bg-white text-[#0A192F] w-12 h-12 rounded-lg flex items-center justify-center text-xl font-black group-hover:bg-[#D4AF37] transition-colors">
                CPZ
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg leading-none uppercase tracking-tighter">Collège Privé</span>
                <span className="font-black text-lg leading-none uppercase tracking-tighter">du Zanzan</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Une institution d'élite dédiée à la formation des leaders de demain. Excellence, discipline et innovation au service de la réussite scolaire en Côte d'Ivoire.
            </p>
          </div>

          {/* Colonne 2 : Liens Rapides */}
          <div>
            <h4 className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs mb-8">Navigation</h4>
            <ul className="flex flex-col gap-4">
              {['Accueil', "L'École", 'Pédagogie', 'Admissions', 'Actualités', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace("'", "")}`} className="text-gray-400 hover:text-white text-sm font-semibold flex items-center gap-2 group transition-colors">
                    <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#D4AF37]" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Contact & Accès */}
          <div>
            <h4 className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs mb-8">Contact Direct</h4>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-4 text-sm text-gray-400">
                <MapPin size={20} className="text-[#D4AF37] shrink-0" />
                <span>Région du Zanzan, Côte d'Ivoire<br/>BP 0000, Ville de Bondoukou</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-gray-400 font-bold">
                <Phone size={20} className="text-[#D4AF37] shrink-0" />
                <span>+225 00 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-4 text-sm text-gray-400 italic">
                <Mail size={20} className="text-[#D4AF37] shrink-0" />
                <span>secretariat@collegezanzan.ci</span>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Newsletter & Réseaux */}
          <div>
            <h4 className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs mb-8">Réseaux Sociaux</h4>
            <div className="flex gap-4 mb-8">
              {/* Utilisation de nos composants SVG natifs créés plus haut */}
              {[FacebookIcon, InstagramIcon, LinkedinIcon].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white transition-all duration-300 border border-white/10">
                  <Icon />
                </a>
              ))}
            </div>
            <p className="text-gray-500 text-[11px] uppercase tracking-widest font-bold">
              Inscrivez-vous pour suivre nos actualités.
            </p>
          </div>
        </div>

        {/* BARRE DE COPYRIGHT */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em]">
            © 2026 Collège Privé du Zanzan — Tous droits réservés
          </div>
          <div className="flex gap-8 text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em]">
            <Link to="/legal" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Confidentialité</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};