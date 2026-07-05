import React from 'react';
import { motion } from 'framer-motion';
import { Swords, Target, Users, Shield, Code } from 'lucide-react';

const About = () => {
  return (
    <div className="pb-12 pt-4 px-4 max-w-6xl mx-auto flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mb-16"
      >
        <div className="mx-auto w-24 h-24 bg-gradient-to-br from-gaming-primary to-gaming-secondary rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(0,255,157,0.4)] border border-gaming-primary/50 relative group">
          <Swords className="text-gaming-bg transform group-hover:rotate-12 transition-transform duration-500" size={48} />
        </div>
        <h1 className="text-5xl font-display font-black text-white mb-6 uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-gaming-primary to-gaming-secondary">
          Welcome to RankUp
        </h1>
        <p className="text-xl text-gaming-muted leading-relaxed">
          The ultimate competitive learning platform where coding meets eSports. 
          Challenge your friends, tackle algorithmic puzzles, and climb the global leaderboards.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {features.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-panel p-8 rounded-2xl border-t ${f.borderClass} hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group`}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl -z-10 transition-colors ${f.bgHoverClass}`}></div>
            <f.icon size={40} className={`${f.colorClass} mb-6`} />
            <h3 className="text-2xl font-bold text-white mb-4">{f.title}</h3>
            <p className="text-gaming-muted">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-20 w-full glass-panel p-10 rounded-2xl text-center border border-white/10 overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gaming-primary/5 via-transparent to-gaming-secondary/5 z-0"></div>
        <div className="relative z-10 flex flex-col items-center">
          <Code className="text-white mb-4" size={32} />
          <h2 className="text-3xl font-bold text-white mb-4">Master Your Tech Stack</h2>
          <p className="text-gaming-muted max-w-2xl mx-auto mb-8">
            Built for developers by developers. Whether you're grinding LeetCode patterns, mastering React architectures, or constructing backend microservices—train and battle dynamically.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-black/40 rounded-lg text-gaming-primary font-mono text-sm border border-gaming-primary/20 hover:scale-105 transition-transform cursor-default">System Design</span>
            <span className="px-4 py-2 bg-black/40 rounded-lg text-gaming-secondary font-mono text-sm border border-gaming-secondary/20 hover:scale-105 transition-transform cursor-default">Data Structures</span>
            <span className="px-4 py-2 bg-black/40 rounded-lg text-gaming-accent font-mono text-sm border border-gaming-accent/20 hover:scale-105 transition-transform cursor-default">Algorithms</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const features = [
  {
    icon: Target,
    title: "1v1 Coding Duels",
    desc: "Jump into active matchmaking and face off against developers globally in intense, timed algorithmic combat arenas.",
    colorClass: "text-gaming-primary",
    borderClass: "border-gaming-primary/30",
    bgHoverClass: "bg-gaming-primary/10 group-hover:bg-gaming-primary/20"
  },
  {
    icon: Users,
    title: "Global Leaderboards",
    desc: "Earn MMR for every victory. Climb from Bronze through Diamond and secure your legendary Grandmaster rank.",
    colorClass: "text-gaming-secondary",
    borderClass: "border-gaming-secondary/30",
    bgHoverClass: "bg-gaming-secondary/10 group-hover:bg-gaming-secondary/20"
  },
  {
    icon: Shield,
    title: "Command Center",
    desc: "Robust backend moderation. Elite players can be promoted to manage the global Question Bank and moderate the ecosystem.",
    colorClass: "text-gaming-accent",
    borderClass: "border-gaming-accent/30",
    bgHoverClass: "bg-gaming-accent/10 group-hover:bg-gaming-accent/20"
  }
];

export default About;
