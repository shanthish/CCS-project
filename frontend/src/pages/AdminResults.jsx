import React, { useState, useEffect } from "react";
import api from "../api/api";
import { useLanguage } from "../context/LanguageContext";
import { Bar, Pie } from "react-chartjs-2";
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement 
} from "chart.js";
import { Users, Vote, TrendingUp, ShieldCheck, Activity, Award } from "lucide-react";
import { motion } from "framer-motion";

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement
);

const AdminResults = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get("/admin/results");
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) return (
    <div className="flex flex-col justify-center items-center h-[70vh] space-y-6">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 bg-tn-maroon/20 blur-xl rounded-full animate-pulse"></div>
        <div className="animate-spin rounded-full h-full w-full border-4 border-slate-100 border-t-tn-maroon"></div>
      </div>
      <p className="font-black text-[10px] text-slate-400 uppercase tracking-[0.4em]">Aggregating Encrypted Data</p>
    </div>
  );

  const chartData = {
    labels: data.candidates.map(c => c.party),
    datasets: [
      {
        label: "Votes",
        data: data.candidates.map(c => c.voteCount),
        backgroundColor: [
          "rgba(128, 0, 0, 0.8)",
          "rgba(34, 139, 34, 0.8)",
          "rgba(255, 165, 0, 0.8)",
          "rgba(0, 102, 204, 0.8)",
        ],
        borderColor: [
          "#800000",
          "#228B22",
          "#FFA500",
          "#0066CC",
        ],
        borderWidth: 2,
        borderRadius: 12,
        hoverOffset: 20
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        padding: 16,
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleFont: { size: 14, weight: "bold" },
        bodyFont: { size: 13 },
        cornerRadius: 12,
        displayColors: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(241, 245, 249, 1)", drawBorder: false },
        ticks: { font: { weight: "bold", family: "Outfit" }, color: "#64748b" }
      },
      x: {
        grid: { display: false },
        ticks: { font: { weight: "bold", family: "Outfit" }, color: "#64748b" }
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-1 bg-tn-maroon rounded-full"></div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-tn-maroon">Command Center</span>
           </div>
           <h2 className="text-5xl font-black text-slate-800 tracking-tight">{t.results}</h2>
        </div>
        
        <div className="flex items-center space-x-4">
           <div className="bg-green-50 text-green-700 px-5 py-3 rounded-2xl flex items-center space-x-3 border border-green-100 shadow-sm">
              <Activity size={20} className="animate-pulse" />
              <span className="font-bold text-sm">Live Feed Active</span>
           </div>
           <div className="bg-slate-900 text-white px-5 py-3 rounded-2xl flex items-center space-x-3 shadow-md">
              <ShieldCheck size={20} className="text-tn-gold" />
              <span className="font-bold text-sm">Integrity Verified</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
        {/* Total Votes Card */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="lg:col-span-1 glass-card p-8 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group border-none"
        >
           <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Vote size={240} />
           </div>
           <div className="relative z-10">
              <div className="bg-white/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-12">
                 <Users size={24} className="text-tn-gold" />
              </div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">Total Votes Encrypted</p>
              <h3 className="text-6xl font-black tracking-tighter mb-4">{data.totalVotes}</h3>
              <div className="flex items-center space-x-2 text-green-400 font-bold text-sm">
                 <TrendingUp size={16} />
                 <span>99.9% Availability</span>
              </div>
           </div>
        </motion.div>

        {/* Bar Chart Card */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="lg:col-span-3 glass-card p-10 rounded-[2.5rem]"
        >
           <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-black text-slate-800">Nominee Performance Matrix</h3>
              <div className="flex space-x-2">
                 <div className="w-3 h-3 rounded-full bg-slate-100"></div>
                 <div className="w-3 h-3 rounded-full bg-slate-100"></div>
                 <div className="w-3 h-3 rounded-full bg-tn-maroon"></div>
              </div>
           </div>
           <div className="h-[300px]">
              <Bar data={chartData} options={chartOptions} />
           </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Pie Chart Card */}
        <motion.div 
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           className="glass-card p-10 rounded-[2.5rem] lg:col-span-1"
        >
           <h3 className="text-xl font-black text-slate-800 mb-8">Share Distribution</h3>
           <div className="h-64 relative">
              <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { weight: 'bold', family: 'Outfit' } } } } }} />
           </div>
        </motion.div>

        {/* Result Table / List */}
        <div className="lg:col-span-2 space-y-4">
           {data.candidates.sort((a,b) => b.voteCount - a.voteCount).map((c, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, x: 30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: i * 0.1 }}
               className="glass-card p-6 rounded-3xl flex items-center justify-between"
             >
               <div className="flex items-center space-x-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg ${
                    i === 0 ? 'bg-tn-gold text-white shadow-lg shadow-yellow-500/20' : 'bg-slate-50 text-slate-400'
                  }`}>
                    {i === 0 ? <Award size={24} /> : i + 1}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-lg">{c.name}</h4>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{c.party}</span>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-3xl font-black text-slate-800 leading-none mb-1">{c.voteCount}</p>
                  <p className="text-tn-green font-bold text-xs">
                     {data.totalVotes > 0 ? ((c.voteCount / data.totalVotes) * 100).toFixed(1) : 0}% of Total
                  </p>
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default AdminResults;
