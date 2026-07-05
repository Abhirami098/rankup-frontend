import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Square, RotateCcw, FastForward, Rewind } from 'lucide-react';

const BubbleSort = () => {
  const [array, setArray] = useState([45, 12, 89, 33, 67, 21, 56, 9, 78, 30]);
  const [isSorting, setIsSorting] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(null); // Being compared
  const [nextIdx, setNextIdx] = useState(null);       // Being compared
  const [sortedIndices, setSortedIndices] = useState([]);
  const [speed, setSpeed] = useState(300); // ms per step

  const sortingRef = useRef(false);

  // Stop sorting if unmounted or stopped manually
  useEffect(() => {
    return () => {
      sortingRef.current = false;
    };
  }, []);

  const generateRandomArray = () => {
    const newArray = Array.from({ length: 10 }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArray);
    setSortedIndices([]);
    setCurrentIdx(null);
    setNextIdx(null);
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const startSort = async () => {
    if (sortingRef.current) return;
    
    sortingRef.current = true;
    setIsSorting(true);
    
    let arr = [...array];
    let len = arr.length;
    let newSortedIndices = [...sortedIndices];
    
    // Resume logic or start from beginning
    // For simplicity, we restart if fully sorted, else continue
    if (newSortedIndices.length === len) {
      newSortedIndices = [];
      setSortedIndices([]);
    }

    for (let i = 0; i < len; i++) {
      for (let j = 0; j < len - i - 1; j++) {
        if (!sortingRef.current) {
          setIsSorting(false);
          return; // Stop animation
        }

        setCurrentIdx(j);
        setNextIdx(j + 1);
        
        // Highlight delay
        await sleep(speed);
        
        if (arr[j] > arr[j + 1]) {
          // Swap
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
          
          // Swap highlight delay
          await sleep(speed);
        }
      }
      // Element at (len - i - 1) is now in correct sorted position
      newSortedIndices.push(len - i - 1);
      setSortedIndices([...newSortedIndices]);
    }
    
    setCurrentIdx(null);
    setNextIdx(null);
    setIsSorting(false);
    sortingRef.current = false;
  };

  const stopSort = () => {
    sortingRef.current = false;
    setIsSorting(false);
  };

  const handleSpeedChange = (delta) => {
    const newSpeed = Math.max(50, Math.min(speed + delta, 1000));
    setSpeed(newSpeed);
  };

  // UI Colors
  const getBarColor = (idx) => {
    if (sortedIndices.includes(idx)) return 'bg-gaming-primary shadow-[0_0_15px_rgba(0,255,157,0.5)]'; // Sorted
    if (idx === currentIdx || idx === nextIdx) return 'bg-gaming-accent shadow-[0_0_15px_rgba(255,0,85,0.6)] animate-pulse'; // Comparing
    return 'bg-gaming-surface border border-white/10'; // Default
  };

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl animate-fade-in relative shadow-[0_0_40px_rgba(0,0,0,0.6)]">
      
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-gaming-primary animate-pulse"></span>
            Bubble Sort Visualization
          </h2>
          <p className="text-gaming-muted text-sm mt-1">Time Complexity: O(n²) | Space Complexity: O(1)</p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 bg-black/40 p-2 rounded-xl border border-white/5">
          {!isSorting ? (
            <button onClick={startSort} className="p-2 bg-gaming-primary/20 text-gaming-primary hover:bg-gaming-primary hover:text-gaming-bg rounded-lg transition-colors" title="Play">
              <Play size={20} className={sortedIndices.length === array.length ? 'opacity-50' : ''} />
            </button>
          ) : (
            <button onClick={stopSort} className="p-2 bg-gaming-accent/20 text-gaming-accent hover:bg-gaming-accent hover:text-white rounded-lg transition-colors" title="Stop">
              <Square size={20} />
            </button>
          )}
          
          <button 
            onClick={generateRandomArray} 
            disabled={isSorting}
            className={`p-2 rounded-lg transition-colors text-white ${isSorting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`} 
            title="Reset Array"
          >
            <RotateCcw size={20} />
          </button>
          
          <div className="w-px h-6 bg-white/10 mx-1"></div>
          
          <div className="flex items-center gap-2">
            <button onClick={() => handleSpeedChange(100)} className="text-gaming-muted hover:text-white"><Rewind size={16} /></button>
            <span className="text-xs font-mono font-bold w-12 text-center text-gaming-primary">{speed}ms</span>
            <button onClick={() => handleSpeedChange(-100)} className="text-gaming-muted hover:text-white"><FastForward size={16} /></button>
          </div>
        </div>
      </div>

      {/* Array Visualization Area */}
      <div className="h-64 md:h-80 w-full flex items-end justify-center gap-2 md:gap-4 mt-8 bg-black/30 rounded-xl p-4 md:p-8 border border-white/5 pt-12 relative">
        <div className="absolute top-4 left-4 text-xs font-mono text-gaming-muted flex items-center gap-4">
          <div className="flex items-center gap-1"><span className="w-3 h-3 bg-gaming-accent rounded-sm"></span> Comparing</div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 bg-gaming-primary rounded-sm"></span> Sorted</div>
        </div>

        {array.map((value, idx) => {
          // Calculate height relative to max value (max is around 100)
          const height = `${Math.max((value / 100) * 100, 10)}%`;
          
          return (
            <motion.div
              layout // Automatically animate position changes
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              key={value.toString() + "-" + idx} // Value might be same, force unique key for simpler layout anims when swapping
              className={`w-10 md:w-16 rounded-t-lg flex flex-col justify-end items-center pb-2 transition-colors duration-200 ${getBarColor(idx)}`}
              style={{ height }}
            >
              <span className={`font-mono text-xs md:text-sm font-bold mt-[-25px] absolute ${idx === currentIdx || idx === nextIdx ? 'text-white drop-shadow-[0_0_5px_rgba(255,255,255,1)]' : 'text-gaming-muted'}`}>
                {value}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Algorithm Implementation */}
      <div className="mt-8 bg-black/40 rounded-xl border border-white/5 p-6 relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gaming-primary to-transparent"></div>
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-gaming-primary">&lt;/&gt;</span> Algorithm Implementation
        </h3>
        <pre className="text-sm font-mono text-gray-300 overflow-x-auto p-4 bg-[#0d1117] rounded-lg border border-white/5 whitespace-pre">
{`function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    // Last i elements are already in place
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap adjacent elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`}
        </pre>
      </div>
      
    </div>
  );
};

export default BubbleSort;
