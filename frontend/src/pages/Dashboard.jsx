import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import api from "../api/api";
import { CheckCircle, Clock, ShieldCheck, Zap, AlertTriangle, Fingerprint } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster, toast } from "sonner";

const Dashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [votingLoader, setVotingLoader] = useState(false);
  const { user, setUser } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/candidates");
        setCandidates(res.data);
      } catch (err) {
        toast.error("Failed to load political data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleVoteClick = (candidate) => {
    setSelectedCandidate(candidate);
    setShowConfirm(true);
  };

  const confirmVote = async () => {
    setVotingLoader(true);
    try {
      await api.post("/vote", { candidateId: selectedCandidate._id });
      toast.success("Security Authentication Finalized. Vote Encrypted.");
      setUser({ ...user, hasVoted: true });
      navigate("/success");
    } catch (err) {
      toast.error(err.response?.data?.message || "Encryption failure during transmission");
    } finally {
      setVotingLoader(false);
      setShowConfirm(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col justify-center items-center min-h-[70vh] space-y-6">
      <div className="relative">
        <div className="absolute inset-0 bg-tn-maroon/20 blur-xl rounded-full animate-pulse"></div>
        <div className="relative animate-spin rounded-full h-16 w-16 border-4 border-slate-100 border-t-tn-maroon"></div>
      </div>
      <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-xs">Initializing Secure Environment</p>
    </div>
  );

  if (user?.hasVoted) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-12 rounded-[3rem] border-2 border-green-100"
        >
          <div className="bg-green-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600 shadow-inner">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-4xl font-black text-slate-800 mb-6 leading-tight">{t.success}</h2>
          <p className="text-lg text-slate-500 mb-10 max-w-md mx-auto">{t.successMsg}</p>
          
          <div className="inline-flex items-center space-x-3 bg-slate-50 px-8 py-4 rounded-3xl text-slate-400 font-bold border border-slate-100 italic">
            <ShieldCheck size={20} className="text-green-500" />
            <span>Identity Token Redesignated: Vote Cast</span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <Toaster position="top-center" richColors />
      
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="text-xs font-black uppercase tracking-[0.4em] text-tn-maroon mb-4 block">Official Ballot 2024</span>
          <h2 className="text-5xl font-black text-slate-800 tracking-tight">{t.candidates}</h2>
          <div className="h-2 w-24 bg-tn-green mt-4 rounded-full opacity-30"></div>
        </div>
        <div className="flex items-center space-x-4 bg-white px-6 py-4 rounded-[2rem] shadow-sm border border-slate-100">
           <div className="bg-red-50 p-2 rounded-xl text-tn-maroon">
              <Clock size={20} />
           </div>
           <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Countdown to Closing</p>
              <p className="font-black text-slate-700">04h : 22m : 15s</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {candidates.map((candidate, idx) => (
          <motion.div
            key={candidate._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group glass-card p-2 rounded-[2.5rem] relative"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-slate-100 blur-lg rounded-full group-hover:bg-tn-maroon/10 transition-colors"></div>
                  <div className="relative h-20 w-20 rounded-full bg-white overflow-hidden shadow-inner flex items-center justify-center p-3 border border-slate-50 transition-transform group-hover:scale-110 duration-500">
                    <img src={candidate.symbol} alt={candidate.party} className="h-full w-full object-contain" />
                  </div>
                </div>
                <div className={`px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                  candidate.party === 'DMK' ? 'bg-red-50 text-red-700 border border-red-100' :
                  candidate.party === 'AIADMK' ? 'bg-green-50 text-green-700 border border-green-100' :
                  candidate.party === 'BJP' ? 'bg-orange-50 text-orange-700 border border-orange-100' :
                  'bg-blue-50 text-blue-700 border border-blue-100'
                }`}>
                  {candidate.party}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-black text-slate-800 mb-1 group-hover:text-tn-maroon transition-colors">{candidate.name}</h3>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">{candidate.party}</p>
              </div>
              
              <button
                onClick={() => handleVoteClick(candidate)}
                className="w-full bg-slate-900 text-white group-hover:bg-tn-maroon py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-black/5 group-hover:shadow-red-900/20 active:scale-95"
              >
                <Zap size={18} className="text-yellow-400 group-hover:fill-yellow-400" />
                <span>{t.vote}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showConfirm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50, rotateX: 20 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, y: 50, rotateX: 20 }}
              className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 w-full h-3 tn-gradient"></div>
              
              <div className="text-center">
                <div className="bg-red-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-tn-maroon shadow-sm border border-red-100">
                  <Fingerprint size={40} />
                </div>
                <h3 className="text-3xl font-black text-slate-800 mb-2">{t.confirmVote}</h3>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                   By confirming, you are electronically signing your ballot. This action is <span className="text-tn-maroon font-bold underline">permanent</span> and cannot be undone.
                </p>
                
                <div className="bg-slate-50 p-8 rounded-[2.5rem] mb-10 flex items-center space-x-6 text-left border border-slate-100 relative overflow-hidden group">
                   <div className="absolute -right-4 -bottom-4 opacity-[0.03] rotate-12 transition-transform group-hover:scale-125">
                      <ShieldCheck size={160} />
                   </div>
                   <div className="relative h-20 w-20 rounded-3xl bg-white shadow-sm flex items-center justify-center p-3 border border-slate-100">
                      <img src={selectedCandidate?.symbol} alt="" className="h-full w-full object-contain" />
                   </div>
                   <div className="relative">
                      <p className="text-[10px] font-black uppercase text-tn-maroon tracking-[0.2em] mb-1">Selected Nominee</p>
                      <p className="font-black text-2xl text-slate-800">{selectedCandidate?.name}</p>
                      <p className="text-tn-green font-bold text-sm">{selectedCandidate?.party}</p>
                   </div>
                </div>

                <div className="flex space-x-4">
                  <button 
                    onClick={() => setShowConfirm(false)}
                    className="flex-1 px-8 py-4 rounded-2xl bg-white text-slate-500 font-bold border-2 border-slate-100 hover:bg-slate-50 transition-all active:scale-95"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmVote}
                    disabled={votingLoader}
                    className="flex-1 btn-primary py-4 rounded-2xl flex items-center justify-center active:scale-95"
                  >
                    {votingLoader ? (
                      <div className="animate-spin rounded-full h-6 w-6 border-3 border-white/30 border-t-white"></div>
                    ) : (
                      <span className="flex items-center space-x-2">
                         <ShieldCheck size={20} />
                         <span>Cast Secure Vote</span>
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
