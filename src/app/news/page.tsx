"use client";

import { motion } from "framer-motion";
import { Newspaper, Bell, ExternalLink, Hash } from "lucide-react";

const newsItems = [
  {
    id: 1,
    source: "Election Commission",
    title: "Voter Registration Deadline Extended",
    excerpt: "The deadline for new voter registrations for the 2026 Assembly Elections has been extended by two weeks to accommodate more youth voters.",
    date: "2 HOURS AGO",
    tag: "OFFICIAL",
    color: "bg-green-500/20 text-green-400 border-green-500/30"
  },
  {
    id: 2,
    source: "Development Front",
    title: "Aarav Sharma Announces Tech Corridor Manifesto",
    excerpt: "Candidate Aarav Sharma unveils plans for a massive technology corridor that promises to create 500,000 new jobs over the next 5 years.",
    date: "5 HOURS AGO",
    tag: "CAMPAIGN",
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30"
  },
  {
    id: 3,
    source: "People's Welfare",
    title: "Priya Patel Leads Rally on Healthcare Reform",
    excerpt: "Addressing a crowd of 50,000, Priya Patel emphasized the immediate need for universal healthcare subsidies across all rural districts.",
    date: "1 DAY AGO",
    tag: "RALLY",
    color: "bg-orange-500/20 text-orange-400 border-orange-500/30"
  },
  {
    id: 4,
    source: "Civic Watch",
    title: "Fact Check: Debunking Viral Voting Myths",
    excerpt: "Our team breaks down the top 5 myths circulating on social media regarding EVM security and the voting process.",
    date: "2 DAYS AGO",
    tag: "EDUCATION",
    color: "bg-purple-500/20 text-purple-400 border-purple-500/30"
  }
];

export default function NewsFeed() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-10 pb-24 min-h-[80vh]">
      <div className="flex justify-between items-end mb-10 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2 flex items-center">
            <Newspaper className="mr-3 h-8 w-8 text-election" />
            Live Updates
          </h1>
          <p className="text-gray-400 font-mono text-sm">REAL-TIME NEWS & MANIFESTOS</p>
        </div>
        <button className="flex items-center space-x-2 px-3 py-1.5 bg-election/20 border border-election text-blue-400 rounded-full text-xs font-bold hover:bg-election/30 transition-colors">
          <Bell className="h-3 w-3" />
          <span>SUBSCRIBE ALERTS</span>
        </button>
      </div>

      <div className="space-y-6">
        {newsItems.map((item, idx) => (
          <motion.article 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-6 rounded-2xl border-white/5 hover:border-white/20 transition-all group relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 w-1 h-full bg-white/10 group-hover:bg-election transition-colors" />
            
            <div className="flex justify-between items-start mb-3 pl-3">
              <div className="flex items-center space-x-3">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${item.color}`}>
                  {item.tag}
                </span>
                <span className="text-xs font-mono text-gray-500">{item.date}</span>
              </div>
              <div className="flex items-center text-gray-500 text-xs font-medium">
                <Hash className="h-3 w-3 mr-1" />
                {item.source}
              </div>
            </div>

            <div className="pl-3">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors cursor-pointer">
                {item.title}
              </h2>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base mb-4">
                {item.excerpt}
              </p>
              
              <button className="flex items-center text-sm font-bold text-gray-300 group-hover:text-election transition-colors uppercase tracking-wider">
                <span>Read Full Report</span>
                <ExternalLink className="ml-1 h-4 w-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
