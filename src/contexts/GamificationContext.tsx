"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast, Toaster } from "react-hot-toast"; // We need to install react-hot-toast for nice notifications

export type Badge = {
  id: string;
  title: string;
  icon: string;
  description: string;
  earnedAt: string;
};

interface GamificationState {
  score: number;
  level: number;
  title: string;
  badges: Badge[];
  addPoints: (points: number, reason: string) => void;
  awardBadge: (badge: Omit<Badge, "earnedAt">) => void;
}

const GamificationContext = createContext<GamificationState | undefined>(undefined);

export function GamificationProvider({ children }: { children: React.ReactNode }) {
  const [score, setScore] = useState(0);
  const [badges, setBadges] = useState<Badge[]>([]);

  // Load from local storage on mount (Mocking Firebase persistence)
  useEffect(() => {
    const savedScore = localStorage.getItem("civic_score");
    const savedBadges = localStorage.getItem("civic_badges");
    if (savedScore) setScore(parseInt(savedScore, 10));
    if (savedBadges) setBadges(JSON.parse(savedBadges));
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem("civic_score", score.toString());
    localStorage.setItem("civic_badges", JSON.stringify(badges));
  }, [score, badges]);

  const level = Math.floor(score / 100) + 1;
  
  let title = "Initiate";
  if (level >= 2) title = "Participant";
  if (level >= 3) title = "Civic Leader";
  if (level >= 4) title = "Policy Master";
  if (level >= 5) title = "Election Guru";

  const addPoints = (points: number, reason: string) => {
    setScore((prev) => prev + points);
    toast.success(`+${points} Civic Points: ${reason}`, {
      style: { background: '#0b0f19', color: '#fff', border: '1px solid rgba(0,85,255,0.5)' },
      iconTheme: { primary: '#0055FF', secondary: '#fff' }
    });
  };

  const awardBadge = (badge: Omit<Badge, "earnedAt">) => {
    if (badges.some(b => b.id === badge.id)) return; // Already have this badge
    
    const newBadge = { ...badge, earnedAt: new Date().toISOString() };
    setBadges((prev) => [...prev, newBadge]);
    
    toast.success(`New Badge Earned: ${badge.title}!`, {
      style: { background: '#0b0f19', color: '#fff', border: '1px solid #4DB848' },
      icon: '🏆',
    });
  };

  return (
    <GamificationContext.Provider value={{ score, level, title, badges, addPoints, awardBadge }}>
      {children}
      <Toaster position="top-right" />
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const context = useContext(GamificationContext);
  if (context === undefined) {
    throw new Error("useGamification must be used within a GamificationProvider");
  }
  return context;
}
