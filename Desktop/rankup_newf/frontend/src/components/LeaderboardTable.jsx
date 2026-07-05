import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Target, TrendingUp } from 'lucide-react'

const LeaderboardTable = ({ users = [], isLoading = false }) => {
  const getTitleIcon = (title) => {
    const titles = {
      'Beginner': '🌱',
      'Scholar': '📚',
      'Expert': '🎯',
      'Master': '👑',
    }
    return titles[title] || '⭐'
  }

  const getTitleColor = (title) => {
    const colors = {
      'Beginner': 'text-green-400',
      'Scholar': 'text-blue-400',
      'Expert': 'text-purple-400',
      'Master': 'text-yellow-400',
    }
    return colors[title] || 'text-gray-400'
  }

  if (isLoading) {
    return (
      <div className="glass rounded-lg p-8 border border-dark-border">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-dark-card rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass rounded-lg border border-dark-border overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-6 py-4 border-b border-dark-border">
        <div className="flex items-center gap-3 mb-2">
          <Trophy size={24} className="text-yellow-400" />
          <h3 className="text-xl font-bold text-white">Top Players</h3>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-dark-card border-b border-dark-border sticky top-0">
            <tr className="text-left text-sm font-semibold text-gray-400">
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Player</th>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Skill Level</th>
              <th className="px-6 py-4 text-right">Duels Won</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className={`border-b border-dark-border hover:bg-dark-card/50 transition-colors ${
                    index < 3 ? 'bg-dark-card/30' : ''
                  }`}
                >
                  {/* Rank */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 font-bold text-white">
                      {index < 3 && (
                        <span className="text-lg">
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                        </span>
                      )}
                      {index >= 3 && <span>#{index + 1}</span>}
                    </div>
                  </td>

                  {/* Player Name */}
                  <td className="px-6 py-4">
                    <p className="font-semibold text-white">{user.username}</p>
                  </td>

                  {/* Title */}
                  <td className="px-6 py-4">
                    <span className={`font-semibold flex items-center gap-2 ${getTitleColor(user.title)}`}>
                      {getTitleIcon(user.title)}
                      {user.title}
                    </span>
                  </td>

                  {/* Score */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Target size={18} className="text-yellow-400" />
                      <span className="font-bold text-lg text-yellow-400">
                        {user.totalScore?.toLocaleString() || 0}
                      </span>
                    </div>
                  </td>

                  {/* Skill Level */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      <span className="text-cyan-400 font-medium">{user.skillLevel}</span>
                    </div>
                  </td>

                  {/* Duels Won */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <TrendingUp size={18} className="text-green-400" />
                      <span className="font-bold text-green-400">{user.duelsWon || 0}</span>
                    </div>
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                  No players found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default LeaderboardTable
