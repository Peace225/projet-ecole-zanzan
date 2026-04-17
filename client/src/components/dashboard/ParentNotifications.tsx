import React from 'react';
import { Bell, BookOpen, Clock, AlertTriangle, FileText, ChevronRight } from 'lucide-react';

// 1. DÉFINIR L'ICÔNE EN PREMIER (Pour éviter l'erreur d'initialisation)
const CalendarIcon = ({ className, size }: { className: string, size: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

// 2. LE TABLEAU DE DONNÉES
const notifications = [
  {
    id: 1,
    type: 'grade',
    title: 'Nouvelle note disponible',
    student: 'Koné Ibrahim',
    subject: 'Mathématiques',
    score: '16/20',
    time: 'Il y a 15 minutes',
    status: 'unread',
    icon: <BookOpen className="text-[#D4AF37]" size={20} />
  },
  {
    id: 2,
    type: 'attendance',
    title: 'Absence signalée',
    student: 'Koné Ibrahim',
    subject: 'EPS',
    time: 'Ce matin à 08:30',
    status: 'read',
    icon: <AlertTriangle className="text-red-500" size={20} />
  },
  {
    id: 3,
    type: 'info',
    title: 'Réunion Parents-Professeurs',
    message: 'La réunion trimestrielle aura lieu ce samedi à 10h00.',
    time: 'Hier',
    status: 'read',
    icon: <CalendarIcon className="text-blue-500" size={20} />
  },
  {
    id: 4,
    type: 'grade',
    title: 'Nouvelle note disponible',
    student: 'Koné Ibrahim',
    subject: 'Anglais',
    score: '14.5/20',
    time: 'Hier',
    status: 'read',
    icon: <BookOpen className="text-[#D4AF37]" size={20} />
  }
];

// 3. LE COMPOSANT PRINCIPAL
export const ParentNotifications: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
      
      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="text-[#0A192F] font-black text-2xl uppercase tracking-tighter">Activités Récentes</h3>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Vous avez 1 nouvelle notification</p>
        </div>
        <button className="text-[10px] font-black uppercase text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1 hover:text-[#0A192F] hover:border-[#0A192F] transition-all">
          Tout marquer comme lu
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`group relative bg-white p-6 rounded-3xl border transition-all duration-300 flex items-center gap-6 ${
              n.status === 'unread' 
                ? 'border-[#D4AF37]/30 shadow-xl shadow-[#D4AF37]/5 bg-[#D4AF37]/5' 
                : 'border-gray-100 hover:shadow-lg'
            }`}
          >
            {n.status === 'unread' && (
              <div className="absolute top-6 right-6 w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-pulse"></div>
            )}

            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
              n.status === 'unread' ? 'bg-white shadow-md' : 'bg-gray-50'
            }`}>
              {n.icon}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h4 className={`font-black uppercase text-xs tracking-widest ${n.status === 'unread' ? 'text-[#0A192F]' : 'text-gray-500'}`}>
                  {n.title}
                </h4>
                <span className="text-[10px] text-gray-400 font-medium">• {n.time}</span>
              </div>
              
              <p className="text-[#0A192F] font-bold text-sm leading-tight">
                {n.type === 'grade' ? (
                  <>
                    <span className="text-[#D4AF37]">{n.student}</span> a obtenu la note de <span className="bg-[#0A192F] text-white px-2 py-0.5 rounded ml-1">{n.score}</span> en {n.subject}.
                  </>
                ) : n.message ? (
                  n.message
                ) : (
                  <>Signalement : {n.student} était absent en cours de {n.subject}.</>
                )}
              </p>
            </div>

            <button className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#0A192F] group-hover:text-white transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-[#0A192F] p-8 rounded-[32px] flex items-center justify-between shadow-2xl shadow-[#0A192F]/20 mt-12 overflow-hidden relative">
        <div className="absolute right-0 top-0 p-4 opacity-5 pointer-events-none">
          <FileText size={120} />
        </div>
        <div className="relative z-10">
          <h4 className="text-white font-black text-xl uppercase tracking-tighter">Bulletin de performance</h4>
          <p className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-widest">Trimestre 2 • Mis à jour le 15/04/2026</p>
        </div>
        <button className="relative z-10 bg-[#D4AF37] text-white px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-[#0A192F] transition-all">
          Télécharger le PDF
        </button>
      </div>

    </div>
  );
};