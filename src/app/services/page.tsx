"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { useGamification } from "@/contexts/GamificationContext";

export default function Services() {
  const [epicNumber, setEpicNumber] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<null | 'found' | 'not-found'>(null);
  const { awardBadge, addPoints } = useGamification();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!epicNumber.trim()) return;

    setIsSearching(true);
    setResult(null);

    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      if (epicNumber.toUpperCase().startsWith("ABC")) {
        setResult('found');
        awardBadge({
          id: "voter_verified",
          title: "Verified Voter",
          icon: "✅",
          description: "Verified Voter ID status via the Services portal.",
        });
        addPoints(20, "Voter Status Check");
      } else {
        setResult('not-found');
      }
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10 pb-24 min-h-[80vh]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">Voter Services Portal</h1>
        <p className="text-gray-400 text-lg">Verify your registration and locate your polling station.</p>
      </div>

      <div className="glass p-8 md:p-10 rounded-3xl relative overflow-hidden border-white/10 shadow-2xl mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <FileText className="mr-3 h-6 w-6 text-election" />
          Voter ID (EPIC) Check
        </h2>

        <form onSubmit={handleSearch} className="relative z-10 flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={epicNumber}
              onChange={(e) => setEpicNumber(e.target.value.toUpperCase())}
              placeholder="Enter EPIC Number (Try starting with 'ABC')"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-election focus:border-transparent transition-all"
            />
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              {isSearching && <div className="h-5 w-5 border-2 border-election border-t-transparent rounded-full animate-spin"></div>}
            </div>
          </div>
          <button 
            type="submit"
            disabled={isSearching || !epicNumber.trim()}
            className="bg-election hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(0,85,255,0.3)] hover:shadow-[0_0_30px_rgba(0,85,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Search className="mr-2 h-5 w-5" />
            VERIFY
          </button>
        </form>

        <AnimatePresence mode="wait">
          {result === 'found' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6"
            >
              <div className="flex items-start space-x-4">
                <CheckCircle2 className="h-8 w-8 text-green-400 shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-green-400 mb-2">Record Found & Verified</h3>
                  <p className="text-gray-300 mb-4">Your name is present in the electoral roll. You are eligible to vote in the upcoming 2026 Assembly Elections.</p>
                  
                  <div className="bg-black/30 rounded-xl p-4 border border-white/5 flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-orange-400 shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">Assigned Polling Booth</span>
                      <p className="text-white font-medium">Government Senior Secondary School, Sector 14</p>
                      <p className="text-gray-400 text-sm">Room No. 3, Block B</p>
                      <button className="mt-3 text-sm font-bold text-election hover:text-blue-400 transition-colors uppercase tracking-wide flex items-center">
                        <MapPin className="mr-1 h-3 w-3" /> Get Directions
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {result === 'not-found' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6"
            >
              <div className="flex items-start space-x-4">
                <AlertCircle className="h-8 w-8 text-red-400 shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-red-400 mb-2">Record Not Found</h3>
                  <p className="text-gray-300 mb-4">We could not find a matching record for the EPIC number provided. Please ensure the number is correct.</p>
                  <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                    Register as a New Voter
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
