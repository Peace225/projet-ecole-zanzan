import React from 'react';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  image: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ title, subtitle, image }) => {
  return (
    <div className="relative w-full h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden bg-[#0A192F]">
      {/* Image de fond avec effet Parallax léger */}
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
      />
      
      {/* Dégradé pour assurer la lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/60 to-transparent"></div>

      {/* Contenu */}
      <div className="relative z-10 text-center px-8 w-full max-w-[1000px] mt-10">
        <h1 className="text-white font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tighter mb-4 animate-in slide-in-from-bottom-8 duration-700">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[#D4AF37] font-bold text-sm md:text-base uppercase tracking-[0.2em] animate-in slide-in-from-bottom-8 duration-700 delay-150">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};