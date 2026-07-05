import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Filter } from 'lucide-react'
import { userAPI } from '../services/api'
import LeaderboardTable from '../components/LeaderboardTable'

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(false)
  const [timeRange, setTimeRange] = useState('all-time')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    fetchLeaderboard()
  }, [timeRange, category])

  const fetchLeaderboard = async () => {
    setLoading(true)
    try {
      // mock data for demo
      const mockData = [
        {
          id: 1,
          username: 'CyberWizard',
          rank: 1,
          totalScore: 4890,
          title: 'Master',
          skillLevel: 'Advanced',
          duelsWon: 45,
        },
        {
          id: 2,
          username: 'CodeNinja',
          rank: 2,
          totalScore: 4560,
          title: 'Expert',
          skillLevel: 'Advanced',
          duelsWon: 42,
        },
        {
          id: 3,
          username: 'AlgoMaster',
          rank: 3,
          totalScore: 4320,
          title: 'Expert',
          skillLevel: 'Advanced',
          duelsWon: 40,
        },
        {
          id: 4,
          username: 'ByteDancer',
          rank: 4,
          totalScore: 3980,
          title: 'Expert',
          skillLevel: 'Intermediate',
          duelsWon: 38,
        },
        {
          id: 5,
          username: 'PixelPusher',
          rank: 5,
          totalScore: 3750,
          title: 'Scholar',
          skillLevel: 'Intermediate',
          duelsWon: 35,
        },
        {
          id: 6,
          username: 'DataDreamer',
          rank: 6,
          totalScore: 3520,
          title: 'Scholar',
          skillLevel: 'Intermediate',
          duelsWon: 32,
        },
        {
          id: 7,
          username: 'LogicLover',
          rank: 7,
          totalScore: 3290,
          title: 'Scholar',
          skillLevel: 'Intermediate',
          duelsWon: 29,
        },
        {
          id: 8,
          username: 'DebugQueen',
          rank: 8,
          totalScore: 3120,
          title: 'Scholar',
          skillLevel: 'Beginner',
          duelsWon: 26,
        },
        {
          id: 9,
          username: 'SyntaxSmith',
          rank: 9,
          totalScore: 2980,
          title: 'Scholar',
          skillLevel: 'Beginner',
          duelsWon: 23,
        },
        {
          id: 10,
          username: 'LambdaLion',
          rank: 10,
          totalScore: 2850,
          title: 'Beginner',
          skillLevel: 'Beginner',
          duelsWon: 20,
        },
      ]
      setLeaderboard(mockData)
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error)
    } finally {
      setLoading(false)
    }
  }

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
            <Trophy size={40} className="text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Global Leaderboard</h1>
          </div>
          <p className="text-gray-400">See where you rank among all RankUp players</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-lg p-6 border border-dark-border mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex items-center gap-2 text-gray-400">
              <Filter size={20} />
              <span className="font-semibold">Filters:</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Time Range */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 rounded-lg bg-dark-card border border-dark-border text-white focus:border-cyan-400 outline-none"
              >
                <option value="all-time">All Time</option>
                <option value="this-month">This Month</option>
                <option value="this-week">This Week</option>
                <option value="today">Today</option>
              </select>

              {/* Category */}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2 rounded-lg bg-dark-card border border-dark-border text-white focus:border-cyan-400 outline-none"
              >
                <option value="all">All Categories</option>
                <option value="algorithms">Algorithms</option>
                <option value="data-structures">Data Structures</option>
                <option value="systems">Systems Design</option>
                <option value="database">Database</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Leaderboard Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <LeaderboardTable users={leaderboard} isLoading={loading} />
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
        >
          {[
            {
              label: 'Total Players',
              value: '1,234',
              icon: '👥',
              color: 'cyan',
            },
            {
              label: 'Duels This Week',
              value: '5,678',
              icon: '⚡',
              color: 'purple',
            },
            {
              label: 'Master Players',
              value: '87',
              icon: '👑',
              color: 'yellow',
            },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="glass rounded-lg p-6 border border-dark-border text-center"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold text-${stat.color}-400`}>{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Leaderboard
