"use client";

import { motion } from "framer-motion";
import { Activity, TrendingUp, Users, PieChart, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

export default function AnalyticsDashboard() {
  const [data, setData] = useState([
    { candidate: "Development Front", value: 45, color: "bg-blue-500", shadow: "shadow-[0_0_15px_rgba(59,130,246,0.6)]" },
    { candidate: "People's Welfare", value: 35, color: "bg-orange-500", shadow: "shadow-[0_0_15px_rgba(249,115,22,0.6)]" },
    { candidate: "Green Future", value: 20, color: "bg-green-500", shadow: "shadow-[0_0_15px_rgba(34,197,94,0.6)]" },
  ]);

  const [refreshing, setRefreshing] = useState(false);

  // Simulate real-time data fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        let newValues = prev.map(p => ({
          ...p,
          value: Math.max(10, Math.min(80, p.value + (Math.random() * 4 - 2)))
        }));
        
        // Normalize
        const sum = newValues.reduce((acc, curr) => acc + curr.value, 0);
        return newValues.map(p => ({ ...p, value: (p.value / sum) * 100 }));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2 flex items-center">
            <Activity className="mr-3 h-8 w-8 text-election animate-pulse" />
            Live Telemetry
          </h1>
          <p className="text-gray-400 font-mono text-sm tracking-widest">NATIONWIDE ELECTION SENTIMENT</p>
        </div>
        <button 
          onClick={handleRefresh}
          className="flex items-center space-x-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-sm font-bold text-gray-300"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin text-election' : ''}`} />
          <span>SYNC NETWORK</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Metric Cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors" />
          <Users className="h-8 w-8 text-blue-400 mb-4" />
          <p className="text-sm text-gray-400 font-medium mb-1">Total Simulated Votes</p>
          <p className="text-3xl font-black text-white font-mono">1.42M</p>
          <div className="mt-4 text-xs font-bold text-green-400 flex items-center">
            <TrendingUp className="h-3 w-3 mr-1" /> +12% THIS HOUR
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors" />
          <PieChart className="h-8 w-8 text-orange-400 mb-4" />
          <p className="text-sm text-gray-400 font-medium mb-1">Matchmaker Completion Rate</p>
          <p className="text-3xl font-black text-white font-mono">89.4%</p>
          <div className="mt-4 text-xs font-bold text-green-400 flex items-center">
            <TrendingUp className="h-3 w-3 mr-1" /> OPTIMAL LEVELS
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-colors" />
          <Activity className="h-8 w-8 text-green-400 mb-4" />
          <p className="text-sm text-gray-400 font-medium mb-1">System Integrity</p>
          <p className="text-3xl font-black text-white font-mono">99.99%</p>
          <div className="mt-4 text-xs font-bold text-blue-400 flex items-center">
            ALL NODES SECURE
          </div>
        </motion.div>
      </div>

      {/* Main Chart Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass p-8 rounded-3xl relative overflow-hidden border-white/10">
        <h2 className="text-2xl font-bold text-white mb-8">Real-time Policy Alignment Projection</h2>
        
        <div className="space-y-8">
          {data.map((item, index) => (
            <div key={item.candidate}>
              <div className="flex justify-between items-end mb-2">
                <span className="font-bold text-lg text-gray-200">{item.candidate}</span>
                <span className="font-mono text-xl font-black text-white">{item.value.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full ${item.color} ${item.shadow}`}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
