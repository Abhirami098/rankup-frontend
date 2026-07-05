import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Square, RotateCcw, FastForward, Rewind } from 'lucide-react';

const BinarySearch = () => {
  const [array, setArray] = useState([]);
  const [target, setTarget] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [speed, setSpeed] = useState(800); // ms per step

  // Search State variables
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(14);
  const [midIdx, setMidIdx] = useState(null);
  const [foundIdx, setFoundIdx] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]); // to show eliminated elements

  const searchRef = useRef(false);

  useEffect(() => {
    generateSortedArray();
    return () => { searchRef.current = false; };
  }, []);

  const generateSortedArray = () => {
    // Generate sorted array
    let arr = [];
    let current = Math.floor(Math.random() * 5) + 2;
    for (let i = 0; i < 15; i++) {
      arr.push(current);
      current += Math.floor(Math.random() * 8) + 2; // Add random step to keep it sorted
    }
    setArray(arr);
    
    // Pick target
    if (Math.random() > 0.3) {
      setTarget(arr[Math.floor(Math.random() * arr.length)]);
    } else {
      // Pick a number that likely doesn't exist but is in range
      setTarget(arr[Math.floor(Math.random() * arr.length)] + 1);
    }
    
    resetSearchState(arr.length);
  };

  const resetSearchState = (len = array.length) => {
    setLeftIdx(0);
    setRightIdx(len - 1);
    setMidIdx(null);
    setFoundIdx(null);
    setSearchHistory([]);
    setIsSearching(false);
    searchRef.current = false;
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const startSearch = async () => {
    if (searchRef.current) return;
    
    searchRef.current = true;
    setIsSearching(true);
    
    let l = leftIdx;
    let r = rightIdx;
    let history = [...searchHistory];
    
    while (l <= r) {
      if (!searchRef.current) {
        setIsSearching(false);
        return;
      }

      let m = Math.floor((l + r) / 2);
      
      setLeftIdx(l);
      setRightIdx(r);
      setMidIdx(m);
      
      // Delay to show pointers
      await sleep(speed);
      
      if (!searchRef.current) break;

      if (array[m] === target) {
        setFoundIdx(m);
        // Highlight found, delay, then finish
        await sleep(speed / 2);
        break;
      } else if (array[m] < target) {
        // Target is in right half
        // Eliminate left half
        for (let i = l; i <= m; i++) {
          if (!history.includes(i)) history.push(i);
        }
        l = m + 1;
      } else {
        // Target is in left half
        // Eliminate right half
        for (let i = m; i <= r; i++) {
          if (!history.includes(i)) history.push(i);
        }
        r = m - 1;
      }
      
      setSearchHistory([...history]);
      // Short delay before next iteration update
      await sleep(speed / 2);
    }
    
    // If not found after loop ends
    if (l > r && array[midIdx] !== target) {
      // update state one last time to show pointers crossed
      setLeftIdx(l);
      setRightIdx(r);
    }

    searchRef.current = false;
    setIsSearching(false);
  };

  const stopSearch = () => {
    searchRef.current = false;
    setIsSearching(false);
  };

  const getElementStyle = (idx) => {
    if (idx === foundIdx) return "bg-gaming-primary text-gaming-bg font-bold scale-110 shadow-[0_0_20px_#00FF9D] z-20 border-gaming-primary";
    if (idx === midIdx && foundIdx === null) return "bg-gaming-accent text-white font-bold scale-105 shadow-[0_0_15px_#FF0055] z-10 border-gaming-accent";
    if (searchHistory.includes(idx) || idx < leftIdx || idx > rightIdx) return "bg-black/40 text-gaming-muted opacity-30 border-white/5 scale-95"; // Eliminated
    return "bg-gaming-surface text-white border-white/20"; // Active range
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl animate-fade-in relative shadow-[0_0_40px_rgba(0,0,0,0.6)]">
      
      <div className="flex flex-col xl:flex-row justify-between xl:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-gaming-accent animate-pulse"></span>
            Binary Search
          </h2>
          <p className="text-gaming-muted text-sm mt-1">Time Complexity: O(log n) | Array must be sorted!</p>
        </div>

        {/* Target display and Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-black/40 px-4 py-2 rounded-xl border border-gaming-accent/30 flex items-center gap-3 shadow-[inset_0_0_10px_rgba(255,0,85,0.2)]">
            <span className="text-sm font-medium text-gaming-muted">Target:</span>
            <span className="text-xl font-mono font-bold text-white">{target}</span>
          </div>
          
          <div className="flex items-center gap-2 bg-black/40 p-2 rounded-xl border border-white/5">
            {!isSearching ? (
              <button 
                onClick={startSearch} 
                disabled={foundIdx !== null || leftIdx > rightIdx}
                className={`p-2 rounded-lg transition-colors ${foundIdx !== null || leftIdx > rightIdx ? 'opacity-50' : 'bg-gaming-primary/20 text-gaming-primary hover:bg-gaming-primary hover:text-gaming-bg'}`} 
              >
                <Play size={20} />
              </button>
            ) : (
              <button onClick={stopSearch} className="p-2 bg-gaming-accent/20 text-gaming-accent hover:bg-gaming-accent hover:text-white rounded-lg transition-colors">
                <Square size={20} />
              </button>
            )}
            
            <button 
              onClick={generateSortedArray} 
              disabled={isSearching}
              className={`p-2 rounded-lg transition-colors text-white ${isSearching ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`} 
            >
              <RotateCcw size={20} />
            </button>
            
            <div className="w-px h-6 bg-white/10 mx-1"></div>
            
            <div className="flex items-center gap-2">
              <button onClick={() => handleSpeedChange(100)} className="text-gaming-muted hover:text-white"><Rewind size={16} /></button>
              <span className="text-xs font-mono font-bold w-12 text-center text-gaming-accent">{speed}ms</span>
              <button onClick={() => handleSpeedChange(-100)} className="text-gaming-muted hover:text-white"><FastForward size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-12 bg-black/30 rounded-xl p-8 border border-white/5 relative min-h-[250px] flex flex-col justify-center overflow-x-auto">
        
        {/* Status */}
        <div className="absolute top-4 left-4 text-sm font-medium">
          {foundIdx !== null ? (
            <span className="text-gaming-primary bg-gaming-primary/10 px-3 py-1 rounded-lg">Target {target} found at index {foundIdx}!</span>
          ) : leftIdx > rightIdx && !isSearching ? (
            <span className="text-gaming-accent bg-gaming-accent/10 px-3 py-1 rounded-lg">Target not found. Range exhausted.</span>
          ) : midIdx !== null ? (
            <span className="text-gaming-accent font-bold">Checking mid: arr[{midIdx}] = {array[midIdx]}</span>
          ) : (
            <span className="text-gaming-muted">Ready to search.</span>
          )}
        </div>

        {/* Array Visualization */}
        <div className="flex justify-center gap-1 md:gap-3 py-10 relative">
          
          {array.map((value, idx) => (
            <div key={idx} className="flex flex-col items-center">
              {/* Pointers Row (Top) */}
              <div className="h-6 flex items-end justify-center mb-2 w-full">
                {idx === leftIdx && <span className="text-[10px] font-bold text-gaming-secondary drop-shadow-[0_0_5px_rgba(123,44,191,1)]">L↓</span>}
                {idx === rightIdx && idx !== leftIdx && <span className="text-[10px] font-bold text-gaming-secondary drop-shadow-[0_0_5px_rgba(123,44,191,1)]">R↓</span>}
                {idx === rightIdx && idx === leftIdx && <span className="text-[10px] font-bold text-gaming-secondary drop-shadow-[0_0_5px_rgba(123,44,191,1)]">L,R↓</span>}
              </div>

              {/* Elements Box */}
              <motion.div
                layout
                className={`w-10 h-14 md:w-14 md:h-16 flex justify-center items-center rounded-lg border-2 transition-all duration-300 ${getElementStyle(idx)}`}
              >
                <span className="font-mono text-sm md:text-lg">{value}</span>
              </motion.div>

              {/* Pointers Row (Bottom) */}
              <div className="h-6 mt-2">
                 {idx === midIdx && foundIdx === null && (
                   <div className="flex flex-col items-center animate-bounce mt-1">
                     <span className="text-[10px] text-gaming-accent font-bold">M</span>
                     <div className="w-1 h-1 bg-gaming-accent rounded-full mt-1"></div>
                   </div>
                 )}
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Algorithm Implementation */}
      <div className="mt-8 bg-black/40 rounded-xl border border-white/5 p-6 relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gaming-accent to-transparent"></div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-gaming-accent">&lt;/&gt;</span> Algorithm Implementation
        </h3>
        <pre className="text-sm font-mono text-gray-300 overflow-x-auto p-4 bg-[#0d1117] rounded-lg border border-white/5 whitespace-pre">
{`function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Target found
    } 
    else if (arr[mid] < target) {
      left = mid + 1; // Target is in the right half
    } 
    else {
      right = mid - 1; // Target is in the left half
    }
  }

  return -1; // Target not found
}`}
        </pre>
      </div>
      
    </div>
  );
};

export default BinarySearch;
