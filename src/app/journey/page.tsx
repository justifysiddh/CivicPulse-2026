"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Calendar, FileText, Vote, Milestone } from "lucide-react";
import { useGamification } from "@/contexts/GamificationContext";
import { useEffect } from "react";

const journeySteps = [
  {
    id: "prep",
    title: "Voter Registration & Prep",
    date: "Jan - Mar 2026",
    description: "Ensure your name is on the electoral rolls. Verify your polling station and keep your Voter ID ready.",
    icon: Calendar,
    status: "completed", // Mock status
  },
  {
    id: "nominees",
    title: "Candidate Nominations",
    date: "April 2026",
    description: "Candidates file their nominations. Affidavits detailing assets and criminal records are made public.",
    icon: FileText,
    status: "active",
  },
  {
    id: "campaign",
    title: "Campaign Trail",
    date: "April - May 2026",
    description: "Political parties release manifestos and campaign across constituencies. This is the time to evaluate policies.",
    icon: Milestone,
    status: "upcoming",
  },
  {
    id: "voting",
    title: "Voting Day",
    date: "May 2026",
    description: "Exercise your democratic right. Cast your vote securely using the EVMs at your designated polling booth.",
    icon: Vote,
    status: "upcoming",
  },
];

export default function JourneyMap() {
  const { awardBadge, addPoints } = useGamification();

  useEffect(() => {
    // Award a badge just for exploring the journey map!
    setTimeout(() => {
      awardBadge({
        id: "journey_explorer",
        title: "Journey Explorer",
        icon: "🗺️",
        description: "Explored the 2026 Election Timeline",
      });
      addPoints(10, "Checked the Election Timeline");
    }, 2000);
  }, [awardBadge, addPoints]);

  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 pb-20">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">2026 Election <span className="text-election">Journey Map</span></h1>
        <p className="text-gray-400">Track the milestones of the upcoming democratic process.</p>
      </div>

      <div className="relative border-l-2 border-white/10 ml-4 md:ml-8">
        {journeySteps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = step.status === "completed";
          const isActive = step.status === "active";

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-10 ml-8 relative"
            >
              <div
                className={`absolute -left-[41px] flex h-10 w-10 items-center justify-center rounded-full border-4 border-background ${
                  isCompleted
                    ? "bg-green-500"
                    : isActive
                    ? "bg-election animate-pulse"
                    : "bg-gray-700"
                }`}
              >
                {isCompleted ? <CheckCircle2 className="h-5 w-5 text-white" /> : <Icon className="h-5 w-5 text-white" />}
              </div>

              <div className={`glass p-6 rounded-2xl transition-all ${isActive ? "border-election shadow-[0_0_20px_rgba(0,85,255,0.2)]" : ""}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className={`text-xl font-bold ${isActive ? "text-white" : "text-gray-200"}`}>{step.title}</h3>
                  <span className={`text-sm font-medium px-3 py-1 rounded-full w-fit mt-2 md:mt-0 ${
                    isCompleted ? "bg-green-500/20 text-green-400" : isActive ? "bg-election/20 text-blue-400" : "bg-white/10 text-gray-400"
                  }`}>
                    {step.date}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed mt-4">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
