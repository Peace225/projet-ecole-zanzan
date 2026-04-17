import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, ArrowRight, Fingerprint } from 'lucide-react';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'student' | 'staff'>('student');

  return (
    <div className="min-h-[calc(100vh-110px)] w-full flex items-center justify-center bg-[#FAFAFA] py-20 px-6">
      
      {/* Container Principal XXL */}
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
        
        {/* COLONNE GAUCHE : Branding & Design Immersif */}
        <div className="relative hidden lg:flex flex-col justify-between p-16 bg-[#0A192F] overflow-hidden">
          {/* Cercles de lumière décoratifs */}
          <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-[#D4AF37]/10 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-60 h-60 bg-blue-500/10 blur-[80px] rounded-full"></div>

          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-4 mb-16">
              <div className="bg-[#D4AF37] text-white w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl">
                CPZ
              </div>
              <span className="text-white font-black uppercase tracking-tighter text-lg">Zanzan Digital</span>
            </Link>

            <h1 className="text-white font-black text-5xl uppercase tracking-tighter leading-tight mb-6">
              Votre portail vers <br/>
              <span className="text-[#D4AF37]">l'excellence.</span>
            </h1>
            <p className="text-gray-400 text-lg font-medium max-w-sm">
              Accédez à vos cours, vos notes et gérez vos missions administratives en un seul clic.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-6">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center gap-4">
              <ShieldCheck className="text-[#D4AF37]" size={32} />
              <div className="text-xs uppercase font-bold tracking-widest text-white/60">
                Environnement <br/> <span className="text-white">Sécurisé SSL 256-bit</span>
              </div>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : Le Formulaire de Connexion */}
        <div className="p-10 md:p-20 flex flex-col justify-center">
          <div className="mb-12">
            <h2 className="text-[#0A192F] font-black text-3xl uppercase tracking-tighter mb-4">Se Connecter</h2>
            <p className="text-gray-500 font-medium">Choisissez votre profil pour continuer</p>
          </div>

          {/* SÉLECTEUR DE RÔLE (Design Onglets) */}
          <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-10">
            <button 
              onClick={() => setRole('student')}
              className={`flex-1 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${role === 'student' ? 'bg-white text-[#0A192F] shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
            >
              Élève / Parent
            </button>
            <button 
              onClick={() => setRole('staff')}
              className={`flex-1 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${role === 'staff' ? 'bg-white text-[#0A192F] shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
            >
              Personnel (Hub)
            </button>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Champ Email */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-[#0A192F]">Identifiant / Email</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  type="email" 
                  placeholder="nom.prenom@zanzan.ci"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/5 transition-all font-medium text-[#0A192F]"
                />
              </div>
            </div>

            {/* Champ Mot de passe */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-black uppercase tracking-widest text-[#0A192F]">Mot de passe</label>
                <Link to="/forgot-password" size={14} className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest hover:underline">Oublié ?</Link>
              </div>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full pl-14 pr-14 py-5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:bg-white focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/5 transition-all font-medium text-[#0A192F]"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0A192F]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Bouton de Connexion */}
            <button 
              type="submit"
              className="w-full group bg-[#0A192F] text-white py-5 rounded-2xl font-black text-[13px] tracking-[0.2em] uppercase shadow-xl shadow-[#0A192F]/20 hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-3 mt-8"
            >
              Se Connecter <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Footer du formulaire */}
          <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm font-medium">
              Besoin d'aide pour vos identifiants ? <br/>
              <Link to="/contact" className="text-[#0A192F] font-bold hover:text-[#D4AF37] transition-colors">Contactez le secrétariat</Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;