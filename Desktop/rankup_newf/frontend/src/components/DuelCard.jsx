import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Users } from 'lucide-react'

const DuelCard = ({ onJoin, isLoading = false, opponent = null }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass rounded-lg p-6 border border-dark-border hover:border-cyan-500/50 transition-all"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-cyan-500/20">
            <Zap size={24} className="text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">1v1 Duel</h3>
            <p className="text-sm text-gray-400">Challenge a player</p>
          </div>
        </div>
      </div>

      {opponent && (
        <div className="mb-6 p-4 rounded-lg bg-dark-card border border-dark-border">
          <div className="flex items-center gap-3">
            <Users size={20} className="text-purple-400" />
            <div className="flex-1">
              <p className="text-sm text-gray-400">Opponent</p>
              <p className="text-lg font-bold text-white">{opponent.username}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Skill Level</p>
              <p className="text-lg font-bold text-purple-400">{opponent.skillLevel}</p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2 mb-6 text-sm text-gray-400">
        <p>✓ Real-time quiz competition</p>
        <p>✓ 10 multiple-choice questions</p>
        <p>✓ Ranked scoring system</p>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onJoin}
        disabled={isLoading}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Joining...' : opponent ? 'Start Duel' : 'Join Queue'}
      </motion.button>
    </motion.div>
  )
}

export default DuelCard
