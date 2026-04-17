import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { FileText, Calendar, Clock, BookOpen } from 'lucide-react';

const InfosPratiques: React.FC = () => {
  return (
    <div className="w-full bg-[#FAFAFA]">
      <PageBanner 
        title="Infos Pratiques" 
        subtitle="Tout ce qu'il faut savoir sur la vie au CPZ"
        image="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Section Collège */}
          <div className="bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 border-t-4 border-[#0A192F]">
            <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <BookOpen className="text-[#D4AF37]" size={32} />
            </div>
            <h3 className="text-[#0A192F] font-black text-2xl uppercase tracking-tighter mb-4">Le Collège</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Cycles de la 6ème à la 3ème. Préparation intensive au BEPC avec un suivi individualisé pour chaque élève.
            </p>
            <ul className="space-y-3 text-xs font-bold uppercase tracking-widest text-[#0A192F]">
              <li className="flex items-center gap-2"> <Clock size={14} className="text-[#D4AF37]"/> 07:30 - 17:30</li>
              <li className="flex items-center gap-2"> <FileText size={14} className="text-[#D4AF37]"/> Uniforme obligatoire</li>
            </ul>
          </div>

          {/* Section Lycée */}
          <div className="bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 border-t-4 border-[#D4AF37]">
            <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
              <GraduationCap className="text-[#0A192F]" size={32} />
            </div>
            <h3 className="text-[#0A192F] font-black text-2xl uppercase tracking-tighter mb-4">Le Lycée</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Second cycle vers le Baccalauréat. Séries scientifiques, littéraires et économiques avec options technologiques.
            </p>
            <ul className="space-y-3 text-xs font-bold uppercase tracking-widest text-[#0A192F]">
              <li className="flex items-center gap-2"> <Calendar size={14} className="text-[#0A192F]"/> Orientation post-bac</li>
              <li className="flex items-center gap-2"> <FileText size={14} className="text-[#0A192F]"/> Stages en entreprise</li>
            </ul>
          </div>

          {/* Projet d'Établissement */}
          <div className="bg-[#0A192F] p-10 rounded-3xl shadow-2xl text-white">
            <h3 className="text-[#D4AF37] font-black text-2xl uppercase tracking-tighter mb-6">Projet d'Établissement</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 italic">
              "Viser l'excellence, cultiver l'humilité". Notre projet 2025-2028 se concentre sur l'ouverture internationale et la transition écologique du campus.
            </p>
            <button className="w-full py-4 bg-white/10 border border-white/20 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#D4AF37] hover:border-[#D4AF37] transition-all">
              Télécharger le PDF
            </button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default InfosPratiques;