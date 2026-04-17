import React from 'react';
import { 
  TrendingUp, User, Award, AlertCircle, 
  Calendar, BookOpen, ShieldCheck, ArrowUpRight 
} from 'lucide-react';

export const StudentProfile: React.FC = () => {
  // Simulation des données d'un élève
  const student = {
    name: "Koné Ibrahim",
    matricule: "CPZ-2026-0042",
    class: "3ème A",
    average: 15.84,
    rank: "2ème / 35",
    attendance: "98%",
    behavior: "Excellent",
    recentGrades: [
      { subject: 'Mathématiques', score: 16, date: '12 Avril', type: 'Devoir' },
      { subject: 'Français', score: 14, date: '10 Avril', type: 'Interro' },
      { subject: 'Anglais', score: 18, date: '05 Avril', type: 'Projet' },
    ],
    monthlyAverages: [12, 13.5, 14.2, 15.8] // Pour le graphique de progression
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* 1. HEADER DU PROFIL (Identité XXL) */}
      <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-10 items-center">
        <div className="relative">
          <div className="w-40 h-40 rounded-[32px] bg-[#0A192F] flex items-center justify-center text-[#D4AF37] overflow-hidden shadow-2xl">
            <User size={80} />
          </div>
          <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-white p-3 rounded-2xl shadow-lg">
            <Award size={24} />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <h2 className="text-[#0A192F] font-black text-4xl uppercase tracking-tighter">{student.name}</h2>
            <span className="bg-gray-100 text-[#0A192F] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              {student.matricule}
            </span>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <InfoBadge icon={<BookOpen size={14}/>} label="Classe" value={student.class} />
            <InfoBadge icon={<Calendar size={14}/>} label="Né le" value="14/05/2011" />
            <InfoBadge icon={<ShieldCheck size={14}/>} label="Statut" value="Boursier" />
          </div>
        </div>

        <div className="bg-[#FAFAFA] p-8 rounded-[32px] border border-gray-100 text-center min-w-[200px]">
          <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Moyenne Générale</p>
          <p className="text-5xl font-black text-[#0A192F]">{student.average}</p>
          <p className="text-[#D4AF37] font-bold text-xs mt-2 uppercase tracking-widest">{student.rank}</p>
        </div>
      </div>

      {/* 2. GRAPHIQUE DE PROGRESSION & STATS ÉLITE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Courbe de progression (SVG) */}
        <div className="lg:col-span-2 bg-[#0A192F] rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl shadow-[#0A192F]/20">
          <div className="relative z-10">
            <h3 className="text-[#D4AF37] font-black uppercase text-sm tracking-widest mb-10">Progression Trimestrielle</h3>
            <div className="h-48 w-full flex items-end justify-between gap-4">
              {student.monthlyAverages.map((avg, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                  <div 
                    className="w-full bg-gradient-to-t from-[#D4AF37] to-[#f3d066] rounded-t-xl transition-all duration-1000 group-hover:brightness-125"
                    style={{ height: `${(avg / 20) * 100}%` }}
                  ></div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Mois {i+1}</span>
                </div>
              ))}
            </div>
          </div>
          <TrendingUp size={150} className="absolute -right-10 -bottom-10 text-white opacity-5" />
        </div>

        {/* Section Discipline & Assiduité */}
        <div className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-[#0A192F] font-black uppercase text-sm tracking-widest mb-8">Vie Scolaire</h3>
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold text-xs uppercase">Assiduité</span>
                <span className="text-[#0A192F] font-black text-xl">{student.attendance}</span>
              </div>
              <div className="flex justify-between items-center text-green-500">
                <span className="text-gray-500 font-bold text-xs uppercase">Conduite</span>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} />
                  <span className="font-black text-sm uppercase">{student.behavior}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-4">
            <AlertCircle className="text-red-500 shrink-0" size={24} />
            <p className="text-red-900 text-[10px] font-bold uppercase leading-relaxed">
              Aucun incident disciplinaire signalé ce trimestre.
            </p>
          </div>
        </div>

      </div>

      {/* 3. DERNIÈRES ÉVALUATIONS */}
      <div className="bg-white rounded-[40px] p-10 shadow-xl border border-gray-100">
        <h3 className="text-[#0A192F] font-black uppercase text-sm tracking-widest mb-8">Détail des Évaluations</h3>
        <div className="space-y-4">
          {student.recentGrades.map((grade, i) => (
            <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-[#FAFAFA] border border-transparent hover:border-[#D4AF37]/30 transition-all group">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#0A192F] group-hover:bg-[#0A192F] group-hover:text-white transition-all">
                  <ArrowUpRight size={20} />
                </div>
                <div>
                  <h4 className="text-[#0A192F] font-black text-sm uppercase">{grade.subject}</h4>
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{grade.date} • {grade.type}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-[#0A192F]">{grade.score} <span className="text-xs text-gray-400">/ 20</span></span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

// --- SOUS-COMPOSANT ---
const InfoBadge = ({ icon, label, value }: any) => (
  <div className="flex items-center gap-3">
    <div className="text-[#D4AF37]">{icon}</div>
    <div className="flex flex-col">
      <span className="text-[9px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">{label}</span>
      <span className="text-[#0A192F] font-bold text-[12px] uppercase leading-none">{value}</span>
    </div>
  </div>
);