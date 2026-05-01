"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, Cpu, Radar } from "lucide-react";
import { useGamification } from "@/contexts/GamificationContext";

// JSON-driven logic engine
const questions = [
  {
    id: "q1",
    text: "What is your primary focus for economic growth?",
    options: [
      { id: "a", text: "Free market and deregulation", alignments: { CandidateA: 10, CandidateB: 2, CandidateC: 5 } },
      { id: "b", text: "Strong public sector and welfare", alignments: { CandidateA: 2, CandidateB: 10, CandidateC: 5 } },
      { id: "c", text: "Balanced approach with focus on green tech", alignments: { CandidateA: 5, CandidateB: 5, CandidateC: 10 } },
    ]
  },
  {
    id: "q2",
    text: "How should healthcare be managed?",
    options: [
      { id: "a", text: "Universal public healthcare", alignments: { CandidateA: 1, CandidateB: 10, CandidateC: 8 } },
      { id: "b", text: "Privatized with subsidies", alignments: { CandidateA: 10, CandidateB: 2, CandidateC: 4 } },
      { id: "c", text: "Public-private partnership", alignments: { CandidateA: 6, CandidateB: 6, CandidateC: 10 } },
    ]
  },
  {
    id: "q3",
    text: "What is your stance on environmental policies?",
    options: [
      { id: "a", text: "Strict regulations on emissions immediately", alignments: { CandidateA: 2, CandidateB: 8, CandidateC: 10 } },
      { id: "b", text: "Gradual shift to protect industries", alignments: { CandidateA: 10, CandidateB: 4, CandidateC: 6 } },
    ]
  }
];

const candidates = {
  CandidateA: { name: "Aarav Sharma", party: "Development Front", color: "from-blue-600 to-cyan-400", stroke: "#00bfff", desc: "Focuses on rapid industrial growth and privatization." },
  CandidateB: { name: "Priya Patel", party: "People's Welfare", color: "from-orange-600 to-yellow-400", stroke: "#ff8c00", desc: "Champions social welfare and universal public services." },
  CandidateC: { name: "Rohan Desai", party: "Green Future", color: "from-green-600 to-emerald-400", stroke: "#00fa9a", desc: "Advocates for sustainable development and public-private synergy." }
};

