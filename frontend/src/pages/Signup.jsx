import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import api from "../api/api";
import { Lock, User, UserPlus, ShieldCheck, ChevronRight, Fingerprint } from "lucide-react";
import { motion } from "framer-motion";
import { Toaster, toast } from "sonner";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    voterId: "",
    password: "",
    role: "voter"
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/register", formData);
      login(res.data.user, res.data.token);
      toast.success("Identity Registration Successful");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-transparent relative overflow-hidden">
      <Toaster position="top-center" richColors />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-64 h-64 bg-tn-maroon/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-tn-green/5 rounded-full blur-3xl"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative glass-card w-full max-w-[480px] p-10 rounded-[2.5rem] overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 tn-gradient"></div>
        
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="inline-block p-4 bg-green-50 rounded-3xl mb-6 relative"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/81/TamilNationalEmblem.png" alt="TN Logo" className="h-20 mx-auto" />
            <div className="absolute -bottom-2 -right-2 bg-tn-maroon text-white p-1.5 rounded-full border-4 border-white shadow-sm">
                <UserPlus size={16} />
            </div>
          </motion.div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">{t.signupTitle}</h2>
          <p className="text-slate-500 font-medium">Join the secure electronic voting registry</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Citizenship Name</label>
            <div className="relative group">
              <UserPlus className="absolute left-4 top-4 text-slate-400 group-focus-within:text-tn-maroon transition-colors" size={20} />
              <input
                type="text"
                placeholder="Full Legal Name"
                className="input-field pl-12"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Voter ID (EPIC)</label>
            <div className="relative group">
              <Fingerprint className="absolute left-4 top-4 text-slate-400 group-focus-within:text-tn-maroon transition-colors" size={20} />
              <input
                type="text"
                placeholder="ABC1234567"
                className="input-field pl-12"
                value={formData.voterId}
                onChange={(e) => setFormData({...formData, voterId: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Credentials</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-4 text-slate-400 group-focus-within:text-tn-maroon transition-colors" size={20} />
              <input
                type="password"
                placeholder="Create Secure Password"
                className="input-field pl-12"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="py-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 block mb-3">Portal Access Role</label>
            <div className="flex space-x-3">
              {["voter", "admin"].map((role) => (
                <label key={role} className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl cursor-pointer border-2 transition-all ${
                  formData.role === role ? 'border-tn-maroon bg-red-50 text-tn-maroon' : 'border-slate-100 bg-slate-50 text-slate-400 opacity-60'
                }`}>
                  <input 
                    type="radio" 
                    value={role} 
                    checked={formData.role === role} 
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    className="hidden"
                  />
                  <ShieldCheck size={18} className={formData.role === role ? 'text-tn-maroon' : 'text-slate-300'} />
                  <span className="font-black uppercase text-xs tracking-wider">{role}</span>
                </label>
              ))}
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
                <span>Complete Registration</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-medium text-sm">
            Already registered on the portal?
          </p>
          <Link to="/login" className="inline-block mt-3 px-6 py-2 bg-slate-50 text-tn-maroon rounded-xl font-bold hover:bg-red-50 transition-colors border border-transparent hover:border-red-100">
            {t.login}
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
