"use client";

import { useEffect, useRef, useState } from "react";
import { useGamification } from "@/contexts/GamificationContext";
import { Info, CheckCircle2, Scan } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const candidates = [
  { id: 1, name: "Aarav Sharma", party: "Development Front", symbol: "🏢" },
  { id: 2, name: "Priya Patel", party: "People's Welfare", symbol: "🌾" },
  { id: 3, name: "Rohan Desai", party: "Green Future", symbol: "🌳" },
  { id: 4, name: "NOTA", party: "None of the Above", symbol: "❌" },
];

export default function Sandbox() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const { awardBadge, addPoints } = useGamification();

  // Draw the futuristic EVM on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 600;

    const drawEVM = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Dark Metallic/Glass Body
      const gradient = ctx.createLinearGradient(0, 0, 400, 600);
      gradient.addColorStop(0, "#1a1f35");
      gradient.addColorStop(1, "#0a0f1e");
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.roundRect(10, 10, 380, 580, 24);
      ctx.fill();
      
      // Cyberpunk border glow
      ctx.strokeStyle = "rgba(0, 191, 255, 0.5)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Header
      ctx.fillStyle = "#00bfff";
      ctx.font = "bold 20px 'Courier New', Courier, monospace";
      ctx.fillText("HOLO-BALLOT UNIT v2.0", 90, 45);

      // Candidate Rows
      const startY = 80;
      const rowHeight = 100;

      candidates.forEach((c, i) => {
        const y = startY + (i * rowHeight);
        
        // Holographic Number
        ctx.fillStyle = "rgba(0, 191, 255, 0.8)";
        ctx.font = "bold 24px Arial";
        ctx.fillText(`0${i + 1}`, 30, y + 55);

        // Name & Party Box (Glassmorphic look)
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        ctx.beginPath();
        ctx.roundRect(70, y + 20, 180, 70, 8);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.strokeRect(70, y + 20, 180, 70);
        
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 16px Arial";
        ctx.fillText(c.name, 85, y + 45);
        ctx.fillStyle = "#888";
        ctx.font = "12px Arial";
        ctx.fillText(c.party, 85, y + 70);

        // Symbol Box
        ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
        ctx.beginPath();
        ctx.roundRect(260, y + 20, 50, 70, 8);
        ctx.fill();
        ctx.strokeRect(260, y + 20, 50, 70);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "30px Arial";
        ctx.fillText(c.symbol, 270, y + 65);

        // LED Light Indicator
        ctx.beginPath();
        ctx.arc(330, y + 55, 8, 0, Math.PI * 2);
        if (hasVoted && selectedCandidate === c.id) {
          ctx.fillStyle = "#FF0055"; // Neon Pink/Red ON
          ctx.shadowColor = "#FF0055";
          ctx.shadowBlur = 15;
        } else {
          ctx.fillStyle = "rgba(255, 0, 85, 0.2)"; // OFF
          ctx.shadowColor = "transparent";
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0; 

        // Touch Sensor Button
        ctx.beginPath();
        ctx.roundRect(350, y + 35, 30, 40, 8);
        
        if (hasVoted && selectedCandidate === c.id) {
          ctx.fillStyle = "rgba(0, 191, 255, 0.8)";
          ctx.shadowColor = "#00bfff";
          ctx.shadowBlur = 20;
        } else {
          ctx.fillStyle = "rgba(0, 191, 255, 0.2)";
          ctx.shadowColor = "transparent";
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
        ctx.strokeStyle = "rgba(0, 191, 255, 0.5)";
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Bottom Section Status
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.font = "12px 'Courier New', monospace";
      ctx.fillText("SYSTEM STATUS: READY", 160, 560);
      
      // Green Ready Light
      ctx.beginPath();
      ctx.arc(140, 556, 5, 0, Math.PI * 2);
      ctx.fillStyle = hasVoted ? "rgba(0, 255, 128, 0.2)" : "#00FF80";
      if (!hasVoted) {
        ctx.shadowColor = "#00FF80";
        ctx.shadowBlur = 15;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    drawEVM();
  }, [hasVoted, selectedCandidate]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (hasVoted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    // Check if click is inside any blue button
    const startY = 80;
    const rowHeight = 100;

    candidates.forEach((c, i) => {
      const btnY = startY + (i * rowHeight) + 35;
      const btnX = 350;
      const btnWidth = 30;
      const btnHeight = 40;

      if (x >= btnX && x <= btnX + btnWidth && y >= btnY && y <= btnY + btnHeight) {
        castVote(c.id);
      }
    });
  };

  const castVote = (id: number) => {
    setSelectedCandidate(id);
    setHasVoted(true);
    
    // Play sound (mock)
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime); // Beep sound
    oscillator.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);

    setTimeout(() => {
      awardBadge({
        id: "first_voter",
        title: "First Time Voter",
        icon: "🗳️",
        description: "Successfully cast a mock vote.",
      });
      addPoints(100, "Voted in Sandbox");
    }, 1000);
  };

  const resetSandbox = () => {
    setHasVoted(false);
    setSelectedCandidate(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-20 flex flex-col items-center">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-4">EVM <span className="text-election">Sandbox</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Practice using an Electronic Voting Machine. Click the blue button next to your chosen candidate to cast your vote. Wait for the long beep to confirm!
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start justify-center w-full">
        {/* Canvas Container */}
        <div className="glass p-8 rounded-3xl relative">
          <canvas 
            ref={canvasRef} 
            onClick={handleCanvasClick}
            className={`rounded-xl shadow-2xl cursor-pointer ${hasVoted ? "opacity-90" : "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"} transition-all`}
            style={{ width: "100%", maxWidth: "400px", height: "auto" }}
          />
        </div>

        {/* Info Panel */}
        <div className="glass p-8 rounded-3xl w-full max-w-md">
          <div className="flex items-center space-x-3 mb-6">
            <Info className="h-6 w-6 text-election" />
            <h2 className="text-2xl font-bold">How it works</h2>
          </div>
          
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start space-x-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold mt-0.5">1</span>
              <span>The green "READY" light indicates the machine is ready for your vote.</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold mt-0.5">2</span>
              <span>Press the blue button against the name and symbol of the candidate of your choice.</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold mt-0.5">3</span>
              <span>A red light will glow next to the pressed button and a long beep sound will be heard, confirming your vote is recorded.</span>
            </li>
          </ul>

          <AnimatePresence>
            {hasVoted && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-4 rounded-xl bg-green-500/20 border border-green-500/50 flex flex-col items-center text-center"
              >
                <CheckCircle2 className="h-8 w-8 text-green-400 mb-2" />
                <h3 className="font-bold text-green-400 text-lg">Vote Successfully Cast!</h3>
                <p className="text-sm text-green-300/80 mt-1">In a real election, your vote is secret and secure.</p>
                
                <button 
                  onClick={resetSandbox}
                  className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
                >
                  Reset Machine
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
