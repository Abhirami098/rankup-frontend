import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import dotenv from 'dotenv'
import { v4 as uuidv4 } from 'uuid'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

dotenv.config()

// Constants
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// Initialize Express and Socket.io
const app = express()
const server = createServer(app)
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(cors())
app.use(express.json())

// In-memory database (replace with MongoDB in production)
let users = [
  {
    id: '1',
    username: 'demouser',
    email: 'demo@rankup.com',
    password: bcrypt.hashSync('password123', 10),
    skillLevel: 'Expert',
    rank: 42,
    score: 4250,
    winRate: 68.5,
    duelCount: 120,
    createdAt: new Date()
  }
]

let duels = []
let matchmakingQueue = []
let activeDuels = new Map()
let userConnections = new Map()

// Utility Functions
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '24h' })
}

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (err) {
    return null
  }
}

const findUserById = (id) => users.find(u => u.id === id)
const findUserByEmail = (email) => users.find(u => u.email === email)
const findUserByUsername = (username) => users.find(u => u.username === username)

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Access token required' })
  }

  const decoded = verifyToken(token)
  if (!decoded) {
    return res.status(403).json({ message: 'Invalid or expired token' })
  }

  req.userId = decoded.userId
  next()
}

// ============ AUTH ROUTES ============

app.post('/api/auth/register', (req, res) => {
  try {
    const { username, email, password } = req.body

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    // Check if user exists
    if (findUserByEmail(email)) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    if (findUserByUsername(username)) {
      return res.status(400).json({ message: 'Username already taken' })
    }

    // Create user
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password: bcrypt.hashSync(password, 10),
      skillLevel: 'Beginner',
      rank: 1000,
      score: 0,
      winRate: 0,
      duelCount: 0,
      createdAt: new Date()
    }

    users.push(newUser)

    const token = generateToken(newUser.id)
    const userData = { ...newUser }
    delete userData.password

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: userData
    })
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message })
  }
})

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    // Find user
    const user = findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    // Check password
    const isValidPassword = bcrypt.compareSync(password, user.password)
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const token = generateToken(user.id)
    const userData = { ...user }
    delete userData.password

    res.json({
      message: 'Login successful',
      token,
      user: userData
    })
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message })
  }
})

app.post('/api/auth/logout', authenticateToken, (req, res) => {
  // Token validation handled by middleware
  res.json({ message: 'Logout successful' })
})

// ============ USER ROUTES ============

app.get('/api/users/profile', authenticateToken, (req, res) => {
  try {
    const user = findUserById(req.userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const userData = { ...user }
    delete userData.password
    res.json(userData)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile', error: error.message })
  }
})

app.put('/api/users/profile', authenticateToken, (req, res) => {
  try {
    const user = findUserById(req.userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const { username, email } = req.body

    if (username) {
      const existingUser = findUserByUsername(username)
      if (existingUser && existingUser.id !== user.id) {
        return res.status(400).json({ message: 'Username already taken' })
      }
      user.username = username
    }

    if (email) {
      const existingUser = findUserByEmail(email)
      if (existingUser && existingUser.id !== user.id) {
        return res.status(400).json({ message: 'Email already registered' })
      }
      user.email = email
    }

    const userData = { ...user }
    delete userData.password
    res.json(userData)
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile', error: error.message })
  }
})

// Leaderboard - Top Players
app.get('/api/users/leaderboard', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10
    const leaderboard = users
      .map(u => ({
        id: u.id,
        username: u.username,
        rank: u.rank,
        skillLevel: u.skillLevel,
        score: u.score,
        winRate: u.winRate,
        duelCount: u.duelCount
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

    res.json(leaderboard)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch leaderboard', error: error.message })
  }
})

// User stats
app.get('/api/users/:userId/stats', (req, res) => {
  try {
    const user = findUserById(req.params.userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({
      skillLevel: user.skillLevel,
      rank: user.rank,
      score: user.score,
      winRate: user.winRate,
      duelCount: user.duelCount,
      createdAt: user.createdAt
    })
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stats', error: error.message })
  }
})

// Duel history
app.get('/api/users/:userId/duels', (req, res) => {
  try {
    const userDuels = duels.filter(d => d.player1Id === req.params.userId || d.player2Id === req.params.userId)
    res.json(userDuels.slice(-10))
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch duel history', error: error.message })
  }
})

// ============ SKILL ASSESSMENT ROUTES ============

app.post('/api/skill-assessment/submit', authenticateToken, (req, res) => {
  try {
    const { score, maxScore, skillLevel } = req.body
    const user = findUserById(req.userId)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    if (!skillLevel || !['Beginner', 'Medium', 'Expert'].includes(skillLevel)) {
      return res.status(400).json({ message: 'Invalid skill level' })
    }

    // Update user skill level
    user.skillLevel = skillLevel
    
    // Store assessment history (optional - can add to a separate assessments array)
    if (!user.assessments) {
      user.assessments = []
    }
    
    user.assessments.push({
      date: new Date(),
      score,
      maxScore,
      percentage: Math.round((score / maxScore) * 100),
      level: skillLevel
    })

    const userData = { ...user }
    delete userData.password

    res.json({
      message: 'Skill assessment saved successfully',
      skillLevel: user.skillLevel,
      user: userData
    })
  } catch (error) {
    res.status(500).json({ message: 'Failed to save skill assessment', error: error.message })
  }
})

// Get user's assessment history
app.get('/api/skill-assessment/history', authenticateToken, (req, res) => {
  try {
    const user = findUserById(req.userId)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const history = user.assessments || []
    res.json(history)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch assessment history', error: error.message })
  }
})

// ============ DUEL ROUTES ============

app.get('/api/duels/leaderboard', (req, res) => {
  try {
    const stats = users.map(u => ({
      userId: u.id,
      username: u.username,
      duelCount: u.duelCount,
      score: u.score,
      winRate: u.winRate
    })).sort((a, b) => b.score - a.score)

    res.json(stats)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch leaderboard', error: error.message })
  }
})

// ============ QUESTION ROUTES ============

const questions = [
  {
    id: '1',
    text: 'What is the time complexity of Binary Search?',
    category: 'Algorithms',
    difficulty: 'Easy',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(2^n)'],
    correctAnswer: 1
  },
  {
    id: '2',
    text: 'Which sorting algorithm has O(n²) worst-case complexity?',
    category: 'Algorithms',
    difficulty: 'Easy',
    options: ['Merge Sort', 'Quick Sort', 'Bubble Sort', 'Heap Sort'],
    correctAnswer: 2
  },
  {
    id: '3',
    text: 'What data structure uses LIFO (Last In, First Out)?',
    category: 'Data Structures',
    difficulty: 'Easy',
    options: ['Queue', 'Stack', 'Array', 'Linked List'],
    correctAnswer: 1
  },
  {
    id: '4',
    text: 'Which of the following is NOT a JavaScript primitive type?',
    category: 'JavaScript',
    difficulty: 'Medium',
    options: ['string', 'number', 'object', 'symbol'],
    correctAnswer: 2
  },
  {
    id: '5',
    text: 'What is the worst-case time complexity of Quick Sort?',
    category: 'Algorithms',
    difficulty: 'Hard',
    options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
    correctAnswer: 1
  },
  {
    id: '6',
    text: 'In React, what is a controlled component?',
    category: 'React',
    difficulty: 'Medium',
    options: ['A component rendered only once', 'A component whose form elements are controlled by React state', 'A component with lifecycle methods', 'A component that uses Redux'],
    correctAnswer: 1
  },
  {
    id: '7',
    text: 'What is the space complexity of Bubble Sort?',
    category: 'Algorithms',
    difficulty: 'Medium',
    options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
    correctAnswer: 2
  },
  {
    id: '8',
    text: 'Which data structure is best for implementing a function call stack?',
    category: 'Data Structures',
    difficulty: 'Easy',
    options: ['Queue', 'Stack', 'Tree', 'Graph'],
    correctAnswer: 1
  },
  {
    id: '9',
    text: 'What is the time complexity of inserting an element into a hash table?',
    category: 'Data Structures',
    difficulty: 'Medium',
    options: ['O(n)', 'O(log n)', 'O(1) average', 'O(n²)'],
    correctAnswer: 2
  },
  {
    id: '10',
    text: 'In a binary tree, what is the maximum number of nodes at depth n?',
    category: 'Data Structures',
    difficulty: 'Hard',
    options: ['n', '2^n', 'n²', 'n!'],
    correctAnswer: 1
  }
]

app.get('/api/questions', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10
    const randomQuestions = questions.sort(() => Math.random() - 0.5).slice(0, limit)
    res.json(randomQuestions)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch questions', error: error.message })
  }
})

// ============ SOCKET.IO REAL-TIME EVENTS ============

io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  // Store user connection
  socket.on('authenticate', (token) => {
    const decoded = verifyToken(token)
    if (decoded) {
      userConnections.set(socket.id, { userId: decoded.userId, socketId: socket.id })
      socket.userId = decoded.userId
      console.log('User authenticated:', decoded.userId)
    }
  })

  // Matchmaking Queue
  socket.on('duel:joinQueue', (data) => {
    const user = findUserById(socket.userId)
    if (!user) return

    const queueEntry = {
      userId: socket.userId,
      username: user.username,
      skillLevel: user.skillLevel,
      socketId: socket.id,
      joinedAt: new Date()
    }

    matchmakingQueue.push(queueEntry)
    socket.emit('duel:queueJoined', { message: 'Joined matchmaking queue' })
    console.log('User joined queue:', socket.userId, 'Queue size:', matchmakingQueue.length)

    // Try to match two players
    if (matchmakingQueue.length >= 2) {
      const player1 = matchmakingQueue.shift()
      const player2 = matchmakingQueue.shift()

      const duelId = uuidv4()
      const duelData = {
        id: duelId,
        player1Id: player1.userId,
        player1Name: player1.username,
        player2Id: player2.userId,
        player2Name: player2.username,
        status: 'active',
        startedAt: new Date(),
        questions: questions.sort(() => Math.random() - 0.5).slice(0, 10),
        currentQuestionIndex: 0,
        player1Score: 0,
        player2Score: 0,
        answers: {}
      }

      activeDuels.set(duelId, duelData)

      // Notify both players
      io.to(player1.socketId).emit('duel:matched', {
        duelId,
        opponent: {
          name: player2.username,
          skillLevel: player2.skillLevel
        }
      })

      io.to(player2.socketId).emit('duel:matched', {
        duelId,
        opponent: {
          name: player1.username,
          skillLevel: player1.skillLevel
        }
      })

      console.log('Duel matched:', duelId, player1.username, 'vs', player2.username)
    }
  })

  socket.on('duel:leaveQueue', () => {
    matchmakingQueue = matchmakingQueue.filter(entry => entry.userId !== socket.userId)
    socket.emit('duel:queueLeft', { message: 'Left matchmaking queue' })
    console.log('User left queue:', socket.userId)
  })

  // Duel Room
  socket.on('duel:getRoom', (duelId, callback) => {
    const duel = activeDuels.get(duelId)
    if (!duel) {
      callback({ error: 'Duel not found' })
      return
    }

    const question = duel.questions[duel.currentQuestionIndex]
    const questionData = { ...question }
    delete questionData.correctAnswer // Don't send correct answer to client

    callback({
      duelId,
      question: questionData,
      questionIndex: duel.currentQuestionIndex,
      totalQuestions: duel.questions.length,
      player1: {
        name: duel.player1Name,
        score: duel.player1Score
      },
      player2: {
        name: duel.player2Name,
        score: duel.player2Score
      }
    })
  })

  socket.on('duel:submitAnswer', (duelId, answerIndex) => {
    const duel = activeDuels.get(duelId)
    if (!duel) return

    const question = duel.questions[duel.currentQuestionIndex]
    const isCorrect = answerIndex === question.correctAnswer
    const playerId = socket.userId

    // Update score
    if (playerId === duel.player1Id) {
      if (isCorrect) duel.player1Score += 10
    } else if (playerId === duel.player2Id) {
      if (isCorrect) duel.player2Score += 10
    }

    // Store answer
    if (!duel.answers[duel.currentQuestionIndex]) {
      duel.answers[duel.currentQuestionIndex] = {}
    }
    duel.answers[duel.currentQuestionIndex][playerId] = {
      answer: answerIndex,
      isCorrect
    }

    // Broadcast score update
    io.to(duelId).emit('duel:scoreUpdate', {
      player1Score: duel.player1Score,
      player2Score: duel.player2Score
    })

    // Move to next question
    duel.currentQuestionIndex++

    if (duel.currentQuestionIndex >= duel.questions.length) {
      // Duel complete
      const winner = duel.player1Score > duel.player2Score ? duel.player1Id : duel.player2Id
      const loser = winner === duel.player1Id ? duel.player2Id : duel.player1Id

      // Update user stats
      const winnerUser = findUserById(winner)
      const loserUser = findUserById(loser)

      if (winnerUser) {
        winnerUser.duelCount++
        winnerUser.score += duel.player1Score > duel.player2Score ? duel.player1Score : duel.player2Score
        winnerUser.winRate = ((winnerUser.duelCount * winnerUser.winRate + 100) / (winnerUser.duelCount + 1)).toFixed(1)
      }

      if (loserUser) {
        loserUser.duelCount++
        loserUser.winRate = ((loserUser.duelCount * loserUser.winRate) / (loserUser.duelCount + 1)).toFixed(1)
      }

      io.to(duelId).emit('duel:complete', {
        winner: winner === duel.player1Id ? duel.player1Name : duel.player2Name,
        player1Score: duel.player1Score,
        player2Score: duel.player2Score
      })

      // Save duel history
      duels.push({
        id: duelId,
        ...duel,
        winner,
        completedAt: new Date()
      })

      activeDuels.delete(duelId)
    } else {
      const nextQuestion = duel.questions[duel.currentQuestionIndex]
      const nextQuestionData = { ...nextQuestion }
      delete nextQuestionData.correctAnswer

      io.to(duelId).emit('duel:nextQuestion', {
        question: nextQuestionData,
        questionIndex: duel.currentQuestionIndex,
        totalQuestions: duel.questions.length
      })
    }
  })

  // Disconnect
  socket.on('disconnect', () => {
    userConnections.delete(socket.id)
    matchmakingQueue = matchmakingQueue.filter(entry => entry.socketId !== socket.id)
    console.log('User disconnected:', socket.id)
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() })
})

// Start server
server.listen(PORT, () => {
  console.log(`🚀 RankUp Backend Server running on port ${PORT}`)
  console.log(`📡 Environment: ${process.env.NODE_ENV || 'development'}`)
  console.log(`🔌 Socket.io enabled for real-time features`)
})
