import React from 'react';
import { PageBanner } from '../components/layout/PageBanner';
import { CheckCircle2 } from 'lucide-react';

const ReglementFinancier: React.FC = () => {
  const tarifs = [
    { cycle: "Maternelle", inscription: "50 000", scolarite: "250 000", total: "300 000" },
    { cycle: "Primaire", inscription: "50 000", scolarite: "350 000", total: "400 000" },
    { cycle: "Collège (6è-3è)", inscription: "75 000", scolarite: "550 000", total: "625 000" },
    { cycle: "Lycée (2nd-Tle)", inscription: "100 000", scolarite: "750 000", total: "850 000" },
  ];

  return (
    <div className="w-full bg-[#FAFAFA]">
      <PageBanner 
        title="Règlement Financier" 
        subtitle="Transparence et modalités de paiement"
        image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2022&auto=format&fit=crop"
      />

      <section className="py-24 px-8 md:px-16 max-w-[1200px] mx-auto">
        <div className="overflow-x-auto bg-white rounded-3xl shadow-xl border border-gray-100 mb-20">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0A192F] text-[#D4AF37] uppercase text-[10px] tracking-[0.2em] font-black">
                <th className="p-8">Cycle d'Enseignement</th>
                <th className="p-8">Droit d'inscription</th>
                <th className="p-8">Scolarité Annuelle</th>
                <th className="p-8">Total (FCFA)</th>
              </tr>
            </thead>
            <tbody className="text-[#0A192F] font-bold text-sm uppercase tracking-tight">
              {tarifs.map((t, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-8">{t.cycle}</td>
                  <td className="p-8">{t.inscription}</td>
                  <td className="p-8">{t.scolarite}</td>
                  <td className="p-8 text-[#D4AF37] font-black">{t.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h3 className="text-[#0A192F] font-black uppercase mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-[#D4AF37]"/> Modalités de Paiement
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Le paiement peut s'effectuer en trois tranches (Septembre, Janvier, Avril). Nous acceptons les chèques, les virements bancaires et les paiements mobiles (Orange, MTN, Wave).
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
            <h3 className="text-[#0A192F] font-black uppercase mb-6 flex items-center gap-3">
              <CheckCircle2 className="text-[#D4AF37]"/> Bourses d'Excellence
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Une réduction de 15% est accordée sur la scolarité du 3ème enfant inscrit d'une même fratrie. Des bourses au mérite sont également disponibles.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReglementFinancier;