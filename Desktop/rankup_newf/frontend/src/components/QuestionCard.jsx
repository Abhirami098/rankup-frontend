import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, Clock } from 'lucide-react'

const QuestionCard = ({
  question,
  questionNumber,
  totalQuestions,
  onSelectAnswer,
  selectedAnswer = null,
  showResult = false,
  correctAnswer = null,
  timeRemaining = null,
}) => {
  const getOptionStatus = (index) => {
    if (!showResult) return null
    if (index === correctAnswer) return 'correct'
    if (index === selectedAnswer && index !== correctAnswer) return 'incorrect'
    return null
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const optionVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 },
    }),
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass rounded-lg p-8 border border-dark-border"
    >
      {/* Question Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-sm font-semibold text-cyan-400 mb-2">
            Question {questionNumber} of {totalQuestions}
          </p>
          <h2 className="text-2xl font-bold text-white max-w-2xl">{question?.questionText}</h2>
        </div>
        {timeRemaining !== null && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-500/20">
            <Clock size={20} className="text-pink-400" />
            <span className="font-bold text-pink-400">{timeRemaining}s</span>
          </div>
        )}
      </div>

      {/* Difficulty and Category */}
      <div className="flex gap-3 mb-6">
        <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium">
          {question?.category}
        </span>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          question?.difficulty === 'Easy'
            ? 'bg-green-500/20 text-green-400'
            : question?.difficulty === 'Medium'
            ? 'bg-yellow-500/20 text-yellow-400'
            : 'bg-red-500/20 text-red-400'
        }`}>
          {question?.difficulty}
        </span>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question?.options?.map((option, index) => {
          const status = getOptionStatus(index)
          const isSelected = selectedAnswer === index
          
          let optionClass = 'glass border-dark-border hover:border-cyan-500/50'
          if (status === 'correct') {
            optionClass = 'glass border-2 border-green-500 bg-green-500/10'
          } else if (status === 'incorrect') {
            optionClass = 'glass border-2 border-red-500 bg-red-500/10'
          } else if (isSelected && !showResult) {
            optionClass = 'glass border-2 border-cyan-400 bg-cyan-500/10'
          }

          return (
            <motion.button
              key={index}
              custom={index}
              variants={optionVariants}
              initial="hidden"
              animate="visible"
              onClick={() => !showResult && onSelectAnswer(index)}
              disabled={showResult}
              className={`w-full p-4 rounded-lg border transition-all text-left ${optionClass} ${
                showResult ? 'cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${
                    status === 'correct'
                      ? 'border-green-500 bg-green-500/20 text-green-400'
                      : status === 'incorrect'
                      ? 'border-red-500 bg-red-500/20 text-red-400'
                      : isSelected
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400'
                      : 'border-gray-600 text-gray-400'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="text-lg text-white">{option}</span>
                </div>

                {showResult && (
                  <div>
                    {status === 'correct' && (
                      <CheckCircle size={24} className="text-green-400" />
                    )}
                    {status === 'incorrect' && (
                      <XCircle size={24} className="text-red-400" />
                    )}
                  </div>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

export default QuestionCard