export default function Matchmaker() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const { awardBadge, addPoints } = useGamification();

  const handleSelect = (optionId: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: optionId });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsCalculating(true);
      setTimeout(() => {
        setIsCalculating(false);
        setShowResults(true);
        awardBadge({
          id: "policy_wonk",
          title: "Neural Analyst",
          icon: "🧠",
          description: "Completed the Neural Match Analysis",
        });
        addPoints(50, "Completed Matchmaker");
      }, 2500);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const calculateMatches = () => {
    const scores = { CandidateA: 0, CandidateB: 0, CandidateC: 0 };
    questions.forEach(q => {
      const selectedOptionId = answers[q.id];
      if (selectedOptionId) {
        const option = q.options.find(o => o.id === selectedOptionId);
        if (option) {
          scores.CandidateA += option.alignments.CandidateA;
          scores.CandidateB += option.alignments.CandidateB;
          scores.CandidateC += option.alignments.CandidateC;
        }
      }
    });

    return [
      { id: 'CandidateA', match: Math.round((scores.CandidateA / (questions.length * 10)) * 100) },
      { id: 'CandidateB', match: Math.round((scores.CandidateB / (questions.length * 10)) * 100) },
      { id: 'CandidateC', match: Math.round((scores.CandidateC / (questions.length * 10)) * 100) },
    ].sort((a, b) => b.match - a.match);
  };

  if (isCalculating) {
    return (
      <div className="mx-auto max-w-3xl px-4 min-h-[80vh] flex flex-col items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-election/20 blur-xl rounded-full animate-pulse" />
          <Radar className="h-24 w-24 text-election relative z-10" />
        </motion.div>
        <h2 className="text-2xl font-mono text-white animate-pulse">ANALYZING NEURAL ALIGNMENT...</h2>
        <div className="w-64 h-1 bg-white/10 mt-6 overflow-hidden rounded-full">
          <motion.div 
            className="h-full bg-election"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5 }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10 pb-20 min-h-[80vh] flex flex-col items-center justify-center">
      {!showResults ? (
        <div className="w-full relative z-10">
          <div className="mb-8 flex justify-between items-end">
            <div>
              <div className="flex items-center space-x-2 text-election mb-2">
                <Cpu className="h-5 w-5" />
                <span className="font-mono text-sm tracking-widest">NEURAL MATCH MODULE</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight">Policy Alignment</h1>
            </div>
            <span className="text-sm font-mono text-blue-400 bg-blue-900/30 border border-blue-500/30 px-4 py-1.5 rounded-full">
              SEC {currentQuestion + 1}/{questions.length}
            </span>
          </div>

          <div className="w-full h-1 bg-gray-800 rounded-full mb-12 overflow-hidden relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-600 to-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -50, filter: "blur(10px)" }}
              transition={{ duration: 0.4 }}
              className="glass p-10 rounded-3xl border-white/10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-election/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
              
              <h2 className="text-3xl font-bold mb-8 text-white relative z-10">{questions[currentQuestion].text}</h2>
              
              <div className="space-y-4 relative z-10">
                {questions[currentQuestion].options.map((opt) => {
                  const isSelected = answers[questions[currentQuestion].id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(opt.id)}
                      className={`w-full text-left p-6 rounded-2xl transition-all duration-300 border relative group overflow-hidden ${
                        isSelected 
                          ? "bg-blue-900/40 border-blue-400 text-white shadow-[0_0_20px_rgba(0,191,255,0.2)]" 
                          : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {isSelected && (
                        <motion.div 
                          layoutId="selected-bg" 
                          className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-400/5 pointer-events-none" 
                        />
                      )}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-lg font-medium">{opt.text}</span>
                        {isSelected && <CheckCircle2 className="h-6 w-6 text-cyan-400" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-12 flex justify-between relative z-10">
                <button
                  onClick={handlePrev}
                  disabled={currentQuestion === 0}
                  className={`flex items-center space-x-2 px-5 py-3 rounded-xl transition-all font-bold ${
                    currentQuestion === 0 ? "opacity-30 cursor-not-allowed text-gray-500" : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <ArrowLeft className="h-5 w-5" />
                  <span>BACK</span>
                </button>

                <button
                  onClick={handleNext}
                  disabled={!answers[questions[currentQuestion].id]}
                  className={`flex items-center space-x-2 px-8 py-3 rounded-xl transition-all font-bold tracking-wide uppercase ${
                    !answers[questions[currentQuestion].id] 
                      ? "opacity-50 cursor-not-allowed bg-gray-800 text-gray-500 border border-gray-700" 
                      : "bg-white text-black hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  }`}
                >
                  <span>{currentQuestion === questions.length - 1 ? "Initialize" : "Proceed"}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full"
        >
          <div className="text-center mb-16">
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 border border-green-500/50 mb-6 shadow-[0_0_30px_rgba(0,250,154,0.3)]"
            >
              <CheckCircle2 className="h-10 w-10 text-green-400" />
            </motion.div>
            <h1 className="text-5xl font-black mb-4 tracking-tight">Alignment Confirmed</h1>
            <p className="text-xl text-gray-400 font-light">Based on your neural pattern responses.</p>
          </div>

          <div className="space-y-6">
            {calculateMatches().map((match, idx) => {
              const candidate = candidates[match.id as keyof typeof candidates];
              const isWinner = idx === 0;
              
              return (
                <motion.div 
                  key={match.id}
                  initial={{ opacity: 0, x: isWinner ? 0 : -20, y: isWinner ? 20 : 0 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: idx * 0.2, type: "spring" }}
                  className={`glass p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between border-white/10 relative overflow-hidden ${isWinner ? 'md:p-10 shadow-2xl' : 'opacity-80 scale-95'}`}
                >
                  {isWinner && (
                    <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${candidate.color}`} />
                  )}
                  
                  <div className="text-left mb-6 md:mb-0 relative z-10 flex-1">
                    {isWinner && <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 mb-2 block uppercase">Primary Match</span>}
                    <h3 className={`${isWinner ? 'text-4xl' : 'text-2xl'} font-black mb-1`}>{candidate.name}</h3>
                    <p className={`font-mono ${isWinner ? 'text-lg' : 'text-sm'} text-gray-300 mb-4`}>{candidate.party}</p>
                    <p className="text-gray-400 leading-relaxed max-w-xl">{candidate.desc}</p>
                  </div>

                  <div className="flex flex-col items-center justify-center relative z-10">
                    <div className={`relative flex items-center justify-center ${isWinner ? 'w-40 h-40' : 'w-24 h-24'}`}>
                      {/* Futuristic SVG Ring */}
                      <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-lg">
                        <circle cx="50%" cy="50%" r="45%" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
                        <motion.circle 
                          cx="50%" cy="50%" r="45%" 
                          stroke={candidate.stroke} 
                          strokeWidth="8" fill="none" 
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: match.match / 100 }}
                          transition={{ duration: 1.5, delay: 0.5 + (idx * 0.2), ease: "easeOut" }}
                        />
                      </svg>
                      <div className="text-center">
                        <span className={`${isWinner ? 'text-4xl' : 'text-xl'} font-black text-transparent bg-clip-text bg-gradient-to-br ${candidate.color}`}>
                          {match.match}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Ambient Glow for Winner */}
                  {isWinner && (
                    <div className={`absolute top-1/2 right-10 w-32 h-32 bg-gradient-to-br ${candidate.color} blur-[80px] opacity-20 pointer-events-none`} />
                  )}
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-16 text-center">
            <button 
              onClick={() => {
                setCurrentQuestion(0);
                setAnswers({});
                setShowResults(false);
              }}
              className="px-8 py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-all hover:scale-105 inline-flex items-center space-x-2"
            >
              <Cpu className="h-5 w-5" />
              <span>RECALIBRATE</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
