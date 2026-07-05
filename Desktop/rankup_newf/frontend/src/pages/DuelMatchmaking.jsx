import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Clock, Users, Zap } from 'lucide-react'
import { useSocket } from '../context/SocketContext'
import { useAuth } from '../context/AuthContext'

const DuelMatchmaking = () => {
  const { user } = useAuth()
  const { joinQueue, leaveQueue, duelState } = useSocket()
  const navigate = useNavigate()
  const [waitingTime, setWaitingTime] = useState(0)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  useEffect(() => {
    if (duelState.inQueue) {
      const timer = setInterval(() => {
        setWaitingTime((prev) => prev + 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [duelState.inQueue])

  useEffect(() => {
    if (duelState.matched && duelState.duelId) {
      // Redirect to duel room after a short delay
      setTimeout(() => {
        navigate(`/duel-room/${duelState.duelId}`)
      }, 500)
    }
  }, [duelState.matched, duelState.duelId, navigate])

  const handleJoinQueue = () => {
    setWaitingTime(0)
    joinQueue()
  }

  const handleCancel = () => {
    leaveQueue()
    setShowCancelConfirm(false)
    setWaitingTime(0)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!duelState.inQueue && !duelState.matched ? (
          <>
            {/* Waiting to Join */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-4xl font-bold text-white mb-2">Enter the Arena</h1>
              <p className="text-gray-400">Challenge other players in real-time duels</p>
            </motion.div>

            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            >
              {[
                {
                  icon: Zap,
                  title: 'Quick Matchmaking',
                  desc: 'Get matched with players of similar skill level',
                  color: 'cyan',
                },
                {
                  icon: Clock,
                  title: '10 Questions',
                  desc: 'Answer 10 multiple-choice questions',
                  color: 'purple',
                },
                {
                  icon: Users,
                  title: 'Real-time Dueling',
                  desc: 'Compete head-to-head with live scoring',
                  color: 'green',
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass rounded-lg p-6 border border-dark-border"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <item.icon
                      size={32}
                      className={`text-${item.color}-400 mb-4`}
                    />
                  </motion.div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Join Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="max-w-lg mx-auto"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleJoinQueue}
                className="w-full py-6 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              >
                <Zap className="inline mr-2 mb-1" />
                Join Queue
              </motion.button>
              <p className="text-center text-gray-400 mt-4 text-sm">
                Average wait time: 30-60 seconds
              </p>
            </motion.div>

            {/* How It Works */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-16 glass rounded-lg p-8 border border-dark-border"
            >
              <h3 className="text-xl font-bold text-white mb-6">How It Works</h3>
              <div className="space-y-4">
                {[
                  'Join the matchmaking queue and wait for an opponent',
                  'You\'ll be matched with a player of similar skill level',
                  'Answer 10 questions before your opponent',
                  'Earn points for correct answers and speed',
                  'The player with the highest score wins the duel',
                  'Check your results and climb the leaderboard',
                ].map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-white">
                      {idx + 1}
                    </div>
                    <p className="text-gray-300">{step}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        ) : duelState.inQueue && !duelState.matched ? (
          /* Waiting for Opponent */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-96"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mb-8"
            >
              <Zap size={48} className="text-white" />
            </motion.div>

            <h2 className="text-3xl font-bold text-white mb-2">Finding Opponent...</h2>
            <p className="text-gray-400 text-lg mb-8">Waiting time: {formatTime(waitingTime)}</p>

            {/* Animated dots */}
            <motion.div className="flex gap-2 mb-12">
              {[0, 1, 2].map((dot) => (
                <motion.div
                  key={dot}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 1,
                    delay: dot * 0.2,
                    repeat: Infinity,
                  }}
                  className="w-3 h-3 rounded-full bg-cyan-400"
                />
              ))}
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCancelConfirm(true)}
              className="px-8 py-3 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-colors border border-red-600/50 font-semibold"
            >
              Cancel
            </motion.button>

            {/* Cancel Confirmation */}
            {showCancelConfirm && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              >
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="glass rounded-lg p-8 border border-dark-border max-w-sm"
                >
                  <h3 className="text-xl font-bold text-white mb-4">Cancel Queue?</h3>
                  <p className="text-gray-300 mb-6">Are you sure you want to leave the queue?</p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleCancel}
                      className="flex-1 py-2 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 font-semibold transition-colors"
                    >
                      Leave
                    </button>
                    <button
                      onClick={() => setShowCancelConfirm(false)}
                      className="flex-1 py-2 rounded-lg bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 font-semibold transition-colors"
                    >
                      Stay
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          /* Opponent Found */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-96 gap-8"
          >
            <motion.h2
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
            >
              ⚡ Match Found! ⚡
            </motion.h2>

            {duelState.opponent && (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
                className="glass rounded-lg p-8 border border-cyan-500/50 max-w-md w-full"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👤</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{duelState.opponent.username}</h3>
                  <p className="text-gray-400 mb-4">{duelState.opponent.skillLevel}</p>

                  <div className="space-y-2 text-sm text-gray-400">
                    <p>Rank: #{duelState.opponent.rank}</p>
                    <p>Win Rate: {duelState.opponent.winRate}%</p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-2xl font-bold text-cyan-400"
            >
              Starting in 3...
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default DuelMatchmaking
