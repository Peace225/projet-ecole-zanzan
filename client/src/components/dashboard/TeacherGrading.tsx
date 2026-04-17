import React, { useState, useMemo } from 'react';
import { Save, User, Calculator, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

// Structure des données initiales
const initialStudents = [
  { id: '001', name: 'Kouassi Marc', exam: 14, quiz: 12, project: 15 },
  { id: '002', name: 'Touré Fatou', exam: 18, quiz: 16, project: 19 },
  { id: '003', name: 'Bakayoko Ibrahim', exam: 9, quiz: 11, project: 8 },
  { id: '004', name: 'N\'dri Amenan', exam: 15, quiz: 14, project: 16 },
  { id: '005', name: 'Soro Jean', exam: 11, quiz: 10, project: 12 },
];

export const TeacherGrading: React.FC = () => {
  const [students, setStudents] = useState(initialStudents);

  // LOGIQUE : Calcul des moyennes individuelles
  // Formule utilisée : $$Moyenne = \frac{(Examen \times 2) + Quiz + Projet}{4}$$
  const studentsWithAverages = useMemo(() => {
    return students.map(s => ({
      ...s,
      average: parseFloat(((s.exam * 2 + s.quiz + s.project) / 4).toFixed(2))
    }));
  }, [students]);

  // LOGIQUE : Calcul de la moyenne de classe
  const classAverage = useMemo(() => {
    const total = studentsWithAverages.reduce((acc, s) => acc + s.average, 0);
    return (total / studentsWithAverages.length).toFixed(2);
  }, [studentsWithAverages]);

  // Gestion de la modification des notes
  const handleGradeChange = (id: string, field: string, value: string) => {
    const numValue = Math.min(20, Math.max(0, parseFloat(value) || 0));
    setStudents(prev => prev.map(s => s.id === id ? { ...s, [field]: numValue } : s));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. RÉSUMÉ DE LA CLASSE (Calculé en temps réel) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2 bg-[#0A192F] p-8 rounded-[32px] text-white flex justify-between items-center shadow-2xl shadow-[#0A192F]/20 relative overflow-hidden">
            <div className="relative z-10">
                <p className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.2em] mb-2">Moyenne de Classe</p>
                <h3 className="text-6xl font-black tracking-tighter">{classAverage} <span className="text-xl text-gray-400">/ 20</span></h3>
                <p className="text-gray-400 text-xs mt-4 font-medium italic">Calculé sur 3ème A • Mathématiques</p>
            </div>
            <Calculator size={100} className="absolute -right-4 -bottom-4 text-white opacity-5" />
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-center">
                <TrendingUp className="text-green-500 mx-auto mb-2" size={24} />
                <span className="text-[10px] font-black uppercase text-gray-400">Progression</span>
                <p className="text-lg font-bold">+1.2</p>
            </div>
        </div>
        
        <StatSmall label="Meilleure Note" value="18.25" color="text-green-500" />
        <StatSmall label="Élèves à risque" value="01" color="text-red-500" />
      </div>

      {/* 2. TABLEAU DE SAISIE XXL */}
      <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
          <div className="flex items-center gap-4">
            <div className="bg-[#0A192F] p-2 rounded-lg text-[#D4AF37]"><User size={18}/></div>
            <h3 className="text-[#0A192F] font-black uppercase text-sm tracking-widest">Registre des notes - Trimestre 2</h3>
          </div>
          <button className="bg-[#D4AF37] text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#0A192F] transition-all flex items-center gap-2 shadow-lg shadow-[#D4AF37]/20">
            <Save size={14} /> Publier & Notifier
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 border-b border-gray-50">
                <th className="px-10 py-6">Élève (Matricule)</th>
                <th className="px-6 py-6 text-center">Examen (Coeff 2)</th>
                <th className="px-6 py-6 text-center">Interrogation</th>
                <th className="px-6 py-6 text-center">Projet</th>
                <th className="px-10 py-6 text-right">Moyenne / Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {studentsWithAverages.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-10 py-6">
                    <p className="text-[#0A192F] font-bold text-sm">{s.name}</p>
                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">MAT-{s.id}</p>
                  </td>
                  
                  {/* Inputs de saisie */}
                  <GradeInput value={s.exam} onChange={(val) => handleGradeChange(s.id, 'exam', val)} />
                  <GradeInput value={s.quiz} onChange={(val) => handleGradeChange(s.id, 'quiz', val)} />
                  <GradeInput value={s.project} onChange={(val) => handleGradeChange(s.id, 'project', val)} />

                  <td className="px-10 py-6 text-right">
                    <div className="flex flex-col items-end">
                      <span className={`text-xl font-black ${s.average >= 12 ? 'text-[#0A192F]' : s.average >= 10 ? 'text-[#D4AF37]' : 'text-red-500'}`}>
                        {s.average}
                      </span>
                      <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-tighter mt-1">
                        {s.average >= 12 ? (
                          <><CheckCircle2 size={10} className="text-green-500" /> Excellent</>
                        ) : s.average >= 10 ? (
                          <><Clock size={10} className="text-[#D4AF37]" /> Moyen</>
                        ) : (
                          <><AlertTriangle size={10} className="text-red-500" /> Insuffisant</>
                        )}
                      </span>
                    </div>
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

// --- SOUS-COMPOSANTS ---

const GradeInput = ({ value, onChange }: any) => (
  <td className="px-6 py-6 text-center">
    <input 
      type="number" 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-20 px-4 py-3 bg-gray-50 border border-transparent rounded-xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/5 transition-all font-bold text-[#0A192F] text-center"
      min="0"
      max="20"
      step="0.25"
    />
  </td>
);

const StatSmall = ({ label, value, color }: any) => (
  <div className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-100 flex flex-col justify-center">
    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">{label}</p>
    <span className={`text-4xl font-black ${color}`}>{value}</span>
  </div>
);