import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { Wifi, Shield, Coffee, Library } from 'lucide-react';

const items = [
  { title: "Bibliothèque Numérique", desc: "Plus de 15 000 ouvrages et ressources en ligne.", img: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2069&auto=format&fit=crop" },
  { title: "Laboratoire de Sciences", desc: "Équipements de pointe pour la physique et chimie.", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" },
  { title: "Complexe Sportif", desc: "Terrains multisports et salle de fitness.", img: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=2029&auto=format&fit=crop" }
];

const Infrastructures: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <PageBanner 
        title="Infrastructures" 
        subtitle="Un cadre d'apprentissage moderne et sécurisé"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1600px] mx-auto">
        {/* Grille Bento pour les équipements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {items.map((item, i) => (
            <div key={i} className={`relative overflow-hidden rounded-3xl h-[500px] group ${i === 2 ? 'md:col-span-2' : ''}`}>
              <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10">
                <h3 className="text-white font-black text-3xl uppercase tracking-tighter mb-2">{item.title}</h3>
                <p className="text-gray-300 font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Services additionnels */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Wifi size={24}/>, label: "Wifi Haut Débit" },
            { icon: <Shield size={24}/>, label: "Sécurité 24/7" },
            { icon: <Coffee size={24}/>, label: "Espace Détente" },
            { icon: <Library size={24}/>, label: "Centre de Doc" }
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-10 border border-gray-100 rounded-2xl hover:border-[#D4AF37] transition-colors group">
              <div className="text-[#0A192F] group-hover:text-[#D4AF37] transition-colors mb-4">{s.icon}</div>
              <span className="text-[#0A192F] font-bold uppercase text-[10px] tracking-widest">{s.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Infrastructures;