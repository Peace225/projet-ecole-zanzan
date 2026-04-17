import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { MapPin, Calendar, Info } from 'lucide-react';

const InscriptionSurPlace: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <PageBanner 
        title="Inscription sur Place" 
        subtitle="Rencontrez notre équipe d'admission au Campus"
        image="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1000px] mx-auto">
        <div className="flex flex-col gap-12">
          <div className="flex gap-8 items-start p-10 bg-gray-50 rounded-3xl">
            <div className="bg-[#0A192F] text-[#D4AF37] p-4 rounded-2xl shrink-0"><MapPin size={32}/></div>
            <div>
              <h3 className="text-[#0A192F] font-black text-xl uppercase mb-4">Où se rendre ?</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Le bureau des admissions est situé au rez-de-chaussée du Bâtiment Administratif A. Suivez le fléchage "Admissions" dès l'entrée principale du Campus Zanzan.
              </p>
            </div>
          </div>

          <div className="flex gap-8 items-start p-10 bg-gray-50 rounded-3xl">
            <div className="bg-[#0A192F] text-[#D4AF37] p-4 rounded-2xl shrink-0"><Calendar size={32}/></div>
            <div>
              <h3 className="text-[#0A192F] font-black text-xl uppercase mb-4">Horaires de réception</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Nos conseillers vous reçoivent sans rendez-vous du lundi au vendredi de 08:30 à 16:00, et le samedi matin de 09:00 à 12:00.
              </p>
            </div>
          </div>

          <div className="bg-[#D4AF37]/10 p-10 rounded-3xl border-l-8 border-[#D4AF37]">
            <div className="flex items-center gap-3 mb-4 text-[#0A192F]">
              <Info size={24}/> <h3 className="font-black uppercase tracking-tighter">Documents à fournir</h3>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-bold text-[#0A192F]/80 uppercase tracking-wide">
              <li>• 4 Photos d'identité récentes</li>
              <li>• Extrait de naissance original</li>
              <li>• Bulletins de l'année précédente</li>
              <li>• Certificat de scolarité</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InscriptionSurPlace;
