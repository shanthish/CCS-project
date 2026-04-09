import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { CheckCircle, ArrowRight, ShieldCheck, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Success = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-tn-green rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-tn-maroon rounded-full blur-[150px]"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="glass-card max-w-2xl w-full p-16 rounded-[4rem] text-center relative overflow-hidden group shadow-2xl"
      >
        <div className="absolute top-0 left-0 w-full h-3 tn-gradient"></div>
        
        <motion.div
          initial={{ rotate: -45, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 12 }}
          className="bg-green-50 w-32 h-32 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-tn-green shadow-inner border-2 border-green-100/50"
        >
          <CheckCircle size={64} strokeWidth={2.5} />
        </motion.div>
        
        <div className="space-y-4 mb-12">
            <h2 className="text-5xl font-black text-slate-800 tracking-tight leading-tight">
               {t.success}
            </h2>
            <div className="flex items-center justify-center space-x-2 text-tn-maroon font-black uppercase tracking-[0.3em] text-xs">
               <ShieldCheck size={16} />
               <span>Encrypted Secure Transmission</span>
            </div>
            <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-md mx-auto pt-4">
              {t.successMsg}. Your digital footprint has been anonymized for privacy.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
           <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Transaction ID</p>
              <p className="font-mono text-xs font-bold text-slate-600 truncate">VOTE-TXN-{(Math.random()*1000000).toFixed(0)}-TN</p>
           </div>
           <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
              <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Network Status</p>
              <div className="flex items-center justify-center space-x-2">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                 <p className="font-bold text-xs text-slate-600">Blockchain Finalized</p>
              </div>
           </div>
        </div>

        <Link 
          to="/"
          className="btn-primary py-5 px-10 text-xl flex items-center justify-center space-x-4 w-full group overflow-hidden"
        >
          <span className="relative z-10 transition-transform group-hover:-translate-x-1">Finalize Session</span>
          <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform" />
          <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
        </Link>
        
        <p className="mt-8 text-slate-400 font-bold text-xs flex items-center justify-center space-x-2">
           <span>Created with</span>
           <Heart size={14} className="text-red-400 fill-red-400" />
           <span>for the People of Tamil Nadu</span>
        </p>
      </motion.div>
    </div>
  );
};

export default Success;
