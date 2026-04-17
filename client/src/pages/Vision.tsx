import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { Target, ShieldCheck, Zap } from 'lucide-react';

const Vision: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <PageBanner 
        title="Notre Vision" 
        subtitle="L'excellence comme boussole, l'innovation comme moteur"
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <div>
            <h2 className="text-[#0A192F] font-black text-4xl uppercase tracking-tighter mb-8 leading-tight">
              Former les leaders <br/><span className="text-[#D4AF37]">de la Côte d'Ivoire de demain</span>
            </h2>
            <div className="space-y-6 text-gray-600 font-medium text-lg leading-relaxed">
              <p>
                Le Collège Privé du Zanzan n'est pas qu'un lieu d'apprentissage ; c'est un incubateur de talents. Notre philosophie repose sur l'équilibre parfait entre la rigueur académique traditionnelle et l'ouverture technologique moderne.
              </p>
              <p>
                Nous préparons nos élèves à devenir des citoyens du monde, capables de naviguer dans une économie globalisée tout en restant profondément ancrés dans les valeurs de respect et d'intégrité propres à notre culture.
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=2070&auto=format&fit=crop" 
              className="rounded-3xl shadow-2xl relative z-10"
              alt="Vision"
            />
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#D4AF37]/10 rounded-3xl -z-10"></div>
          </div>
        </div>

        {/* Nos Valeurs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Target className="text-[#D4AF37]" size={32} />, title: "Excellence", text: "Nous visons le dépassement de soi dans chaque discipline académique." },
            { icon: <ShieldCheck className="text-[#D4AF37]" size={32} />, title: "Discipline", text: "Le respect des règles et d'autrui est le fondement de notre vie scolaire." },
            { icon: <Zap className="text-[#D4AF37]" size={32} />, title: "Innovation", text: "L'outil numérique est intégré pour anticiper les défis technologiques futurs." }
          ].map((v, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-500">
              <div className="mb-6">{v.icon}</div>
              <h3 className="text-[#0A192F] font-black uppercase tracking-tight text-xl mb-4">{v.title}</h3>
              <p className="text-gray-500 text-sm font-medium">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Vision;