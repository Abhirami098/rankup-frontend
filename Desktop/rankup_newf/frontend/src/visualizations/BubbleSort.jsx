import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw } from 'lucide-react'

const BubbleSort = () => {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90, 88])
  const [comparing, setComparing] = useState([])
  const [swapped, setSwapped] = useState([])
  const [sorted, setSorted] = useState([])
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(500)
  const [stepCount, setStepCount] = useState(0)

  const bubbleSort = useCallback(async () => {
    setIsRunning(true)
    setStepCount(0)
    let arr = [...array]
    const n = arr.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isRunning) break

        setComparing([j, j + 1])
        setStepCount((prev) => prev + 1)

        await new Promise((resolve) => setTimeout(resolve, 600 - speed))

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          setSwapped([j, j + 1])
          setArray([...arr])

          await new Promise((resolve) => setTimeout(resolve, 300))
          setSwapped([])
        }
      }
      setSorted((prev) => [...prev, n - i - 1])
    }
    setSorted((prev) => [...prev, 0])
    setComparing([])
    setIsRunning(false)
  }, [array, speed, isRunning])

  const reset = () => {
    setArray([64, 34, 25, 12, 22, 11, 90, 88])
    setComparing([])
    setSwapped([])
    setSorted([])
    setIsRunning(false)
    setStepCount(0)
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-lg p-6 border border-dark-border">
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-2xl">🔄</span> Bubble Sort
        </h3>

        {/* Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
            <p className="text-sm text-gray-400">Time Complexity</p>
            <p className="text-lg font-bold text-cyan-400 font-mono">O(n²)</p>
          </div>
          <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
            <p className="text-sm text-gray-400">Space Complexity</p>
            <p className="text-lg font-bold text-purple-400 font-mono">O(1)</p>
          </div>
          <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
            <p className="text-sm text-gray-400">Steps</p>
            <p className="text-lg font-bold text-green-400">{stepCount}</p>
          </div>
          <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
            <p className="text-sm text-gray-400">Status</p>
            <p className="text-lg font-bold text-yellow-400">
              {sorted.length === array.length ? 'Complete' : isRunning ? 'Running' : 'Ready'}
            </p>
          </div>
        </div>

        {/* Visualization */}
        <div className="mb-6 p-6 bg-dark-card rounded-lg border border-dark-border flex items-flex-end justify-center gap-1 min-h-64">
          {array.map((value, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ y: 0 }}
              animate={{
                y: 0,
                backgroundColor: sorted.includes(idx)
                  ? '#10b981'
                  : comparing.includes(idx)
                  ? '#f59e0b'
                  : swapped.includes(idx)
                  ? '#ef4444'
                  : '#3b82f6',
              }}
              transition={{ duration: 0.3 }}
              style={{
                height: `${(value / Math.max(...array)) * 100}%`,
                minHeight: '40px',
                minWidth: '30px',
              }}
              className="rounded-t-md cursor-pointer shadow-lg"
            >
              <div className="flex items-end justify-center h-full pb-2">
                <span className="text-white text-xs font-bold">{value}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-2 block">Speed: {speed}</label>
            <input
              type="range"
              min="100"
              max="500"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={isRunning}
              className="w-full"
            />
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={bubbleSort}
              disabled={isRunning || sorted.length === array.length}
              className="flex-1 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Play size={20} /> Start
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsRunning(!isRunning)}
              disabled={stepCount === 0}
              className="flex-1 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Pause size={20} /> {isRunning ? 'Pause' : 'Resume'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={reset}
              className="flex-1 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={20} /> Reset
            </motion.button>
          </div>
        </div>
      </div>

      {/* Algorithm Explanation */}
      <div className="glass rounded-lg p-6 border border-dark-border">
        <h4 className="text-lg font-bold text-cyan-400 mb-4">Algorithm Explanation</h4>
        <div className="space-y-3 text-sm text-gray-300">
          <p>
            <span className="font-semibold text-white">Bubble Sort</span> is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.
          </p>
          <p>
            The algorithm gets its name because smaller elements "bubble" to the top of the list (beginning), and larger elements sink to the bottom (end).
          </p>
          <p>
            <span className="font-semibold text-white">Process:</span>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Compare adjacent elements</li>
            <li>Swap if the first is greater than the second</li>
            <li>Repeat until the array is sorted</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default BubbleSort
