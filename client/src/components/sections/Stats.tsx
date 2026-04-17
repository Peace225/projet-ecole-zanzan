import React, { useState, useEffect, useRef } from 'react';
import { Award, Users, BookOpen, Monitor } from 'lucide-react';

// --- COMPOSANT SOUS-JACENT : Le Compteur Animé ---
const AnimatedCounter: React.FC<{ end: number; suffix?: string; duration?: number }> = ({ end, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

// --- DONNÉES DES STATISTIQUES ---
// Icônes légèrement réduites (size 28) pour un rendu plus fin
const statItems = [
  {
    icon: <Award className="text-[#D4AF37]" size={28} />,
    endValue: 98,
    suffix: "%",
    label: "Taux de Réussite",
    subLabel: "Mention Excellence"
  },
  {
    icon: <Users className="text-[#D4AF37]" size={28} />,
    endValue: 25,
    suffix: "",
    label: "Élèves par Classe",
    subLabel: "Suivi Individualisé"
  },
  {
    icon: <BookOpen className="text-[#D4AF37]" size={28} />,
    endValue: 15,
    suffix: "+",
    label: "Années d'Excellence",
    subLabel: "Depuis la fondation"
  },
  {
    icon: <Monitor className="text-[#D4AF37]" size={28} />,
    endValue: 100,
    suffix: "%",
    label: "Pôle Numérique",
    subLabel: "Laboratoires XXL"
  }
];

// --- COMPOSANT PRINCIPAL ---
export const Stats: React.FC = () => {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#0A192F] to-[#071324] py-10 md:py-12 px-8 md:px-16 border-y border-white/10 overflow-hidden">
      
      {/* Halo lumineux subtil en arrière-plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        
        {/* Grille avec des séparateurs verticaux (divide-x) sur les grands écrans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/10">
          
          {/* Mapping des stats */}
          {statItems.map((stat, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group py-2 lg:py-0 transition-transform duration-500 hover:-translate-y-1"
            >
              {/* Icône avec effet Glassmorphism et bordure qui s'illumine */}
              <div className="mb-4 p-3.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/5 group-hover:border-[#D4AF37]/40 shadow-xl group-hover:shadow-[#D4AF37]/20 transition-all duration-300">
                {stat.icon}
              </div>
              
              {/* Le Chiffre Animé - Avec un gradient de couleur pour un effet métallique */}
              <div className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 font-black text-4xl md:text-5xl mb-1.5 tracking-tighter">
                <AnimatedCounter end={stat.endValue} suffix={stat.suffix} duration={2500} />
              </div>
              
              {/* Labels resserrés */}
              <div className="text-[#D4AF37] font-bold text-[12px] md:text-[13px] uppercase tracking-[0.2em] mb-1">
                {stat.label}
              </div>
              <div className="text-white/40 text-[10px] md:text-[11px] uppercase tracking-widest font-medium">
                {stat.subLabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};