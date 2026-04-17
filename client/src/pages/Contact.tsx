import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="w-full bg-[#FAFAFA]">
      
      {/* 1. LE BANNER */}
      <PageBanner 
        title="Contactez-nous" 
        subtitle="L'équipe de direction et d'admission est à votre écoute"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
      />

      {/* 2. CONTENU PRINCIPAL */}
      <section className="py-24 px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* COLONNE GAUCHE : Informations & Coordonnées */}
          <div className="flex flex-col gap-10">
            <div>
              <span className="text-[#D4AF37] font-bold tracking-[0.2em] uppercase text-sm mb-3 block">
                Gardons le contact
              </span>
              <h2 className="text-[#0A192F] font-black text-4xl uppercase tracking-tighter mb-6">
                Nos Coordonnées
              </h2>
              <p className="text-gray-500 font-medium leading-relaxed">
                Que ce soit pour une demande d'admission, une question sur notre pédagogie ou une prise de rendez-vous avec la direction, n'hésitez pas à nous joindre.
              </p>
            </div>

            {/* Cartes d'informations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Carte Adresse */}
              <div className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-start group hover:border-[#D4AF37] transition-colors">
                <div className="bg-[#0A192F] text-[#D4AF37] w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <h3 className="text-[#0A192F] font-black uppercase tracking-tight mb-2">Le Campus</h3>
                <p className="text-gray-500 text-sm font-medium">
                  Région du Zanzan<br />BP 0000, Ville de Bondoukou<br />Côte d'Ivoire
                </p>
              </div>

              {/* Carte Contact Direct */}
              <div className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-start group hover:border-[#D4AF37] transition-colors">
                <div className="bg-[#0A192F] text-[#D4AF37] w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <h3 className="text-[#0A192F] font-black uppercase tracking-tight mb-2">Téléphone & Email</h3>
                <p className="text-gray-500 text-sm font-medium mb-2">
                  +225 00 00 00 00 00
                </p>
                <p className="text-[#D4AF37] text-sm font-bold">
                  contact@collegezanzan.ci
                </p>
              </div>

              {/* Carte Horaires (Prend toute la largeur) */}
              <div className="bg-[#0A192F] p-8 rounded-2xl shadow-xl shadow-[#0A192F]/20 flex flex-col items-start sm:col-span-2 relative overflow-hidden">
                {/* Icône géante en filigrane */}
                <Clock size={120} className="absolute -right-4 -bottom-4 text-white opacity-5 pointer-events-none" />
                
                <div className="text-[#D4AF37] mb-4">
                  <Clock size={28} />
                </div>
                <h3 className="text-white font-black uppercase tracking-tight mb-4">Heures d'Ouverture</h3>
                <ul className="w-full text-gray-300 text-sm font-medium space-y-2">
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span>Lundi - Vendredi</span>
                    <span className="text-white">07:30 - 17:30</span>
                  </li>
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span>Samedi (Administration)</span>
                    <span className="text-white">08:00 - 12:00</span>
                  </li>
                  <li className="flex justify-between pt-1">
                    <span>Dimanche & Jours Fériés</span>
                    <span className="text-[#D4AF37]">Fermé</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* COLONNE DROITE : Le Formulaire "Premium" */}
          <div className="bg-white p-10 md:p-12 rounded-3xl shadow-2xl shadow-gray-200/60 border-t-4 border-[#D4AF37]">
            <h3 className="text-[#0A192F] font-black text-2xl uppercase tracking-tighter mb-8">
              Envoyez-nous un message
            </h3>
            
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Nom & Prénoms</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Koné Ibrahim"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium text-[#0A192F]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Téléphone</label>
                  <input 
                    type="tel" 
                    placeholder="+225 ..."
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium text-[#0A192F]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Adresse Email</label>
                <input 
                  type="email" 
                  placeholder="votre.email@exemple.com"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium text-[#0A192F]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Sujet de la demande</label>
                <select className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium text-[#0A192F] appearance-none cursor-pointer">
                  <option value="">Sélectionnez un sujet...</option>
                  <option value="admission">Demande d'admission</option>
                  <option value="rdv">Rendez-vous avec la direction</option>
                  <option value="info">Informations générales</option>
                  <option value="partenariat">Partenariat</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Votre Message</label>
                <textarea 
                  rows={4}
                  placeholder="Comment pouvons-nous vous aider ?"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/10 transition-all font-medium text-[#0A192F] resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="group w-full flex items-center justify-center gap-3 bg-[#0A192F] text-white px-8 py-5 rounded-xl font-black text-[13px] tracking-[0.2em] mt-4 hover:bg-[#D4AF37] shadow-xl shadow-[#0A192F]/20 hover:shadow-[#D4AF37]/30 transition-all uppercase"
              >
                Envoyer le message 
                <Send size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;