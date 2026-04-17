import React from 'react';
import { 
  LayoutDashboard, Users, TrendingUp, 
  ClipboardList, Bell, LogOut, ShieldAlert 
} from 'lucide-react';

// Définition des types pour les rôles et les onglets
type Role = 'admin' | 'teacher' | 'parent';

interface SidebarProps {
  role: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab }) => {
  return (
    <aside className="w-80 bg-[#0A192F] text-white flex flex-col p-8 sticky top-0 h-screen">
      
      {/* 1. BRANDING DU HUB */}
      <div className="flex items-center gap-4 mb-12">
        <div className="bg-[#D4AF37] text-white w-10 h-10 rounded-lg flex items-center justify-center font-black shadow-lg shadow-[#D4AF37]/20">
          CPZ
        </div>
        <div className="flex flex-col">
          <span className="font-black uppercase tracking-tighter text-sm leading-none">Central Hub</span>
          <span className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-[0.2em] mt-1">Espace {role}</span>
        </div>
      </div>

      {/* 2. NAVIGATION DYNAMIQUE SELON LE RÔLE */}
      <nav className="flex-1 space-y-2">
        
        {/* Liens Communs */}
        <SidebarLink 
          icon={<LayoutDashboard size={20}/>} 
          label="Vue d'ensemble" 
          active={activeTab === 'overview'} 
          onClick={() => setActiveTab('overview')} 
        />

        {/* Liens Spécifiques : DIRECTION */}
        {role === 'admin' && (
          <>
            <SidebarLink 
              icon={<Users size={20}/>} 
              label="Contrôle Staff" 
              active={activeTab === 'staff'} 
              onClick={() => setActiveTab('staff')} 
            />
            <SidebarLink 
              icon={<TrendingUp size={20}/>} 
              label="Rapports Globaux" 
              active={activeTab === 'reports'} 
              onClick={() => setActiveTab('reports')} 
            />
            <SidebarLink 
              icon={<ShieldAlert size={20}/>} 
              label="Sécurité & Logs" 
              active={activeTab === 'security'} 
              onClick={() => setActiveTab('security')} 
            />
          </>
        )}

        {/* Liens Spécifiques : ENSEIGNANTS */}
        {role === 'teacher' && (
          <>
            <SidebarLink 
              icon={<ClipboardList size={20}/>} 
              label="Saisie des Notes" 
              active={activeTab === 'grades'} 
              onClick={() => setActiveTab('grades')} 
            />
            <SidebarLink 
              icon={<Users size={20}/>} 
              label="Mes Classes" 
              active={activeTab === 'classes'} 
              onClick={() => setActiveTab('classes')} 
            />
          </>
        )}

        {/* Liens Spécifiques : PARENTS */}
        {role === 'parent' && (
          <>
            <SidebarLink 
              icon={<Bell size={20}/>} 
              label="Notifications" 
              active={activeTab === 'notifs'} 
              onClick={() => setActiveTab('notifs')} 
            />
            <SidebarLink 
              icon={<TrendingUp size={20}/>} 
              label="Bulletin Scolaire" 
              active={activeTab === 'bulletin'} 
              onClick={() => setActiveTab('bulletin')} 
            />
          </>
        )}
      </nav>

      {/* 3. FOOTER DE LA SIDEBAR */}
      <div className="pt-8 border-t border-white/10">
        <button className="w-full flex items-center gap-4 text-gray-400 hover:text-white transition-colors uppercase font-bold text-[10px] tracking-widest group">
          <div className="bg-white/5 p-2 rounded-lg group-hover:bg-red-500/20 group-hover:text-red-500 transition-all">
            <LogOut size={18} />
          </div>
          Déconnexion
        </button>
      </div>

    </aside>
  );
};

// --- SOUS-COMPOSANT INTERNE : SidebarLink ---
interface SidebarLinkProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold text-[11px] uppercase tracking-widest transition-all ${
      active 
        ? 'bg-[#D4AF37] text-white shadow-lg shadow-[#D4AF37]/20' 
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);