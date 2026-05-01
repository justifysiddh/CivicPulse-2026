"use client";

import { motion } from "framer-motion";
import { X, Star } from "lucide-react";
import { Badge } from "@/contexts/GamificationContext";

interface CivicPassportModalProps {
  score: number;
  level: number;
  title: string;
  badges: Badge[];
  onClose: () => void;
}

export default function CivicPassportModal({ score, level, title, badges, onClose }: CivicPassportModalProps) {
  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[70] p-4"
      >
        <div className="glass-blue border border-election/40 rounded-3xl p-8 relative overflow-hidden shadow-[0_0_50px_rgba(0,85,255,0.2)]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-election/20 blur-3xl rounded-full" />
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
          
          <div className="text-center mb-8 relative z-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 p-1 mb-4 shadow-[0_0_20px_rgba(0,191,255,0.4)]">
              <div className="w-full h-full bg-[#0a0f1e] rounded-full flex items-center justify-center">
                <Star className="h-8 w-8 text-cyan-400" />
              </div>
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white mb-1">Civic Passport</h2>
            <p className="text-cyan-400 font-mono text-sm tracking-widest">{title}</p>
          </div>

          <div className="bg-black/40 rounded-2xl p-6 mb-6 border border-white/5 relative z-10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 font-medium">Total XP</span>
              <span className="text-2xl font-bold font-mono text-white">{score}</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-election to-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: `${(score % 100)}%` }}
              />
            </div>
            <div className="mt-2 text-right text-xs text-gray-500 font-mono">LEVEL {level}</div>
          </div>

          <div className="relative z-10">
            <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Acquired Badges</h3>
            <div className="grid grid-cols-4 gap-4">
              {badges.map((badge) => (
                <div key={badge.id} className="flex flex-col items-center group cursor-pointer">
                  <div className="w-14 h-14 rounded-full bg-blue-900/40 border border-blue-500/50 flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,191,255,0.3)]">
                    {badge.icon}
                  </div>
                  <span className="text-[10px] text-center text-gray-300 font-medium leading-tight">{badge.title}</span>
                </div>
              ))}
              {badges.length === 0 && (
                <div className="col-span-4 text-center text-gray-500 text-sm py-4">
                  No badges acquired yet. Start exploring!
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
