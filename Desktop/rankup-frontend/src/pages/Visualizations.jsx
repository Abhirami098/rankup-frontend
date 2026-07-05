import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Search, BarChart3, ChevronRight, ChevronLeft } from 'lucide-react';
import BubbleSort from '../visualizations/BubbleSort';
import LinearSearch from '../visualizations/LinearSearch';
import BinarySearch from '../visualizations/BinarySearch';

const Visualizations = () => {
  const [activeViz, setActiveViz] = useState(null); // null, 'bubble', 'linear', 'binary'

  const visualizationMenu = [
    {
      id: 'bubble',
      title: 'Bubble Sort',
      desc: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
      icon: <BarChart3 className="text-gaming-primary" size={32} />,
      colorClass: 'text-gaming-primary',
      bgClass: 'bg-gaming-primary/20',
      borderClass: 'border-gaming-primary/30',
      borderLightClass: 'border-gaming-primary/20',
      shadowClass: 'group-hover:shadow-[0_0_20px_#00FF9D]',
      complexity: 'O(n²)'
    },
    {
      id: 'linear',
      title: 'Linear Search',
      desc: 'A method for finding an element within a list. It sequentially checks each element of the list until a match is found.',
      icon: <Search className="text-gaming-secondary" size={32} />,
      colorClass: 'text-gaming-secondary',
      bgClass: 'bg-gaming-secondary/20',
      borderClass: 'border-gaming-secondary/30',
      borderLightClass: 'border-gaming-secondary/20',
      shadowClass: 'group-hover:shadow-[0_0_20px_#7B2CBF]',
      complexity: 'O(n)'
    },
    {
      id: 'binary',
      title: 'Binary Search',
      desc: 'An efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list.',
      icon: <Activity className="text-gaming-accent" size={32} />,
      colorClass: 'text-gaming-accent',
      bgClass: 'bg-gaming-accent/20',
      borderClass: 'border-gaming-accent/30',
      borderLightClass: 'border-gaming-accent/20',
      shadowClass: 'group-hover:shadow-[0_0_20px_#FF0055]',
      complexity: 'O(log n)'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-fade-in pt-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-gaming-primary via-gaming-secondary to-gaming-accent mb-2">
            ALGORITHM VISUALIZATIONS
          </h1>
          <p className="text-gaming-muted max-w-2xl">
            Interactive learning modules to help you understand sorting and searching algorithms visually.
          </p>
        </div>
        
        {activeViz && (
          <button 
            onClick={() => setActiveViz(null)}
            className="btn-outline flex items-center gap-2"
          >
            ← Back to Menu
          </button>
        )}
      </div>

      {/* Main Menu view */}
      {!activeViz && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visualizationMenu.map((viz, idx) => (
            <motion.div
              key={viz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              onClick={() => setActiveViz(viz.id)}
              className="glass-panel p-6 rounded-2xl cursor-pointer group hover:bg-white/5 transition-all relative overflow-hidden flex flex-col h-full"
            >
              {/* Background Glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${viz.bgClass} rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className={`p-4 rounded-xl bg-black/40 border ${viz.borderClass} shadow-[0_0_15px_rgba(0,0,0,0.5)] ${viz.shadowClass} transition-shadow`}>
                  {viz.icon}
                </div>
                <div className={`px-2 py-1 rounded bg-black/40 text-xs font-mono font-bold ${viz.colorClass} border ${viz.borderLightClass}`}>
                  {viz.complexity}
                </div>
              </div>
              
              <h2 className={`text-2xl font-bold text-white mb-2 group-hover:${viz.colorClass} transition-colors relative z-10`}>
                {viz.title}
              </h2>
              
              <p className="text-gaming-muted text-sm flex-grow mb-6 relative z-10">
                {viz.desc}
              </p>
              
              <div className={`flex items-center text-sm font-bold ${viz.colorClass} mt-auto`}>
                Start Module <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Active Visualization views */}
      {activeViz === 'bubble' && <BubbleSort />}
      {activeViz === 'linear' && <LinearSearch />}
      {activeViz === 'binary' && <BinarySearch />}

    </div>
  );
};

export default Visualizations;
