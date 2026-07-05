import io from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

let socket = null

export const initializeSocket = (token) => {
  if (socket) return socket

  socket = io(SOCKET_URL, {
    auth: {
      token,
    },
    reconnectionDelay: 1000,
    reconnection: true,
    reconnectionAttempts: 10,
    transports: ['websocket'],
  })

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id)
  })

  socket.on('disconnect', () => {
    console.log('Socket disconnected')
  })

  socket.on('connect_error', (error) => {
    console.error('Socket connection error:', error)
  })

  return socket
}

export const getSocket = () => {
  if (!socket) {
    console.warn('Socket not initialized')
    return null
  }
  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

// Duel events
export const duelEvents = {
  // Emit events
  joinQueue: () => getSocket()?.emit('duel:join-queue'),
  leaveQueue: () => getSocket()?.emit('duel:leave-queue'),
  submitAnswer: (questionIndex, answer, timeTaken) => {
    getSocket()?.emit('duel:answer-submit', {
      questionIndex,
      answer,
      timeTaken,
      timestamp: Date.now(),
    })
  },
  endDuel: () => getSocket()?.emit('duel:end'),

  // Listen events
  onMatched: (callback) => getSocket()?.on('duel:matched', callback),
  onDuelStart: (callback) => getSocket()?.on('duel:start', callback),
  onQuestionBroadcast: (callback) => getSocket()?.on('duel:question', callback),
  onAnswerResponse: (callback) => getSocket()?.on('duel:answer-response', callback),
  onScoreUpdate: (callback) => getSocket()?.on('duel:score-update', callback),
  onDuelComplete: (callback) => getSocket()?.on('duel:complete', callback),
  onOpponentDisconnect: (callback) => getSocket()?.on('duel:opponent-disconnect', callback),

  // Cleanup listeners
  offMatched: () => getSocket()?.off('duel:matched'),
  offDuelStart: () => getSocket()?.off('duel:start'),
  offQuestionBroadcast: () => getSocket()?.off('duel:question'),
  offAnswerResponse: () => getSocket()?.off('duel:answer-response'),
  offScoreUpdate: () => getSocket()?.off('duel:score-update'),
  offDuelComplete: () => getSocket()?.off('duel:complete'),
  offOpponentDisconnect: () => getSocket()?.off('duel:opponent-disconnect'),
}

// Leaderboard events
export const leaderboardEvents = {
  onLeaderboardUpdate: (callback) => getSocket()?.on('leaderboard:update', callback),
  offLeaderboardUpdate: () => getSocket()?.off('leaderboard:update'),
}

// Notification events
export const notificationEvents = {
  onNotification: (callback) => getSocket()?.on('notification:new', callback),
  offNotification: () => getSocket()?.off('notification:new'),
}
