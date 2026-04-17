import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// 1. On importe TON MainLayout (qui contient déjà Header, Outlet et Footer)
import { MainLayout } from './components/layout/MainLayout';

// Pages
import Home from './pages/Home';
import { StaffDashboard } from './pages/StaffDashboard';
import Contact from './pages/Contact';
import Vision from './pages/Vision';
import Staff from './pages/Staff';
import Infrastructures from './pages/Infrastructures';
import Primaire from './pages/Primaire';
import InfosPratiques from './pages/InfosPratiques';
import Langues from './pages/Langues';
import InscriptionEnLigne from './pages/InscriptionEnLigne';
import InscriptionSurPlace from './pages/InscriptionSurPlace';
import ReglementFinancier from './pages/ReglementFinancier';
import Login from './pages/Login';

// ---------------------------------------------------------
// LAYOUT PRIVÉ (Pour le Staff Dashboard)
// ---------------------------------------------------------
const ProtectedLayout: React.FC = () => {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#FAFAFA]">
        <p className="font-sans text-[#0A192F] font-semibold tracking-widest uppercase text-sm animate-pulse">
          Chargement de l'environnement sécurisé...
        </p>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* C'est ici que s'affichera le StaffDashboard, SANS le header/footer de l'école */}
      <Outlet />
    </div>
  );
};

// ---------------------------------------------------------
// ROUTEUR PRINCIPAL
// ---------------------------------------------------------
const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          
          {/* --- ROUTES PUBLIQUES (Avec Header et Footer) --- */}
          {/* On utilise MainLayout comme enveloppe */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/infrastructures" element={<Infrastructures />} />
            <Route path="/enseignement/maternelle" element={<Primaire />} />
            <Route path="/enseignement/elementaire" element={<Primaire />} />
            <Route path="/enseignement/projet-ecole" element={<Primaire />} />
            <Route path="/enseignement/college" element={<InfosPratiques />} />
            <Route path="/enseignement/lycee" element={<InfosPratiques />} />
            <Route path="/enseignement/projet-etablissement" element={<InfosPratiques />} />
            <Route path="/enseignement/langues" element={<Langues />} />
            <Route path="/inscription/en-ligne" element={<InscriptionEnLigne />} />
            <Route path="/inscription/sur-place" element={<InscriptionSurPlace />} />
            <Route path="/inscription/reglement" element={<ReglementFinancier />} />
            <Route path="/login" element={<Login />} />
            {/* Ajoute tes futures pages publiques ici : */}
            {/* <Route path="/pedagogie" element={<Pedagogie />} /> */}
            {/* <Route path="/admissions" element={<Admissions />} /> */}
            {/* <Route path="/contact" element={<Contact />} /> */}
          </Route>

          {/* --- ROUTES PRIVÉES (Sans Header/Footer public, pour l'administration) --- */}
          <Route element={<ProtectedLayout />}>
            <Route path="/hub" element={<StaffDashboard />} />
            {/* Ajoute tes futures sous-pages du Hub ici */}
          </Route>

          {/* --- Redirection 404 --- */}
          <Route path="*" element={<Navigate to="/" replace />} />
          
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;