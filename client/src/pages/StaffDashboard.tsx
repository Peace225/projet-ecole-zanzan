import React, { useState } from 'react';
import { Menu } from 'lucide-react';

// 1. IMPORTATION DES COMPOSANTS DE STRUCTURE
import { Sidebar } from '../components/dashboard/Sidebar';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';

// 2. IMPORTATION DES MODULES MÉTIERS (Assure-toi de les avoir créés dans src/components/dashboard/)
// Si tu ne les as pas encore isolés en fichiers, tu peux les laisser dans ce fichier pour l'instant
import { AdminStaffControl } from '../components/dashboard/AdminStaffControl';
import { TeacherGrading } from '../components/dashboard/TeacherGrading';
import { ParentNotifications } from '../components/dashboard/ParentNotifications';
import { StudentProfile } from '../components/dashboard/StudentProfile';

// --- PETIT COMPOSANT TEMPORAIRE POUR L'OVERVIEW ---
const AdminOverview = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-100">
      <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Total Élèves</p>
      <span className="text-[#0A192F] text-4xl font-black">1,240</span>
    </div>
    <div className="bg-white p-8 rounded-[32px] shadow-xl border border-gray-100">
      <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Moyenne Campus</p>
      <span className="text-[#0A192F] text-4xl font-black">14.5</span>
    </div>
    <div className="bg-[#D4AF37] p-8 rounded-[32px] shadow-xl text-white">
      <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-2">Alertes Direction</p>
      <span className="text-white text-4xl font-black">03</span>
    </div>
  </div>
);

export const StaffDashboard: React.FC = () => {
  // --- ÉTATS DE NAVIGATION ET RÔLES ---
  const [role, setRole] = useState<'admin' | 'teacher' | 'parent'>('admin');
  const [userName, setUserName] = useState('M. Touré Ibrahim');
  const [activeTab, setActiveTab] = useState('overview');
  
  // État pour le menu mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] overflow-hidden">
      
      {/* 1. SIDEBAR (Avec gestion du mobile) */}
      <Sidebar 
        role={role} 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsSidebarOpen(false); // Ferme la sidebar sur mobile après un clic
        }} 
        // @ts-ignore (Si tu n'as pas encore ajouté ces props dans ton Sidebar.tsx)
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* OVERLAY MOBILE : Ferme la sidebar en cliquant à côté */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-[#0A192F]/60 backdrop-blur-sm z-[90] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* 2. ZONE DE CONTENU DROITE */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* HEADER INTERNE */}
        <DashboardHeader 
          role={role === 'admin' ? 'Direction Générale' : role === 'teacher' ? 'Corps Enseignant' : 'Espace Parent'} 
          userName={userName} 
        />

        {/* CONTENU DYNAMIQUE SCROLLABLE */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto relative">
          
          {/* BOUTON FLOTTANT MOBILE (Pour ouvrir la sidebar) */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden fixed bottom-6 right-6 z-[100] bg-[#D4AF37] text-white p-4 rounded-2xl shadow-2xl active:scale-90 transition-transform"
          >
            <Menu size={24} />
          </button>

          {/* Titre de section dynamique */}
          <div className="mb-10">
            <h2 className="text-[#0A192F] font-black text-2xl md:text-3xl uppercase tracking-tighter">
              {activeTab === 'overview' && "Vue d'ensemble"}
              {activeTab === 'staff' && "Contrôle des Enseignants"}
              {activeTab === 'grades' && "Gestion des Notes"}
              {activeTab === 'notifs' && "Centre de Notifications"}
              {activeTab === 'bulletin' && "Profil de l'élève"}
            </h2>
            <div className="w-12 h-1 bg-[#D4AF37] mt-3"></div>
          </div>

          {/* Rendu des modules selon l'onglet actif et le rôle */}
          <div className="animate-in fade-in duration-500">
            
            {/* VUE DIRECTION */}
            {role === 'admin' && (
              <>
                {activeTab === 'overview' && <AdminOverview />}
                {activeTab === 'staff' && <AdminStaffControl />}
              </>
            )}

            {/* VUE ENSEIGNANT */}
            {role === 'teacher' && (
              <>
                {activeTab === 'overview' && <AdminOverview />}
                {activeTab === 'grades' && <TeacherGrading />}
              </>
            )}

            {/* VUE PARENT */}
            {role === 'parent' && (
              <>
                {activeTab === 'overview' && <AdminOverview />}
                {activeTab === 'notifs' && <ParentNotifications />}
                {activeTab === 'bulletin' && <StudentProfile />}
              </>
            )}

          </div>

        </main>
      </div>
    </div>
  );
};