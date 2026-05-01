"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Settings, Home, Map, Users, CheckSquare, Eye, Volume2, X, Award, Shield, Activity, FileText, Newspaper } from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useGamification } from "@/contexts/GamificationContext";
import { useState } from "react";
import dynamic from "next/dynamic";

const CivicPassportModal = dynamic(() => import("./CivicPassportModal"), { ssr: false });

const navItems = [
  { path: "/", name: "Home", icon: Home },
  { path: "/analytics", name: "Analytics", icon: Activity },
  { path: "/matchmaker", name: "Matchmaker", icon: Users },
  { path: "/sandbox", name: "Mock Ballot", icon: CheckSquare },
  { path: "/services", name: "Services", icon: FileText },
  { path: "/news", name: "News", icon: Newspaper },
];

export function Navigation() {
  const pathname = usePathname();
  const { highContrast, voiceOver, toggleHighContrast, toggleVoiceOver } = useAccessibility();
  const { score, level, title, badges } = useGamification();
  const [showSettings, setShowSettings] = useState(false);
  const [showPassport, setShowPassport] = useState(false);

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 p-4 md:bottom-auto md:top-0">
        <div className="mx-auto max-w-5xl">
          <div className="glass flex items-center justify-between rounded-2xl px-6 py-4 relative shadow-[0_0_30px_rgba(0,0,0,0.3)]">
            <Link href="/" className="flex items-center space-x-2 group shrink-0">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-election to-cyan-400 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(0,191,255,0.6)] transition-all">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-lg hidden md:block tracking-tight shrink-0">CivicPulse <span className="text-election">'26</span></span>
            </Link>

            <div className="flex items-center space-x-1 md:space-x-4 overflow-x-auto no-scrollbar py-1 px-2 mx-2">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={cn(
                      "relative flex flex-col items-center justify-center px-3 py-2 text-sm font-medium transition-colors md:flex-row md:space-x-2 rounded-xl shrink-0",
                      isActive ? "text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-xl bg-white/10"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <Icon className="h-5 w-5 md:h-4 md:w-4 z-10" />
                    <span className="hidden md:block z-10">{item.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button 
                onClick={() => setShowPassport(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-blue-900/30 border border-blue-500/30 text-blue-300 hover:bg-blue-800/40 transition-colors shadow-[0_0_10px_rgba(0,85,255,0.2)]"
              >
                <Award className="h-4 w-4" />
                <span className="font-mono text-sm font-bold">{score} XP</span>
              </button>

              <button 
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-white/5 relative z-50"
              >
                {showSettings ? <X className="h-5 w-5" /> : <Settings className="h-5 w-5" />}
              </button>
            </div>

            {/* Accessibility Settings Dropdown */}
            <AnimatePresence>
              {showSettings && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full right-0 mt-4 bg-[#0a0f1e] border border-white/10 rounded-2xl p-4 shadow-2xl min-w-[200px] z-50"
                >
                  <h3 className="text-xs font-bold text-gray-400 mb-3 px-2 uppercase tracking-wider">System Settings</h3>
                  <div className="space-y-1">
                    <button 
                      onClick={toggleHighContrast}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group"
                    >
                      <div className="flex items-center space-x-2">
                        <Eye className="h-4 w-4 text-gray-300 group-hover:text-white" />
                        <span className="text-sm font-medium">High Contrast</span>
                      </div>
                      <div className={`w-8 h-4 rounded-full transition-colors ${highContrast ? 'bg-election' : 'bg-gray-600'} relative shadow-inner`}>
                        <div className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform ${highContrast ? 'translate-x-4' : ''}`} />
                      </div>
                    </button>
                    <button 
                      onClick={toggleVoiceOver}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group"
                    >
                      <div className="flex items-center space-x-2">
                        <Volume2 className="h-4 w-4 text-gray-300 group-hover:text-white" />
                        <span className="text-sm font-medium">Voice Over</span>
                      </div>
                      <div className={`w-8 h-4 rounded-full transition-colors ${voiceOver ? 'bg-election' : 'bg-gray-600'} relative shadow-inner`}>
                        <div className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform ${voiceOver ? 'translate-x-4' : ''}`} />
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Lazy Loaded Civic Passport Modal */}
      <AnimatePresence>
        {showPassport && (
          <CivicPassportModal 
            score={score} 
            level={level} 
            title={title} 
            badges={badges} 
            onClose={() => setShowPassport(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
