import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw } from 'lucide-react'

const BinarySearch = () => {
  const [array] = useState([4, 8, 12, 16, 23, 28, 35, 42, 45, 50])
  const [target, setTarget] = useState('23')
  const [left, setLeft] = useState(-1)
  const [right, setRight] = useState(-1)
  const [mid, setMid] = useState(-1)
  const [foundIndex, setFoundIndex] = useState(-1)
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(500)
  const [stepCount, setStepCount] = useState(0)
  const [searchCompleted, setSearchCompleted] = useState(false)

  const binarySearch = useCallback(async () => {
    setIsRunning(true)
    setStepCount(0)
    setFoundIndex(-1)
    setSearchCompleted(false)
    const searchValue = parseInt(target)

    let l = 0
    let r = array.length - 1
    let steps = 0

    while (l <= r) {
      const midIdx = Math.floor((l + r) / 2)
      setLeft(l)
      setRight(r)
      setMid(midIdx)
      setStepCount((prev) => prev + 1)

      await new Promise((resolve) => setTimeout(resolve, 600 - speed))

      if (array[midIdx] === searchValue) {
        setFoundIndex(midIdx)
        setSearchCompleted(true)
        setIsRunning(false)
        return
      } else if (array[midIdx] < searchValue) {
        l = midIdx + 1
      } else {
        r = midIdx - 1
      }
    }

    setMid(-1)
    setSearchCompleted(true)
    setIsRunning(false)
  }, [array, target, speed])

  const reset = () => {
    setLeft(-1)
    setRight(-1)
    setMid(-1)
    setFoundIndex(-1)
    setIsRunning(false)
    setStepCount(0)
    setSearchCompleted(false)
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-lg p-6 border border-dark-border">
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-2xl">🎯</span> Binary Search
        </h3>

        {/* Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
            <p className="text-sm text-gray-400">Time Complexity</p>
            <p className="text-lg font-bold text-cyan-400 font-mono">O(log n)</p>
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
              {foundIndex !== -1
                ? 'Found!'
                : searchCompleted
                ? 'Not Found'
                : isRunning
                ? 'Searching'
                : 'Ready'}
            </p>
          </div>
        </div>

        {/* Target Input */}
        <div className="mb-6">
          <label className="text-sm text-gray-400 mb-2 block">Target: {target}</label>
          <div className="flex gap-3">
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              disabled={isRunning}
              className="flex-1 px-4 py-2 rounded-lg bg-dark-card border border-dark-border text-white focus:border-cyan-400 outline-none"
            />
            <div className="text-sm text-gray-400 py-2">
              Choose a number from the sorted array
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="mb-6 p-6 bg-dark-card rounded-lg border border-dark-border">
          <div className="flex flex-wrap gap-2 justify-center">
            {array.map((value, idx) => {
              let bgColor = '#3b82f6'
              let scale = 1

              if (foundIndex === idx) {
                bgColor = '#10b981'
                scale = 1.2
              } else if (mid === idx) {
                bgColor = '#f59e0b'
                scale = 1.1
              } else if (left !== -1 && right !== -1) {
                if (idx < left || idx > right) {
                  bgColor = '#6b7280'
                } else if (idx === left || idx === right) {
                  bgColor = '#8b5cf6'
                }
              }

              return (
                <motion.div
                  key={idx}
                  animate={{
                    scale,
                    backgroundColor: bgColor,
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-lg flex items-center justify-center font-bold text-white shadow-lg cursor-pointer hover:scale-110"
                >
                  {value}
                </motion.div>
              )
            })}
          </div>
          {left !== -1 && right !== -1 && (
            <div className="mt-4 text-sm text-gray-400 text-center">
              <p>Left: {left} | Right: {right} {mid !== -1 && `| Mid: ${mid}`}</p>
            </div>
          )}
        </div>

        {/* Found Message */}
        {foundIndex !== -1 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50"
          >
            <p className="text-green-400 font-semibold">
              ✓ Found {target} at index {foundIndex}! (Completed in {stepCount} steps)
            </p>
          </motion.div>
        )}

        {searchCompleted && foundIndex === -1 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50"
          >
            <p className="text-red-400 font-semibold">
              ✗ {target} not found in the array (Completed in {stepCount} steps)
            </p>
          </motion.div>
        )}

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
              onClick={binarySearch}
              disabled={isRunning || searchCompleted}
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
            <span className="font-semibold text-white">Binary Search</span> is a highly efficient search algorithm that works by repeatedly dividing the search interval in half. It requires the array to be sorted.
          </p>
          <p>
            <span className="font-semibold text-white">Process:</span>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Find the middle element</li>
            <li>If it matches the target, return the index</li>
            <li>If target is smaller, search the left half</li>
            <li>If target is larger, search the right half</li>
            <li>Repeat until element is found or interval is empty</li>
          </ul>
          <p className="mt-2">
            <span className="font-semibold text-white">Requirement:</span> Array must be sorted
          </p>
          <p>
            <span className="font-semibold text-white">Advantage:</span> Much faster than linear search (log n vs n)
          </p>
        </div>
      </div>
    </div>
  )
}

export default BinarySearch
