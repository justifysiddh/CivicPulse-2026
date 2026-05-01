"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Square, FastForward } from "lucide-react";

const demoSteps = [
  { path: "/", message: "Welcome to CivicPulse 2026! Let's take a quick tour.", duration: 4000 },
  { path: "/analytics", message: "Check out the live nationwide election sentiment on our new Analytics Dashboard.", duration: 6000 },
  { path: "/matchmaker", message: "Find candidates that align with your views using the Neural Matchmaker.", duration: 6000 },
  { path: "/sandbox", message: "Practice casting your vote in the holographic Mock Ballot Sandbox.", duration: 6000 },
  { path: "/services", message: "Verify your registration status easily via the Voter Services Portal.", duration: 6000 },
  { path: "/news", message: "Stay informed with real-time, official news updates.", duration: 5000 },
  { path: "/", message: "Tour complete! You are ready for the 2026 Elections.", duration: 4000 },
];

export function DemoRunner() {
  const router = useRouter();
  const pathname = usePathname();
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && currentStepIndex < demoSteps.length) {
      const step = demoSteps[currentStepIndex];
      
      // Navigate if we are not on the correct path
      if (pathname !== step.path) {
        router.push(step.path);
      }

      timer = setTimeout(() => {
        if (currentStepIndex === demoSteps.length - 1) {
          setIsRunning(false); // End of demo
          setCurrentStepIndex(0);
        } else {
          setCurrentStepIndex(prev => prev + 1);
        }
      }, step.duration);
    }
    
    return () => clearTimeout(timer);
  }, [isRunning, currentStepIndex, router, pathname]);

  return (
    <>
      {/* Demo Controls */}
      <div className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-[100]">
        {!isRunning ? (
          <button
            onClick={() => { setIsRunning(true); setCurrentStepIndex(0); }}
            className="flex items-center space-x-2 bg-gradient-to-r from-election to-blue-400 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <Play className="h-4 w-4" fill="currentColor" />
            <span className="font-bold text-sm">Start Demo</span>
          </button>
        ) : (
          <div className="flex flex-col items-end space-y-2">
            <button
              onClick={() => { setIsRunning(false); setCurrentStepIndex(0); }}
              className="flex items-center justify-center w-10 h-10 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
              title="Stop Demo"
            >
              <Square className="h-4 w-4" fill="currentColor" />
            </button>
            <button
              onClick={() => setCurrentStepIndex(prev => Math.min(prev + 1, demoSteps.length - 1))}
              className="flex items-center justify-center w-10 h-10 bg-gray-700 text-white rounded-full shadow-lg hover:bg-gray-600 transition-all"
              title="Skip Step"
            >
              <FastForward className="h-4 w-4" fill="currentColor" />
            </button>
          </div>
        )}
      </div>

      {/* Demo Overlay Message */}
      <AnimatePresence>
        {isRunning && (
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] max-w-sm w-full px-4 pointer-events-none"
          >
            <div className="glass-blue border-election/50 p-4 rounded-2xl shadow-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-1 block">Auto-Pilot Mode</span>
              <p className="text-white font-medium">{demoSteps[currentStepIndex].message}</p>
              
              <div className="mt-3 h-1 w-full bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: demoSteps[currentStepIndex].duration / 1000, ease: "linear" }}
                  className="h-full bg-election"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
