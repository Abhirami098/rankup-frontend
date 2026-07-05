import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Zap } from 'lucide-react'
import BubbleSort from '../visualizations/BubbleSort'
import LinearSearch from '../visualizations/LinearSearch'
import BinarySearch from '../visualizations/BinarySearch'

const Visualizations = () => {
  const [activeViz, setActiveViz] = useState('bubble-sort')

  const visualizations = [
    {
      id: 'bubble-sort',
      name: 'Bubble Sort',
      icon: '🔄',
      description: 'A simple sorting algorithm that repeatedly steps through the list and swaps adjacent elements if they are in wrong order.',
      component: BubbleSort,
      difficulty: 'Easy',
      category: 'Sorting',
    },
    {
      id: 'linear-search',
      name: 'Linear Search',
      icon: '🔍',
      description: 'A simple search algorithm that checks each element sequentially until the target is found.',
      component: LinearSearch,
      difficulty: 'Easy',
      category: 'Searching',
    },
    {
      id: 'binary-search',
      name: 'Binary Search',
      icon: '🎯',
      description: 'An efficient search algorithm that divides the search interval in half with each iteration.',
      component: BinarySearch,
      difficulty: 'Medium',
      category: 'Searching',
    },
  ]

  const ActiveComponent = visualizations.find((v) => v.id === activeViz)?.component

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <BookOpen size={40} className="text-purple-400" />
            <h1 className="text-4xl font-bold text-white">Algorithm Visualizations</h1>
          </div>
          <p className="text-gray-400">Learn algorithms through interactive visualizations</p>
        </motion.div>

        {/* Visualization Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-lg p-6 border border-dark-border mb-8 overflow-x-auto"
        >
          <div className="flex gap-4 flex-nowrap pb-2">
            {visualizations.map((viz, idx) => (
              <motion.button
                key={viz.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setActiveViz(viz.id)}
                className={`flex-shrink-0 px-6 py-4 rounded-lg border-2 transition-all whitespace-nowrap ${
                  activeViz === viz.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500 text-cyan-400'
                    : 'bg-dark-card border-dark-border text-gray-400 hover:border-cyan-500/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{viz.icon}</span>
                  <div className="text-left">
                    <p className="font-bold">{viz.name}</p>
                    <p className="text-xs opacity-75">{viz.difficulty}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Main Visualization Area */}
        <AnimatePresence mode="wait">
          {ActiveComponent && (
            <motion.div
              key={activeViz}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <ActiveComponent />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Learning Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 glass rounded-lg p-8 border border-dark-border"
        >
          <h3 className="text-xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
            <Zap size={24} /> Learning Tips
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-white">How to Use Visualizations</h4>
              <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside">
                <li>Click Start to begin the animation</li>
                <li>Adjust the speed slider to go faster or slower</li>
                <li>Use Pause/Resume to analyze specific steps</li>
                <li>Click Reset to restart the visualization</li>
                <li>Watch the colors change - they indicate algorithm state</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-white">Color Legend</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-blue-500"></div>
                  <span className="text-gray-300">Unsorted / Not Checked</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-yellow-400"></div>
                  <span className="text-gray-300">Currently Comparing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-red-500"></div>
                  <span className="text-gray-300">Wrong Answer</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-green-500"></div>
                  <span className="text-gray-300">Sorted / Found</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Practice Suggestion */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 p-6 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50"
        >
          <p className="text-cyan-300">
            💡 <span className="font-semibold">Pro Tip:</span> After understanding the algorithm through visualization, try implementing it yourself in code. Understanding the visualization is step one to mastery!
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Visualizations
