import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] font-sans">
      
      {/* Navigation Principale (Présente sur toutes les pages publiques) */}
      <Header />
      
      {/* Zone de contenu dynamique */}
      <main className="flex-1 flex flex-col w-full">
        {/* C'est ici que React Router va automatiquement injecter le contenu de tes pages (Home, Pedagogie, etc.) */}
        <Outlet />
      </main>

      {/* Pied de page institutionnel */}
      <Footer />
      
    </div>
  );
};