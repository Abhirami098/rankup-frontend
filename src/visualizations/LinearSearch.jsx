import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Square, RotateCcw, FastForward, Rewind } from 'lucide-react';

const LinearSearch = () => {
  const [array, setArray] = useState([]);
  const [target, setTarget] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(null);
  const [foundIdx, setFoundIdx] = useState(null);
  const [speed, setSpeed] = useState(500); // ms per step

  const searchRef = useRef(false);

  // Initialize
  useEffect(() => {
    generateRandomArray();
    return () => {
      searchRef.current = false;
    };
  }, []);

  const generateRandomArray = () => {
    const newArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArray);
    
    // Pick a random target from the array (80% chance) or random number (20% chance)
    if (Math.random() > 0.2) {
      setTarget(newArray[Math.floor(Math.random() * newArray.length)]);
    } else {
      setTarget(Math.floor(Math.random() * 90) + 10);
    }
    
    // Reset states
    setCurrentIdx(null);
    setFoundIdx(null);
    setIsSearching(false);
    searchRef.current = false;
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const startSearch = async () => {
    if (searchRef.current) return;
    
    searchRef.current = true;
    setIsSearching(true);
    setCurrentIdx(null);
    setFoundIdx(null);
    
    for (let i = 0; i < array.length; i++) {
      if (!searchRef.current) {
        setIsSearching(false);
        return;
      }

      setCurrentIdx(i);
      await sleep(speed);
      
      if (array[i] === target) {
        setFoundIdx(i);
        break; // Stop when found
      }
    }
    
    searchRef.current = false;
    setIsSearching(false);
  };

  const stopSearch = () => {
    searchRef.current = false;
    setIsSearching(false);
  };

  const handleSpeedChange = (delta) => {
    const newSpeed = Math.max(50, Math.min(speed + delta, 1500));
    setSpeed(newSpeed);
  };

  // UI Colors
  const getBoxStyle = (idx) => {
    if (idx === foundIdx) return "bg-gaming-primary text-gaming-bg border border-gaming-primary shadow-[0_0_20px_rgba(0,255,157,0.7)] scale-110 z-10 font-bold";
    if (idx === currentIdx) return "bg-gaming-secondary/50 text-white border border-gaming-secondary shadow-[0_0_15px_rgba(123,44,191,0.6)] scale-105";
    if (foundIdx === null && currentIdx !== null && idx < currentIdx) return "bg-gaming-surface/30 text-gaming-muted border border-white/5 opacity-50"; // Checked, not found
    return "bg-gaming-surface text-gaming-muted border border-white/10"; // Default
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl animate-fade-in relative shadow-[0_0_40px_rgba(0,0,0,0.6)]">
      
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-gaming-secondary animate-pulse"></span>
            Linear Search
          </h2>
          <p className="text-gaming-muted text-sm mt-1">Time Complexity: O(n) | Space Complexity: O(1)</p>
        </div>

        {/* Target display and Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-black/40 px-4 py-2 rounded-xl border border-gaming-secondary/30 flex items-center gap-3 shadow-[inset_0_0_10px_rgba(123,44,191,0.2)]">
            <span className="text-sm font-medium text-gaming-muted">Target:</span>
            <span className="text-xl font-mono font-bold text-white">{target}</span>
          </div>
          
          <div className="flex items-center gap-2 bg-black/40 p-2 rounded-xl border border-white/5">
            {!isSearching ? (
              <button 
                onClick={startSearch} 
                disabled={foundIdx !== null}
                className={`p-2 rounded-lg transition-colors ${foundIdx !== null ? 'opacity-50' : 'bg-gaming-primary/20 text-gaming-primary hover:bg-gaming-primary hover:text-gaming-bg'}`} 
                title="Play"
              >
                <Play size={20} />
              </button>
            ) : (
              <button onClick={stopSearch} className="p-2 bg-gaming-accent/20 text-gaming-accent hover:bg-gaming-accent hover:text-white rounded-lg transition-colors" title="Stop">
                <Square size={20} />
              </button>
            )}
            
            <button 
              onClick={generateRandomArray} 
              disabled={isSearching}
              className={`p-2 rounded-lg transition-colors text-white ${isSearching ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`} 
              title="New Array & Target"
            >
              <RotateCcw size={20} />
            </button>
            
            <div className="w-px h-6 bg-white/10 mx-1"></div>
            
            <div className="flex items-center gap-2">
              <button onClick={() => handleSpeedChange(100)} className="text-gaming-muted hover:text-white"><Rewind size={16} /></button>
              <span className="text-xs font-mono font-bold w-12 text-center text-gaming-secondary">{speed}ms</span>
              <button onClick={() => handleSpeedChange(-100)} className="text-gaming-muted hover:text-white"><FastForward size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Array Visualization Area */}
      <div className="w-full flex flex-wrap justify-center gap-3 mt-12 bg-black/30 rounded-xl p-8 border border-white/5 relative min-h-[200px] items-center">
        
        {/* Status Text Overlay */}
        <div className="absolute top-4 left-4 text-sm font-medium">
          {foundIdx !== null ? (
            <span className="text-gaming-primary flex items-center gap-2 shadow-[0_0_10px_rgba(0,255,157,0.3)] px-3 py-1 bg-gaming-primary/10 rounded-lg">Target {target} found at index {foundIdx}!</span>
          ) : currentIdx !== null && !isSearching && foundIdx === null ? (
            <span className="text-gaming-accent px-3 py-1 bg-gaming-accent/10 rounded-lg">Target not found in array.</span>
          ) : currentIdx !== null ? (
            <span className="text-gaming-secondary">Checking index {currentIdx}...</span>
          ) : (
            <span className="text-gaming-muted">Ready to search.</span>
          )}
        </div>

        {array.map((value, idx) => (
          <motion.div
            key={idx}
            className={`w-12 h-16 md:w-16 md:h-20 flex flex-col justify-center items-center rounded-xl transition-all duration-300 relative ${getBoxStyle(idx)}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <span className="font-mono text-lg md:text-xl">{value}</span>
            <span className="absolute -bottom-6 text-xs font-mono text-gaming-muted opacity-50">{idx}</span>
          </motion.div>
        ))}
      </div>

      {/* Algorithm Implementation */}
      <div className="mt-8 bg-black/40 rounded-xl border border-white/5 p-6 relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gaming-secondary to-transparent"></div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-gaming-secondary">&lt;/&gt;</span> Algorithm Implementation
        </h3>
        <pre className="text-sm font-mono text-gray-300 overflow-x-auto p-4 bg-[#0d1117] rounded-lg border border-white/5 whitespace-pre">
{`function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    // Check if current element matches the target
    if (arr[i] === target) {
      return i; // Target found, return index
    }
  }
  return -1; // Target not found
}`}
        </pre>
      </div>
      
    </div>
  );
};

export default LinearSearch;
