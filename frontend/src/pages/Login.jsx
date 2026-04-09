import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import api from "../api/api";
import { Lock, User, ShieldCheck, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Toaster, toast } from "sonner";

const Login = () => {
  const [voterId, setVoterId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { voterId, password });
      login(res.data.user, res.data.token);
      toast.success("Identity Verified Successfully");
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-transparent relative overflow-hidden">
      <Toaster position="top-center" richColors />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-tn-maroon/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-tn-green/5 rounded-full blur-3xl"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative glass-card w-full max-w-[440px] p-10 rounded-[2.5rem] overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 tn-gradient"></div>
        
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="inline-block p-4 bg-red-50 rounded-3xl mb-6 relative"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/81/TamilNationalEmblem.png" alt="TN Logo" className="h-20 mx-auto" />
            <div className="absolute -bottom-2 -right-2 bg-tn-green text-white p-1.5 rounded-full border-4 border-white shadow-sm">
                <ShieldCheck size={16} />
            </div>
          </motion.div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">{t.loginTitle}</h2>
          <p className="text-slate-500 font-medium">Please enter your credentials to access the voting portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Voter Identification</label>
            <div className="relative group">
              <User className="absolute left-4 top-4 text-slate-400 group-focus-within:text-tn-maroon transition-colors" size={20} />
              <input
                type="text"
                placeholder="EPIC Number / Voter ID"
                className="input-field pl-12"
                value={voterId}
                onChange={(e) => setVoterId(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-4 text-slate-400 group-focus-within:text-tn-maroon transition-colors" size={20} />
              <input
                type="password"
                placeholder="••••••••"
                className="input-field pl-12"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center space-x-2 group shadow-xl shadow-red-900/10"
          >
            {loading ? (
               <div className="animate-spin rounded-full h-6 w-6 border-3 border-white/30 border-t-white"></div>
            ) : (
              <>
                <span>Secure Sign In</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-medium text-sm">
            {t.signupTitle}?
          </p>
          <Link to="/signup" className="inline-block mt-3 px-6 py-2 bg-slate-50 text-tn-maroon rounded-xl font-bold hover:bg-red-50 transition-colors border border-transparent hover:border-red-100">
            {t.register}
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
