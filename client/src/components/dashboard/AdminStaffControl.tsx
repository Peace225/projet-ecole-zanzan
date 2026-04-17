import React from 'react';
import { AlertCircle, CheckCircle2, Clock, Send, Search } from 'lucide-react';

const staffStatus = [
  { id: 1, teacher: "M. Touré Ibrahim", subject: "Mathématiques", class: "3ème A", status: "Terminé", lastUpdate: "Il y a 2h", progress: 100 },
  { id: 2, teacher: "Mme. Sylvie Touré", subject: "Physique-Chimie", class: "4ème B", status: "En cours", lastUpdate: "Hier", progress: 65 },
  { id: 3, teacher: "M. Jean Kouadio", subject: "Français", class: "Terminale A", status: "Retard", lastUpdate: "Il y a 5 jours", progress: 10 },
  { id: 4, teacher: "Dr. Amadou Koné", subject: "SVT", class: "6ème C", status: "Terminé", lastUpdate: "Il y a 1h", progress: 100 },
  { id: 5, teacher: "Mme. Sarah N'Diaye", subject: "Anglais", class: "1ère D", status: "En cours", lastUpdate: "Ce matin", progress: 40 },
];

export const AdminStaffControl: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* 1. RÉSUMÉ ANALYTIQUE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Saisies Terminées</p>
          <div className="flex justify-between items-end">
            <span className="text-3xl font-black text-[#0A192F]">12 / 18</span>
            <span className="text-green-500 font-bold text-xs bg-green-50 px-2 py-1 rounded-lg">66%</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Alertes Retard</p>
          <div className="flex justify-between items-end">
            <span className="text-3xl font-black text-red-500">03</span>
            <span className="text-red-500 font-bold text-xs bg-red-50 px-2 py-1 rounded-lg">Action requise</span>
          </div>
        </div>
        <div className="bg-[#0A192F] p-6 rounded-3xl shadow-xl shadow-[#0A192F]/10">
          <p className="text-[10px] font-black uppercase text-[#D4AF37] tracking-widest mb-2">Moyenne Globale Campus</p>
          <div className="flex justify-between items-end">
            <span className="text-3xl font-black text-white">13.84</span>
            <span className="text-[#D4AF37] font-bold text-xs">Stable</span>
          </div>
        </div>
      </div>

      {/* 2. TABLEAU DE CONTRÔLE XXL */}
      <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
          <h3 className="text-[#0A192F] font-black uppercase text-sm tracking-widest">Suivi des évaluations par enseignant</h3>
          <button className="text-[10px] font-black uppercase text-[#D4AF37] flex items-center gap-2 hover:underline">
            Exporter le rapport complet
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 border-b border-gray-50">
                <th className="px-10 py-6">Enseignant / Matière</th>
                <th className="px-10 py-6">Classe</th>
                <th className="px-10 py-6">Progression</th>
                <th className="px-10 py-6">Statut</th>
                <th className="px-10 py-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {staffStatus.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-10 py-6">
                    <p className="text-[#0A192F] font-bold text-sm">{item.teacher}</p>
                    <p className="text-gray-400 text-[11px] font-medium italic">{item.subject}</p>
                  </td>
                  <td className="px-10 py-6">
                    <span className="bg-gray-100 text-[#0A192F] px-3 py-1 rounded-lg text-[10px] font-black">{item.class}</span>
                  </td>
                  <td className="px-10 py-6 w-48">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${
                            item.status === 'Terminé' ? 'bg-green-500' : 
                            item.status === 'Retard' ? 'bg-red-500' : 'bg-[#D4AF37]'
                          }`} 
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-black text-gray-400">{item.progress}%</span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${
                      item.status === 'Terminé' ? 'text-green-500' : 
                      item.status === 'Retard' ? 'text-red-500' : 'text-[#D4AF37]'
                    }`}>
                      {item.status === 'Terminé' && <CheckCircle2 size={14} />}
                      {item.status === 'En cours' && <Clock size={14} />}
                      {item.status === 'Retard' && <AlertCircle size={14} />}
                      {item.status}
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    {item.status !== 'Terminé' && (
                      <button className="flex items-center gap-2 bg-[#0A192F] text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-[#D4AF37] transition-all transform active:scale-95">
                        <Send size={12} /> Relancer
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};