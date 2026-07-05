import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { Clock, Award, RotateCw } from 'lucide-react'
import { useSocket } from '../context/SocketContext'
import { useAuth } from '../context/AuthContext'
import QuestionCard from '../components/QuestionCard'

const DuelRoom = () => {
  const { duelId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { duelState, submitAnswer } = useSocket()
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [correctAnswer, setCorrectAnswer] = useState(null)
  const [duelEnded, setDuelEnded] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)

  // Mock questions for demo
  const mockQuestions = [
    {
      id: 1,
      questionText: 'What is the time complexity of binary search?',
      category: 'Algorithms',
      difficulty: 'Easy',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(n!)'],
      correctAnswer: 1,
    },
    {
      id: 2,
      questionText: 'Which data structure uses LIFO principle?',
      category: 'Data Structures',
      difficulty: 'Easy',
      options: ['Queue', 'Stack', 'Array', 'Tree'],
      correctAnswer: 1,
    },
    {
      id: 3,
      questionText: 'What is the maximum number of nodes in a binary tree of height h?',
      category: 'Trees',
      difficulty: 'Medium',
      options: ['h', 'h+1', '2^(h+1) - 1', '2^h'],
      correctAnswer: 2,
    },
  ]

  const currentQuestion = mockQuestions[duelState.questionIndex || 0] || mockQuestions[0]

  // Timer effect
  useEffect(() => {
    if (duelEnded || showResult) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAutoSubmit()
          return 30
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [duelEnded, showResult])

  const handleSelectAnswer = (index) => {
    if (!showResult && !duelEnded) {
      setSelectedAnswer(index)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    setCorrectAnswer(currentQuestion.correctAnswer)
    setShowResult(true)

    // Submit to server
    submitAnswer(duelState.questionIndex || 0, selectedAnswer, timeLeft)

    // Move to next question after delay
    setTimeout(() => {
      if ((duelState.questionIndex || 0) >= mockQuestions.length - 1) {
        setDuelEnded(true)
      } else {
        setSelectedAnswer(null)
        setShowResult(false)
        setTimeLeft(30)
      }
    }, 2000)
  }

  const handleAutoSubmit = () => {
    setCorrectAnswer(currentQuestion.correctAnswer)
    setShowResult(true)

    setTimeout(() => {
      if ((duelState.questionIndex || 0) >= mockQuestions.length - 1) {
        setDuelEnded(true)
      } else {
        setSelectedAnswer(null)
        setShowResult(false)
        setTimeLeft(30)
      }
    }, 2000)
  }

  const handleEndDuel = () => {
    navigate('/dashboard')
  }

  const timerColor = timeLeft > 10 ? 'cyan' : timeLeft > 5 ? 'yellow' : 'red'

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!duelEnded ? (
          <>
            {/* Header with Scoreboard */}
            <div className="mb-8 glass rounded-lg p-6 border border-dark-border">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {/* Player 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-center"
                >
                  <p className="text-sm text-gray-400 mb-2">You</p>
                  <p className="text-3xl font-bold text-cyan-400">{user?.username}</p>
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="mt-3 p-3 rounded-lg bg-cyan-500/20 border border-cyan-500/50"
                  >
                    <p className="text-2xl font-bold text-cyan-400">{duelState.userScore || 0}</p>
                  </motion.div>
                </motion.div>

                {/* VS */}
                <div className="flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-4xl font-bold text-gray-600"
                  >
                    ⚡
                  </motion.div>
                </div>

                {/* Player 2 */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-center"
                >
                  <p className="text-sm text-gray-400 mb-2">Opponent</p>
                  <p className="text-3xl font-bold text-purple-400">
                    {duelState.opponent?.username || 'Waiting...'}
                  </p>
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                    className="mt-3 p-3 rounded-lg bg-purple-500/20 border border-purple-500/50"
                  >
                    <p className="text-2xl font-bold text-purple-400">{duelState.opponentScore || 0}</p>
                  </motion.div>
                </motion.div>
              </div>

              {/* Progress and Timer */}
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-400 mb-2">
                    Question {(duelState.questionIndex || 0) + 1} of {mockQuestions.length}
                  </p>
                  <div className="w-full bg-dark-card rounded-full h-2">
                    <motion.div
                      animate={{
                        width: `${(((duelState.questionIndex || 0) + 1) / mockQuestions.length) * 100}%`,
                      }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    />
                  </div>
                </div>

                <motion.div
                  animate={{
                    scale: timeLeft <= 5 ? [1, 1.1, 1] : 1,
                  }}
                  transition={{ duration: 0.5, repeat: timeLeft <= 5 ? Infinity : 0 }}
                  className={`ml-6 p-4 rounded-lg font-bold text-2xl text-${timierColor}-400 flex items-center gap-2`}
                >
                  <Clock size={24} />
                  <span className={`text-${timierColor}-400`}>{timeLeft}s</span>
                </motion.div>
              </div>
            </div>

            {/* Question Card */}
            <motion.div
              key={duelState.questionIndex || 0}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <QuestionCard
                question={currentQuestion}
                questionNumber={(duelState.questionIndex || 0) + 1}
                totalQuestions={mockQuestions.length}
                onSelectAnswer={handleSelectAnswer}
                selectedAnswer={selectedAnswer}
                showResult={showResult}
                correctAnswer={correctAnswer}
                timeRemaining={timeLeft}
              />
            </motion.div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              {!showResult ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Answer
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`px-8 py-3 rounded-lg font-semibold text-white ${
                    selectedAnswer === correctAnswer
                      ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                      : 'bg-red-500/20 border border-red-500/50 text-red-400'
                  }`}
                >
                  {selectedAnswer === correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
                </motion.div>
              )}
            </div>
          </>
        ) : (
          /* Duel Ended */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-96"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mb-8"
            >
              <Award size={80} className="text-yellow-400" />
            </motion.div>

            <h2 className="text-4xl font-bold text-white mb-2">Duel Complete!</h2>

            <div className="mt-8 glass rounded-lg p-8 border border-dark-border max-w-md w-full">
              <div className="space-y-6">
                {/* Your Score */}
                <div className="text-center">
                  <p className="text-gray-400 mb-2">Your Score</p>
                  <p className="text-5xl font-bold text-cyan-400">{duelState.userScore || 0}</p>
                </div>

                <div className="h-px bg-dark-border"></div>

                {/* Opponent Score */}
                <div className="text-center">
                  <p className="text-gray-400 mb-2">Opponent Score</p>
                  <p className="text-5xl font-bold text-purple-400">{duelState.opponentScore || 0}</p>
                </div>

                <div className="h-px bg-dark-border"></div>

                {/* Result */}
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className={`text-center p-4 rounded-lg ${
                    (duelState.userScore || 0) > (duelState.opponentScore || 0)
                      ? 'bg-green-500/20 border border-green-500/50'
                      : (duelState.userScore || 0) < (duelState.opponentScore || 0)
                      ? 'bg-red-500/20 border border-red-500/50'
                      : 'bg-yellow-500/20 border border-yellow-500/50'
                  }`}
                >
                  <p className={`text-2xl font-bold ${
                    (duelState.userScore || 0) > (duelState.opponentScore || 0)
                      ? 'text-green-400'
                      : (duelState.userScore || 0) < (duelState.opponentScore || 0)
                      ? 'text-red-400'
                      : 'text-yellow-400'
                  }`}>
                    {(duelState.userScore || 0) > (duelState.opponentScore || 0)
                      ? '🎉 Victory!'
                      : (duelState.userScore || 0) < (duelState.opponentScore || 0)
                      ? '🎯 Defeat'
                      : '🤝 Draw'}
                  </p>
                </motion.div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEndDuel}
                className="w-full mt-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
              >
                Back to Dashboard
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default DuelRoom
