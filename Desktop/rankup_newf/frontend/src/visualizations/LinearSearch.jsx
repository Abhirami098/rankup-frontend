import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw } from 'lucide-react'

const LinearSearch = () => {
  const [array] = useState([15, 23, 8, 42, 16, 4, 9, 35, 28, 12])
  const [target, setTarget] = useState('16')
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [foundIndex, setFoundIndex] = useState(-1)
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(500)
  const [stepCount, setStepCount] = useState(0)
  const [searchCompleted, setSearchCompleted] = useState(false)

  const linearSearch = useCallback(async () => {
    setIsRunning(true)
    setStepCount(0)
    setFoundIndex(-1)
    setSearchCompleted(false)
    const searchValue = parseInt(target)

    for (let i = 0; i < array.length; i++) {
      setCurrentIndex(i)
      setStepCount((prev) => prev + 1)

      await new Promise((resolve) => setTimeout(resolve, 600 - speed))

      if (array[i] === searchValue) {
        setFoundIndex(i)
        setSearchCompleted(true)
        setIsRunning(false)
        return
      }
    }

    setCurrentIndex(-1)
    setSearchCompleted(true)
    setIsRunning(false)
  }, [array, target, speed])

  const reset = () => {
    setCurrentIndex(-1)
    setFoundIndex(-1)
    setIsRunning(false)
    setStepCount(0)
    setSearchCompleted(false)
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-lg p-6 border border-dark-border">
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-2xl">🔍</span> Linear Search
        </h3>

        {/* Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
            <p className="text-sm text-gray-400">Time Complexity</p>
            <p className="text-lg font-bold text-cyan-400 font-mono">O(n)</p>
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
              Choose a number from the array above
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="mb-6 p-6 bg-dark-card rounded-lg border border-dark-border">
          <div className="flex flex-wrap gap-3 justify-center">
            {array.map((value, idx) => (
              <motion.div
                key={idx}
                animate={{
                  scale: currentIndex === idx ? 1.2 : foundIndex === idx ? 1.15 : 1,
                  backgroundColor:
                    foundIndex === idx
                      ? '#10b981'
                      : currentIndex === idx
                      ? '#f59e0b'
                      : '#3b82f6',
                }}
                transition={{ duration: 0.3 }}
                className="w-16 h-16 rounded-lg flex items-center justify-center font-bold text-white shadow-lg cursor-pointer hover:scale-125"
              >
                {value}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Found Message */}
        {foundIndex !== -1 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50"
          >
            <p className="text-green-400 font-semibold">
              ✓ Found {target} at index {foundIndex}!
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
              ✗ {target} not found in the array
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
              onClick={linearSearch}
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
            <span className="font-semibold text-white">Linear Search</span> is the simplest search algorithm that works by checking each element of the array sequentially until the target element is found or the end of the array is reached.
          </p>
          <p>
            <span className="font-semibold text-white">Process:</span>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Start from the first element</li>
            <li>Compare current element with target</li>
            <li>If match found, return the index</li>
            <li>If not found, move to the next element</li>
            <li>Repeat until element is found or array ends</li>
          </ul>
          <p className="mt-2">
            <span className="font-semibold text-white">Advantage:</span> Works on both sorted and unsorted arrays
          </p>
        </div>
      </div>
    </div>
  )
}

export default LinearSearch
