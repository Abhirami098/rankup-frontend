import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, Trophy, TrendingUp, Plus, BookOpen, Users, Award } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import DuelCard from '../components/DuelCard'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalScore: 2450,
    skillLevel: 'Expert',
    rank: 7,
    duelsWon: 24,
    duelsPlayed: 35,
    winRate: 68.6,
    currentStreak: 5,
  })

  const duelHistory = [
    {
      id: 1,
      opponent: 'AlexCode',
      result: 'Won',
      score: '8/10',
      date: '2 hours ago',
    },
    {
      id: 2,
      opponent: 'ByteMaster',
      result: 'Lost',
      score: '6/10',
      date: '5 hours ago',
    },
    {
      id: 3,
      opponent: 'CodeNinja',
      result: 'Won',
      score: '9/10',
      date: '1 day ago',
    },
    {
      id: 4,
      opponent: 'PixelArtist',
      result: 'Won',
      score: '7/10',
      date: '2 days ago',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">{user?.username}</span>!
          </h1>
          <p className="text-gray-400">Ready to climb the leaderboard?</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {/* Skill Level */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-lg p-6 border border-dark-border hover:border-cyan-500/50 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-400">Skill Level</h3>
              <TrendingUp size={20} className="text-cyan-400 group-hover:animate-bounce" />
            </div>
            <p className="text-3xl font-bold text-cyan-400">{stats.skillLevel}</p>
            <p className="text-xs text-gray-500 mt-2">Keep playing to advance</p>
          </motion.div>

          {/* Current Rank */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-lg p-6 border border-dark-border hover:border-yellow-500/50 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-400">Current Rank</h3>
              <Trophy size={20} className="text-yellow-400 group-hover:animate-bounce" />
            </div>
            <p className="text-3xl font-bold text-yellow-400">#{stats.rank}</p>
            <p className="text-xs text-gray-500 mt-2">Out of 1,234 players</p>
          </motion.div>

          {/* Total Score */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-lg p-6 border border-dark-border hover:border-green-500/50 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-400">Total Score</h3>
              <Zap size={20} className="text-green-400 group-hover:animate-bounce" />
            </div>
            <p className="text-3xl font-bold text-green-400">{stats.totalScore}</p>
            <p className="text-xs text-gray-500 mt-2">From 35 duels played</p>
          </motion.div>

          {/* Win Rate */}
          <motion.div
            variants={itemVariants}
            className="glass rounded-lg p-6 border border-dark-border hover:border-purple-500/50 transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-400">Win Rate</h3>
              <Trophy size={20} className="text-purple-400 group-hover:animate-bounce" />
            </div>
            <p className="text-3xl font-bold text-purple-400">{stats.winRate}%</p>
            <p className="text-xs text-gray-500 mt-2">24 wins from 35 duels</p>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Duel Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="lg:col-span-1"
          >
            <DuelCard isLoading={false} />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-lg p-6 border border-dark-border h-full">
              <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  to="/leaderboard"
                  className="p-4 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 hover:border-cyan-400 transition-all group cursor-pointer"
                >
                  <Users size={24} className="text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-white mb-1">View Leaderboard</h4>
                  <p className="text-sm text-gray-400">Check top players</p>
                </Link>

                <Link
                  to="/visualizations"
                  className="p-4 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/50 hover:border-purple-400 transition-all group cursor-pointer"
                >
                  <BookOpen size={24} className="text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-white mb-1">Learn Algorithms</h4>
                  <p className="text-sm text-gray-400">Interactive visualizations</p>
                </Link>

                <Link
                  to="/skill-assessment"
                  className="p-4 rounded-lg bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/50 hover:border-amber-400 transition-all group cursor-pointer"
                >
                  <Award size={24} className="text-amber-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-white mb-1">Assess Your Skills</h4>
                  <p className="text-sm text-gray-400">Find your skill level</p>
                </Link>

                <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 group cursor-pointer opacity-50">
                  <Zap size={24} className="text-yellow-400 mb-3" />
                  <h4 className="font-semibold text-white mb-1">Daily Challenge</h4>
                  <p className="text-sm text-gray-400">Coming soon</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Duel History */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
          className="glass rounded-lg p-6 border border-dark-border"
        >
          <h3 className="text-xl font-bold text-white mb-6">Recent Duels</h3>
          <div className="space-y-3">
            {duelHistory.map((duel, idx) => (
              <motion.div
                key={duel.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 rounded-lg bg-dark-card border border-dark-border hover:border-cyan-500/50 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex-1">
                  <p className="text-white font-semibold">{duel.opponent}</p>
                  <p className="text-sm text-gray-400">{duel.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold mb-1 ${duel.result === 'Won' ? 'text-green-400' : 'text-red-400'}`}>
                    {duel.result}
                  </p>
                  <p className="text-sm text-gray-400">{duel.score}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Link
            to="/leaderboard"
            className="mt-6 block w-full py-3 text-center rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 text-cyan-400 font-semibold hover:border-cyan-400 transition-all"
          >
            View All Duels
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
