import React, { createContext, useState, useCallback, useEffect } from 'react'
import { getSocket, duelEvents, leaderboardEvents } from '../services/socket'

export const SocketContext = createContext()

export const SocketProvider = ({ children }) => {
  const [connected, setConnected] = useState(false)
  const [duelState, setDuelState] = useState({
    inQueue: false,
    matched: false,
    duelId: null,
    opponent: null,
    currentQuestion: null,
    userScore: 0,
    opponentScore: 0,
    questionIndex: 0,
    totalQuestions: 0,
    timeRemaining: 0,
  })
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const socket = getSocket()
    if (!socket) return

    const handleConnect = () => {
      setConnected(true)
    }

    const handleDisconnect = () => {
      setConnected(false)
    }

    socket.on('connect', handleConnect)
    socket.on('disconnect', handleDisconnect)

    // Duel event listeners
    duelEvents.onMatched((data) => {
      setDuelState((prev) => ({
        ...prev,
        matched: true,
        duelId: data.duelId,
        opponent: data.opponent,
        inQueue: false,
      }))
    })

    duelEvents.onDuelStart((data) => {
      setDuelState((prev) => ({
        ...prev,
        ...data,
      }))
    })

    duelEvents.onQuestionBroadcast((data) => {
      setDuelState((prev) => ({
        ...prev,
        currentQuestion: data,
        timeRemaining: data.timeLimit,
      }))
    })

    duelEvents.onScoreUpdate((data) => {
      setDuelState((prev) => ({
        ...prev,
        userScore: data.userScore,
        opponentScore: data.opponentScore,
      }))
    })

    duelEvents.onDuelComplete((data) => {
      setDuelState((prev) => ({
        ...prev,
        matched: false,
        inQueue: false,
      }))
    })

    return () => {
      socket.off('connect', handleConnect)
      socket.off('disconnect', handleDisconnect)
      duelEvents.offMatched()
      duelEvents.offDuelStart()
      duelEvents.offQuestionBroadcast()
      duelEvents.offScoreUpdate()
      duelEvents.offDuelComplete()
    }
  }, [])

  const joinQueue = useCallback(() => {
    duelEvents.joinQueue()
    setDuelState((prev) => ({
      ...prev,
      inQueue: true,
    }))
  }, [])

  const leaveQueue = useCallback(() => {
    duelEvents.leaveQueue()
    setDuelState((prev) => ({
      ...prev,
      inQueue: false,
    }))
  }, [])

  const submitAnswer = useCallback((questionIndex, answer, timeTaken) => {
    duelEvents.submitAnswer(questionIndex, answer, timeTaken)
  }, [])

  const addNotification = useCallback((notification) => {
    const id = Date.now()
    setNotifications((prev) => [...prev, { ...notification, id }])
    
    if (notification.duration !== 'persistent') {
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id))
      }, (notification.duration || 3) * 1000)
    }
  }, [])

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }, [])

  const value = {
    connected,
    duelState,
    setDuelState,
    joinQueue,
    leaveQueue,
    submitAnswer,
    notifications,
    addNotification,
    removeNotification,
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  )
}

export const useSocket = () => {
  const context = React.useContext(SocketContext)
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider')
  }
  return context
}
