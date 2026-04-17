import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { ClipboardCheck, UserPlus, Upload, CreditCard } from 'lucide-react';

const InscriptionEnLigne: React.FC = () => {
  const steps = [
    { icon: <UserPlus />, title: "1. Identification", desc: "Informations sur l'élève et les tuteurs." },
    { icon: <ClipboardCheck />, title: "2. Pédagogie", desc: "Choix de la classe et des options linguistiques." },
    { icon: <Upload />, title: "3. Documents", desc: "Bulletins, extrait de naissance et photos." },
    { icon: <CreditCard />, title: "4. Validation", desc: "Paiement des frais de dossier sécurisé." }
  ];

  return (
    <div className="w-full bg-[#FAFAFA]">
      <PageBanner 
        title="Inscription en Ligne" 
        subtitle="Simplifiez vos démarches administratives"
        image="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#0A192F] font-black text-3xl uppercase tracking-tighter">Parcours d'Admission</h2>
          <p className="text-gray-500 mt-4">Suivez ces 4 étapes pour soumettre votre dossier de candidature.</p>
        </div>

        {/* STEPPER VISUEL */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[#0A192F] group-hover:bg-[#D4AF37] group-hover:text-white transition-all duration-500 mb-6 z-10 border border-gray-100">
                {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-[#0A192F] font-black uppercase text-sm mb-2">{step.title}</h3>
              <p className="text-gray-500 text-xs font-medium leading-relaxed">{step.desc}</p>
              {i < 3 && <div className="hidden md:block absolute top-10 left-[60%] w-full h-[2px] bg-gray-200 -z-0"></div>}
            </div>
          ))}
        </div>

        {/* BOUTON D'ACTION XXL */}
        <div className="bg-white p-12 rounded-3xl shadow-2xl border-t-8 border-[#D4AF37] text-center">
          <h3 className="text-[#0A192F] font-black text-2xl uppercase mb-6">Prêt à commencer ?</h3>
          <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
            Munissez-vous des pièces numérisées de l'enfant. La procédure prend environ 15 minutes. Vos données sont protégées et cryptées.
          </p>
          <button className="bg-[#0A192F] text-white px-16 py-6 rounded-xl font-black text-sm tracking-[0.3em] uppercase hover:bg-[#D4AF37] transition-all shadow-xl">
            Ouvrir le portail d'admission
          </button>
        </div>
      </section>
    </div>
  );
};

export default InscriptionEnLigne;