import React from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { LogOut, Globe, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { t, toggleLang, lang } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          onClick={() => navigate("/")}
          className="flex items-center space-x-4 cursor-pointer"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-tn-maroon/20 blur-sm rounded-full"></div>
            <div className="relative bg-white p-1.5 rounded-full shadow-sm border border-slate-100">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/8/81/TamilNationalEmblem.png" 
                alt="TN Logo" 
                className="h-10 w-10 object-contain" 
              />
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-extrabold text-slate-800 leading-none">
              {lang === 'en' ? 'Tamil Nadu' : 'தமிழ்நாடு'}
            </h1>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-tn-maroon">
              {lang === 'en' ? 'Secure E-Voting System' : 'பாதுகாப்பான மின்-வாக்குப்பதிவு'}
            </span>
          </div>
        </motion.div>
        
        <div className="flex items-center space-x-4 md:space-x-8">
          <button 
            onClick={toggleLang}
            className="flex items-center space-x-2 text-slate-600 hover:text-tn-maroon font-bold text-sm bg-slate-50 px-4 py-2 rounded-xl transition-all border border-slate-100"
          >
            <Globe size={16} />
            <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
          </button>

          {user ? (
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-1">Authenticated {user.role}</span>
                <span className="text-sm font-bold text-slate-800">{user.name}</span>
              </div>
              
              <button 
                onClick={handleLogout}
                className="bg-tn-maroon text-white p-2.5 md:px-5 md:py-2.5 rounded-2xl font-bold flex items-center space-x-2 hover:bg-red-900 transition-all shadow-lg shadow-red-900/10 active:scale-95"
              >
                <LogOut size={18} />
                <span className="hidden md:inline">{t.logout}</span>
              </button>
            </div>
          ) : (
             <div className="flex items-center space-x-2 text-tn-maroon font-bold bg-red-50 px-4 py-2 rounded-xl border border-red-100">
                <ShieldCheck size={18} />
                <span className="text-sm">Secure Access</span>
             </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
