import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import slide1 from '../../assets/images/hero-1.jpg';
import slide2 from '../../assets/images/hero-3.jpg';
import slide3 from '../../assets/images/hero-2.jpg';

const slides = [
  {
    id: 1,
    image: slide1,
    title: "L'Avenir de l'Éducation",
    subtitle: "Formons les leaders de demain avec excellence, rigueur et innovation au cœur du Zanzan.",
    primaryAction: { label: "Portail Admissions", link: "/admissions" },
    secondaryAction: { label: "Découvrir le Campus", link: "/infrastructures" }
  },
  {
    id: 2,
    image: slide2,
    title: "Pôle Numérique XXL",
    subtitle: "Des infrastructures technologiques de pointe pour une immersion totale dans le monde de demain.",
    primaryAction: { label: "Notre Pédagogie", link: "/pedagogie" },
    secondaryAction: { label: "Espace Connecté", link: "/login" }
  },
  {
    id: 3,
    image: slide3,
    title: "Excellence & Discipline",
    subtitle: "Un encadrement d'élite pour garantir la réussite et l'épanouissement de chaque élève.",
    primaryAction: { label: "Corps Enseignant", link: "/staff" },
    secondaryAction: { label: "Prendre RDV", link: "/contact" }
  }
];

export const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);
  };

  return (
    <div className="w-full">
      <div className="relative w-full h-[85vh] sm:h-[75vh] min-h-[500px] max-h-[800px] overflow-hidden group bg-[#0A192F]">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className={`object-cover object-[center_20%] w-full h-full transition-transform duration-[10000ms] ${
                index === currentSlide ? "scale-105" : "scale-100"
              }`}
            />
            
            {/* CORRECTION ICI : Le dégradé est beaucoup plus léger (/80 au lieu de /95 et /40 au lieu de /70) */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/80 via-[#0A192F]/40 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-24 xl:px-32 w-full lg:max-w-[80%]">
              <div className={`transition-all duration-1000 delay-300 transform ${index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                
                <h1 className="text-white font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-4 md:mb-6 uppercase tracking-tighter drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-gray-100 text-base sm:text-lg md:text-xl font-medium mb-8 md:mb-10 max-w-2xl leading-relaxed drop-shadow-md">
                  {slide.subtitle}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <Link 
                    to={slide.primaryAction.link}
                    className="w-full sm:w-auto text-center bg-[#D4AF37] text-white px-8 md:px-10 py-4 rounded-xl font-black text-[12px] md:text-[13px] tracking-[0.2em] shadow-xl shadow-[#D4AF37]/30 hover:bg-white hover:text-[#0A192F] transition-all uppercase"
                  >
                    {slide.primaryAction.label}
                  </Link>
                  <Link 
                    to={slide.secondaryAction.link}
                    className="w-full sm:w-auto text-center bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 md:px-10 py-4 rounded-xl font-black text-[12px] md:text-[13px] tracking-[0.2em] hover:bg-white hover:text-[#0A192F] hover:border-white transition-all uppercase"
                  >
                    {slide.secondaryAction.label}
                  </Link>
                </div>

              </div>
            </div>
          </div>
        ))}

        <button 
          onClick={prevSlide}
          className="hidden md:flex absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#D4AF37] hover:border-[#D4AF37]"
        >
          <ChevronLeft size={28} />
        </button>
        <button 
          onClick={nextSlide}
          className="hidden md:flex absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#D4AF37] hover:border-[#D4AF37]"
        >
          <ChevronRight size={28} />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 transition-all duration-500 rounded-full ${
                index === currentSlide ? "w-10 sm:w-14 bg-[#D4AF37]" : "w-2 sm:w-3 bg-white/50 hover:bg-white"
              }`}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};