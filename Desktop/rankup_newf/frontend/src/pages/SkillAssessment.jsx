import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Zap, BookOpen, Code } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { skillAssessmentAPI } from '../services/api'

const SkillAssessment = () => {
  const navigate = useNavigate()
  const { user, updateUserSkillLevel } = useAuth()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [skillLevel, setSkillLevel] = useState(null)

  const assessmentQuestions = [
    {
      id: 1,
      category: 'Basics',
      difficulty: 'Easy',
      question: 'What is a variable?',
      options: [
        { text: 'A named storage location that holds a value', correct: true, weight: 1 },
        { text: 'A mathematical equation', correct: false, weight: 0 },
        { text: 'A function that performs calculations', correct: false, weight: 0 },
        { text: 'A type of loop', correct: false, weight: 0 }
      ]
    },
    {
      id: 2,
      category: 'Data Structures',
      difficulty: 'Easy',
      question: 'Which of the following is a linear data structure?',
      options: [
        { text: 'Tree', correct: false, weight: 0 },
        { text: 'Graph', correct: false, weight: 0 },
        { text: 'Array', correct: true, weight: 1 },
        { text: 'Binary Tree', correct: false, weight: 0 }
      ]
    },
    {
      id: 3,
      category: 'Algorithms',
      difficulty: 'Easy',
      question: 'What is the purpose of sorting?',
      options: [
        { text: 'To arrange elements in a specific order', correct: true, weight: 1 },
        { text: 'To delete elements', correct: false, weight: 0 },
        { text: 'To add new elements', correct: false, weight: 0 },
        { text: 'To find the largest element', correct: false, weight: 0 }
      ]
    },
    {
      id: 4,
      category: 'Programming',
      difficulty: 'Easy',
      question: 'What does OOP stand for?',
      options: [
        { text: 'Object-Oriented Programming', correct: true, weight: 1 },
        { text: 'Open Output Protocol', correct: false, weight: 0 },
        { text: 'Operational Optimization Process', correct: false, weight: 0 },
        { text: 'Online Operating Procedure', correct: false, weight: 0 }
      ]
    },
    {
      id: 5,
      category: 'Time Complexity',
      difficulty: 'Medium',
      question: 'What is the time complexity of binary search?',
      options: [
        { text: 'O(n)', correct: false, weight: 0 },
        { text: 'O(log n)', correct: true, weight: 2 },
        { text: 'O(n²)', correct: false, weight: 0 },
        { text: 'O(1)', correct: false, weight: 0 }
      ]
    },
    {
      id: 6,
      category: 'Data Structures',
      difficulty: 'Medium',
      question: 'What is the main disadvantage of arrays?',
      options: [
        { text: 'Fixed size and slow insertion/deletion', correct: true, weight: 2 },
        { text: 'Slow access time', correct: false, weight: 0 },
        { text: 'Cannot store different data types', correct: false, weight: 0 },
        { text: 'Requires more memory than linked lists', correct: false, weight: 0 }
      ]
    },
    {
      id: 7,
      category: 'Algorithms',
      difficulty: 'Medium',
      question: 'Which sorting algorithm is most efficient for large datasets?',
      options: [
        { text: 'Bubble Sort', correct: false, weight: 0 },
        { text: 'Merge Sort or Quick Sort', correct: true, weight: 2 },
        { text: 'Selection Sort', correct: false, weight: 0 },
        { text: 'Insertion Sort', correct: false, weight: 0 }
      ]
    },
    {
      id: 8,
      category: 'Programming Concepts',
      difficulty: 'Medium',
      question: 'What is the difference between pass by value and pass by reference?',
      options: [
        { text: 'Pass by value copies the value, pass by reference passes the memory address', correct: true, weight: 2 },
        { text: 'There is no difference', correct: false, weight: 0 },
        { text: 'Pass by value is only for integers', correct: false, weight: 0 },
        { text: 'Pass by reference is slower', correct: false, weight: 0 }
      ]
    },
    {
      id: 9,
      category: 'Design Patterns',
      difficulty: 'Hard',
      question: 'What is the time complexity of a well-balanced BST search operation?',
      options: [
        { text: 'O(n)', correct: false, weight: 0 },
        { text: 'O(log n)', correct: true, weight: 3 },
        { text: 'O(n²)', correct: false, weight: 0 },
        { text: 'O(1)', correct: false, weight: 0 }
      ]
    },
    {
      id: 10,
      category: 'Advanced Algorithms',
      difficulty: 'Hard',
      question: 'What is the space complexity of merge sort?',
      options: [
        { text: 'O(1)', correct: false, weight: 0 },
        { text: 'O(n)', correct: true, weight: 3 },
        { text: 'O(log n)', correct: false, weight: 0 },
        { text: 'O(n²)', correct: false, weight: 0 }
      ]
    },
    {
      id: 11,
      category: 'Advanced Concepts',
      difficulty: 'Hard',
      question: 'What is the purpose of dynamic programming?',
      options: [
        { text: 'To solve problems with overlapping subproblems by storing results', correct: true, weight: 3 },
        { text: 'To define functions at runtime', correct: false, weight: 0 },
        { text: 'To change program behavior dynamically', correct: false, weight: 0 },
        { text: 'To optimize memory usage only', correct: false, weight: 0 }
      ]
    },
    {
      id: 12,
      category: 'System Design',
      difficulty: 'Hard',
      question: 'What is a hash collision and how is it typically handled?',
      options: [
        { text: 'When two different keys hash to the same value; handled by chaining or open addressing', correct: true, weight: 3 },
        { text: 'When a hash function crashes', correct: false, weight: 0 },
        { text: 'It cannot be handled', correct: false, weight: 0 },
        { text: 'By using more memory', correct: false, weight: 0 }
      ]
    }
  ]

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer)
    setShowResult(true)

    // Calculate score based on correctness and weight
    if (answer.correct) {
      setScore(score + answer.weight)
    }

    setTimeout(() => {
      if (currentQuestion < assessmentQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        completeAssessment()
      }
    }, 1500)
  }

  const completeAssessment = async () => {
    // Calculate skill level based on score
    // Max possible score: (1+1+1+1)*4 + (2+2+2+2)*4 + (3+3+3+3)*4 = 4*4 + 8*4 + 12*4 = 16 + 32 + 48 = 96
    const maxScore = assessmentQuestions.reduce((sum, q) => 
      sum + Math.max(...q.options.map(o => o.weight)), 0
    )

    const percentage = (score / maxScore) * 100

    let level = 'Beginner'
    let levelData = {
      level: 'Beginner',
      score: score,
      maxScore: maxScore,
      percentage: Math.round(percentage),
      description: 'You have foundational knowledge. Focus on basics and data structures.'
    }

    if (percentage >= 75) {
      level = 'Expert'
      levelData = {
        level: 'Expert',
        score: score,
        maxScore: maxScore,
        percentage: Math.round(percentage),
        description: 'Excellent! You have advanced knowledge of algorithms and design patterns.'
      }
    } else if (percentage >= 50) {
      level = 'Medium'
      levelData = {
        level: 'Medium',
        score: score,
        maxScore: maxScore,
        percentage: Math.round(percentage),
        description: 'Good progress! You have intermediate understanding. Keep learning.'
      }
    }

    setSkillLevel(levelData)
    setCompleted(true)

    // Update user skill level in context
    if (updateUserSkillLevel) {
      updateUserSkillLevel(level)
    }

    // Save assessment to backend
    try {
      await skillAssessmentAPI.submitAssessment(score, maxScore, level)
      console.log('Assessment saved successfully')
    } catch (error) {
      console.error('Failed to save assessment:', error)
      // Still show results even if save fails
    }
  }

  if (completed && skillLevel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          {/* Results Card */}
          <motion.div
            className="glass rounded-lg border border-dark-border p-8 text-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {/* Skill Level Badge */}
            <motion.div
              className="inline-block mb-6"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className={`text-6xl font-bold neon-glow mb-4 ${
                skillLevel.level === 'Expert' ? 'text-accent-success' :
                skillLevel.level === 'Medium' ? 'text-accent-warning' :
                'text-accent-primary'
              }`}>
                {skillLevel.level === 'Expert' ? '👑' : skillLevel.level === 'Medium' ? '📚' : '🌱'}
              </div>
              <h2 className={`text-3xl font-bold ${
                skillLevel.level === 'Expert' ? 'text-accent-success' :
                skillLevel.level === 'Medium' ? 'text-accent-warning' :
                'text-accent-primary'
              }`}>
                {skillLevel.level} Level
              </h2>
            </motion.div>

            {/* Score */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-5xl font-bold text-white mb-2">
                {skillLevel.percentage}%
              </div>
              <div className="text-gray-400 text-lg">
                Score: {skillLevel.score} / {skillLevel.maxScore}
              </div>
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              className="mb-6 bg-dark-secondary rounded-full h-3 overflow-hidden border border-dark-border"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className={`h-full ${
                  skillLevel.level === 'Expert' ? 'bg-gradient-to-r from-accent-success to-accent-success' :
                  skillLevel.level === 'Medium' ? 'bg-gradient-to-r from-accent-warning to-accent-warning' :
                  'bg-gradient-to-r from-accent-primary to-accent-primary'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${skillLevel.percentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-gray-300 text-lg mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {skillLevel.description}
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="glass-light rounded-lg p-4 border border-dark-border">
                <div className="text-2xl font-bold text-accent-primary">{skillLevel.percentage}%</div>
                <div className="text-sm text-gray-400">Accuracy</div>
              </div>
              <div className="glass-light rounded-lg p-4 border border-dark-border">
                <div className="text-2xl font-bold text-accent-warning">12</div>
                <div className="text-sm text-gray-400">Questions</div>
              </div>
              <div className="glass-light rounded-lg p-4 border border-dark-border">
                <div className="text-2xl font-bold text-accent-secondary">
                  {skillLevel.level === 'Expert' ? '🥇' : skillLevel.level === 'Medium' ? '🥈' : '🥉'}
                </div>
                <div className="text-sm text-gray-400">Badge</div>
              </div>
            </motion.div>

            {/* Recommendations */}
            <motion.div
              className="bg-dark-secondary/50 rounded-lg p-6 mb-8 border border-dark-border text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-accent-primary" />
                Recommended Next Steps
              </h3>
              <ul className="space-y-2">
                {skillLevel.level === 'Beginner' && (
                  <>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-primary mt-1">→</span>
                      Learn fundamental data structures (Arrays, Linked Lists, Stacks)
                    </li>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-primary mt-1">→</span>
                      Practice basic sorting algorithms (Bubble Sort, Selection Sort)
                    </li>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-primary mt-1">→</span>
                      Master time and space complexity analysis
                    </li>
                  </>
                )}
                {skillLevel.level === 'Medium' && (
                  <>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-warning mt-1">→</span>
                      Deepen knowledge of advanced data structures (Trees, Graphs)
                    </li>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-warning mt-1">→</span>
                      Study design patterns and system design principles
                    </li>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-warning mt-1">→</span>
                      Practice dynamic programming problems
                    </li>
                  </>
                )}
                {skillLevel.level === 'Expert' && (
                  <>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-success mt-1">→</span>
                      Engage in competitive programming challenges
                    </li>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-success mt-1">→</span>
                      Contribute to open source projects
                    </li>
                    <li className="text-gray-300 flex items-start gap-2">
                      <span className="text-accent-success mt-1">→</span>
                      Mentor others and solve advanced algorithmic problems
                    </li>
                  </>
                )}
              </ul>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex gap-4 flex-wrap justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <button
                onClick={() => navigate('/dashboard')}
                className="px-8 py-3 rounded-lg font-semibold bg-gradient-to-r from-accent-primary to-accent-secondary text-white hover:shadow-lg hover:shadow-accent-primary/50 transition-all"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  setCurrentQuestion(0)
                  setScore(0)
                  setSelectedAnswer(null)
                  setShowResult(false)
                  setCompleted(false)
                  setSkillLevel(null)
                }}
                className="px-8 py-3 rounded-lg font-semibold border-2 border-accent-primary text-accent-primary hover:bg-accent-primary/10 transition-all"
              >
                Retake Assessment
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  const question = assessmentQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / assessmentQuestions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap size={32} className="text-accent-primary neon-glow" />
            <h1 className="text-3xl font-bold text-white">Skill Assessment</h1>
          </div>
          <p className="text-gray-400">Discover your programming level</p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-gray-400">
              Question {currentQuestion + 1} of {assessmentQuestions.length}
            </span>
            <span className="text-sm font-semibold text-accent-primary">{Math.round(progress)}%</span>
          </div>
          <div className="bg-dark-secondary rounded-full h-2 overflow-hidden border border-dark-border">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <motion.div
          className="glass rounded-lg border border-dark-border p-8 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          key={currentQuestion}
        >
          {/* Category & Difficulty */}
          <motion.div
            className="flex justify-between mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2">
              <Code size={16} className="text-accent-primary" />
              <span className="text-sm font-semibold text-accent-primary">{question.category}</span>
            </div>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
              question.difficulty === 'Easy' ? 'bg-accent-success/20 text-accent-success' :
              question.difficulty === 'Medium' ? 'bg-accent-warning/20 text-accent-warning' :
              'bg-red-500/20 text-red-400'
            }`}>
              {question.difficulty}
            </span>
          </motion.div>

          {/* Question Text */}
          <motion.h2
            className="text-2xl font-bold text-white mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {question.question}
          </motion.h2>

          {/* Options */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <AnimatePresence>
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => !showResult && handleAnswer(option)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-lg text-left font-semibold transition-all ${
                    selectedAnswer === option
                      ? option.correct
                        ? 'bg-accent-success/20 border-2 border-accent-success text-accent-success'
                        : 'bg-red-500/20 border-2 border-red-500 text-red-400'
                      : showResult
                      ? option.correct
                        ? 'bg-accent-success/10 border-2 border-accent-success text-white'
                        : 'bg-dark-secondary border-2 border-dark-border text-gray-400'
                      : 'bg-dark-secondary border-2 border-dark-border text-white hover:border-accent-primary hover:bg-dark-secondary/80'
                  } disabled:opacity-75`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={!showResult ? { x: 5 } : {}}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-dark-border/50">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{option.text}</span>
                    {showResult && selectedAnswer === option && (
                      option.correct ? (
                        <CheckCircle size={20} className="text-accent-success" />
                      ) : (
                        <XCircle size={20} className="text-red-400" />
                      )
                    )}
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Score Display */}
        <motion.div
          className="glass rounded-lg border border-dark-border p-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <span className="text-gray-400">Current Score: </span>
          <span className="font-bold text-accent-primary text-lg">{score} points</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default SkillAssessment
