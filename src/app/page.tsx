"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Activity, Users, Shield, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [stats, setStats] = useState({ registered: 0, matches: 0, simulated: 0 });

  // Simulate a live data feed for a futuristic dashboard feel
  useEffect(() => {
    setStats({ registered: 4502394, matches: 84930, simulated: 154030 });
    const interval = setInterval(() => {
      setStats(prev => ({
        registered: prev.registered + Math.floor(Math.random() * 5),
        matches: prev.matches + Math.floor(Math.random() * 3),
        simulated: prev.simulated + Math.floor(Math.random() * 2),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 flex flex-col items-center pt-10 md:pt-20">
      
      {/* Live Data Ticker */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full flex justify-between items-center px-6 py-2 glass rounded-full mb-12 max-w-4xl border-election/30 overflow-hidden"
      >
        <div className="flex items-center space-x-2 text-xs md:text-sm text-gray-400 font-mono">
          <Zap className="h-4 w-4 text-orange-500 animate-pulse" />
          <span>SYSTEM ONLINE // 2026 CYCLE</span>
        </div>
        <div className="hidden md:flex space-x-8 text-xs font-mono">
          <span><strong className="text-election">{stats.registered.toLocaleString()}</strong> REGISTERED</span>
          <span><strong className="text-green-400">{stats.matches.toLocaleString()}</strong> MATCHES FOUND</span>
          <span><strong className="text-purple-400">{stats.simulated.toLocaleString()}</strong> SIMULATED VOTES</span>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="text-center w-full max-w-4xl relative z-10"
      >
        <motion.div variants={itemVariants} className="mb-6 inline-flex items-center space-x-3 rounded-full bg-blue-900/20 border border-blue-500/30 px-5 py-2 text-sm text-blue-300 backdrop-blur-md shadow-[0_0_15px_rgba(0,85,255,0.2)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="font-medium uppercase tracking-wider">Next-Gen Democracy Platform</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="mb-8 text-6xl font-black tracking-tighter md:text-8xl drop-shadow-2xl">
          Elections, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-200 to-election drop-shadow-[0_0_30px_rgba(0,85,255,0.8)]">
            Upgraded.
          </span>
        </motion.h1>

        <motion.p variants={itemVariants} className="mb-12 text-xl text-gray-300 md:text-2xl font-light leading-relaxed max-w-2xl mx-auto">
          Navigate the 2026 civic process through a high-fidelity intelligent interface. Analyze data, match policies, and simulate outcomes.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Link
            href="/matchmaker"
            className="group relative w-full sm:w-auto px-8 py-4 rounded-xl bg-election text-white font-bold flex items-center justify-center space-x-3 overflow-hidden transition-all hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span>Initialize Matchmaker</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/sandbox"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass border-white/20 text-white font-bold flex items-center justify-center transition-all hover:bg-white/10 hover:border-white/40 hover:scale-105"
          >
            Access EVM Sandbox
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full perspective-1000"
      >
        {[
          { icon: Activity, title: "Telemetry Map", desc: "Real-time tracking of election cycle phases and critical milestones.", glow: "rgba(245,130,32,0.4)" },
          { icon: Users, title: "Neural Match", desc: "Advanced algorithm calculating precise policy alignment with candidates.", glow: "rgba(0,85,255,0.4)" },
          { icon: Shield, title: "Secure Sandbox", desc: "High-fidelity holographic simulation of standard EVM hardware.", glow: "rgba(77,184,72,0.4)" },
        ].map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div 
              key={idx} 
              variants={itemVariants} 
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
              style={{ transformStyle: "preserve-3d" }}
              className="glass p-8 rounded-2xl relative group cursor-pointer transition-all duration-300 border-white/10"
            >
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
                style={{ backgroundColor: feature.glow }}
              />
              <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:border-white/30 transition-colors">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-white tracking-tight">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
