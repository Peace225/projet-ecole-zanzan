import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, ChevronDown, ChevronRight, MapPin, 
  Phone, Globe, Menu as MenuIcon, X 
} from 'lucide-react';

export const Header: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-[1000] w-full bg-white font-sans">
      
      {/* 1. TOP BAR - Masquée sur Mobile (< 768px) */}
      <div className="hidden md:flex bg-[#0A192F] text-white px-8 lg:px-16 py-2.5 justify-between items-center text-[11px] font-bold tracking-widest border-b border-white/10">
        <div className="flex gap-6 lg:gap-10">
          <span className="flex items-center gap-2 uppercase">
            <MapPin size={14} className="text-[#D4AF37]" /> Côte d'Ivoire, Zanzan
          </span>
          <span className="flex items-center gap-2 uppercase">
            <Phone size={14} className="text-[#D4AF37]" /> +225 00 00 00 00
          </span>
        </div>
        <div className="flex gap-8 items-center uppercase">
          <span className="hidden lg:block text-[#D4AF37] border-r border-white/20 pr-8">Excellence & Discipline</span>
          <div className="flex items-center gap-2 cursor-pointer hover:text-[#D4AF37] transition-colors">
             <Globe size={14} /> FR <ChevronDown size={12} />
          </div>
        </div>
      </div>

      {/* 2. NAVBAR PRINCIPALE */}
      <header className="h-[80px] lg:h-[110px] flex items-center px-6 lg:px-16 shadow-2xl shadow-gray-200/50">
        <div className="w-full max-w-[1600px] mx-auto flex justify-between items-center">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 lg:gap-6 shrink-0 group">
            <div className="bg-[#0A192F] text-[#D4AF37] w-12 h-12 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl flex items-center justify-center text-xl lg:text-2xl font-black shadow-lg shadow-[#0A192F]/20 transition-transform">
              CPZ
            </div>
            <div className="flex flex-col">
              <span className="text-[#0A192F] font-black text-sm lg:text-2xl leading-none uppercase tracking-tighter">
                Collège Privé
              </span>
              <span className="text-[#0A192F] font-black text-sm lg:text-2xl leading-none uppercase tracking-tighter">
                du Zanzan
              </span>
            </div>
          </Link>

          {/* NAV DESKTOP - Visible uniquement sur Laptop/Desktop (XL+) */}
          <nav className="hidden xl:flex items-center gap-8 lg:gap-12 font-bold text-[#0A192F] text-[12px] lg:text-[13px] uppercase tracking-[0.15em]">
            <Link to="/" className="text-[#D4AF37]">Accueil</Link>
            
            {/* L'école Dropdown */}
            <div className="relative cursor-pointer flex items-center gap-2 py-8" 
                 onMouseEnter={() => setActiveDropdown('ecole')} onMouseLeave={() => setActiveDropdown(null)}>
              L'École <ChevronDown size={14} />
              {activeDropdown === 'ecole' && (
                <div className="absolute top-[80px] left-0 w-64 bg-white shadow-2xl border-t-4 border-[#D4AF37] py-4 rounded-b-xl">
                  <Link to="/vision" className="block px-8 py-3 text-gray-500 hover:text-[#0A192F]">Notre Vision</Link>
                  <Link to="/staff" className="block px-8 py-3 text-gray-500 hover:text-[#0A192F]">Corps Enseignant</Link>
                </div>
              )}
            </div>

            {/* Enseignement Dropdown */}
            <div className="relative cursor-pointer flex items-center gap-2 py-8"
                 onMouseEnter={() => setActiveDropdown('ens')} onMouseLeave={() => setActiveDropdown(null)}>
              Enseignement <ChevronDown size={14} />
              {activeDropdown === 'ens' && (
                <div className="absolute top-[80px] left-0 w-64 bg-white shadow-2xl border-t-4 border-[#D4AF37] py-4 rounded-b-xl">
                  <Link to="/primaire" className="block px-8 py-3 text-gray-500 hover:text-[#0A192F]">Primaire</Link>
                  <Link to="/college" className="block px-8 py-3 text-gray-500 hover:text-[#0A192F]">Collège & Lycée</Link>
                </div>
              )}
            </div>

            <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact</Link>
          </nav>

          {/* ACTIONS (Login & Search) */}
          <div className="flex items-center gap-4 lg:gap-10">
            <button className="hidden sm:block text-[#0A192F] hover:text-[#D4AF37] p-2">
              <Search size={22} />
            </button>
            <Link 
              to="/login" 
              className="bg-[#D4AF37] text-white px-5 lg:px-10 py-3 lg:py-4.5 rounded-lg lg:rounded-xl font-black text-[10px] lg:text-[11px] tracking-[0.2em] shadow-xl shadow-[#D4AF37]/30 hover:bg-[#0A192F] transition-all uppercase"
            >
              <span className="md:hidden">Espace</span>
              <span className="hidden md:inline">Espace Numérique</span>
            </Link>

            {/* HAMBURGER BUTTON - Visible sur Mobile & Tablette */}
            <button 
              className="xl:hidden text-[#0A192F]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={30} /> : <MenuIcon size={30} />}
            </button>
          </div>
        </div>
      </header>

      {/* 3. MENU MOBILE OVERLAY (Drawer) */}
      <div className={`fixed inset-0 bg-[#0A192F] z-[999] transition-transform duration-500 xl:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-16">
            <span className="text-[#D4AF37] font-black text-2xl">MENU</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white"><X size={35} /></button>
          </div>

          <nav className="flex flex-col gap-8 text-white font-black text-2xl uppercase tracking-tighter">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Accueil</Link>
            <Link to="/vision" onClick={() => setIsMobileMenuOpen(false)}>L'École</Link>
            <Link to="/primaire" onClick={() => setIsMobileMenuOpen(false)}>Enseignement</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          </nav>

          <div className="mt-auto border-t border-white/10 pt-8 flex flex-col gap-4">
             <div className="flex items-center gap-4 text-gray-400">
                <Phone size={20} className="text-[#D4AF37]" />
                <span className="font-bold">+225 00 00 00 00</span>
             </div>
             <div className="flex items-center gap-4 text-gray-400">
                <MapPin size={20} className="text-[#D4AF37]" />
                <span className="font-bold text-sm uppercase">Côte d'Ivoire, Zanzan</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};