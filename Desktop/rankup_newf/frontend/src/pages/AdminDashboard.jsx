import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Users, BookOpen, BarChart3, Plus, Edit, Trash2, Search } from 'lucide-react'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users')
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data
  const [users, setUsers] = useState([
    { id: 1, username: 'user1', email: 'user1@example.com', role: 'user', status: 'active' },
    { id: 2, username: 'user2', email: 'user2@example.com', role: 'user', status: 'active' },
    { id: 3, username: 'admin1', email: 'admin@example.com', role: 'admin', status: 'active' },
  ])

  const [questions, setQuestions] = useState([
    {
      id: 1,
      text: 'What is the time complexity of binary search?',
      category: 'Algorithms',
      difficulty: 'Easy',
      created: '2024-01-15',
    },
    {
      id: 2,
      text: 'Which data structure uses LIFO?',
      category: 'Data Structures',
      difficulty: 'Easy',
      created: '2024-01-14',
    },
  ])

  const [duels, setDuels] = useState([
    { id: 1, player1: 'user1', player2: 'user2', winner: 'user1', date: '2024-01-15' },
    { id: 2, player1: 'user1', player2: 'admin1', winner: 'admin1', date: '2024-01-14' },
  ])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredQuestions = questions.filter((q) =>
    q.text.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-dark-bg pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-2">
            <Settings size={40} className="text-orange-400" />
            <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <p className="text-gray-400">Manage users, questions, duels, and visualizations</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { icon: Users, label: 'Total Users', value: users.length, color: 'cyan' },
            { icon: BookOpen, label: 'Questions', value: questions.length, color: 'purple' },
            { icon: BarChart3, label: 'Duels Played', value: duels.length, color: 'green' },
            { icon: Settings, label: 'Visualizations', value: 3, color: 'yellow' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass rounded-lg p-6 border border-dark-border"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-2">{stat.label}</p>
                  <p className={`text-3xl font-bold text-${stat.color}-400`}>{stat.value}</p>
                </div>
                <stat.icon size={32} className={`text-${stat.color}-400`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-t-lg border border-b-0 border-dark-border mb-8"
        >
          <div className="flex gap-0 border-b border-dark-border">
            {[
              { id: 'users', label: 'Users', icon: Users },
              { id: 'questions', label: 'Questions', icon: BookOpen },
              { id: 'duels', label: 'Duels', icon: BarChart3 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 border-b-2 transition-all flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'border-cyan-500 text-cyan-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="p-6 border-b border-dark-border">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-card border border-dark-border">
              <Search size={20} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-white outline-none placeholder-gray-500"
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {activeTab === 'users' && (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white">Manage Users</h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                  >
                    <Plus size={18} /> Add User
                  </motion.button>
                </div>

                <div className="space-y-2 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-dark-border text-gray-400">
                        <th className="text-left px-4 py-3">Username</th>
                        <th className="text-left px-4 py-3">Email</th>
                        <th className="text-left px-4 py-3">Role</th>
                        <th className="text-left px-4 py-3">Status</th>
                        <th className="text-left px-4 py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-b border-dark-border hover:bg-dark-card/50">
                          <td className="px-4 py-3 text-white">{user.username}</td>
                          <td className="px-4 py-3 text-gray-300">{user.email}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              user.role === 'admin'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-blue-500/20 text-blue-400'
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-green-500/20 text-green-400">
                              {user.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 flex gap-2">
                            <button className="p-1 hover:bg-dark-card rounded transition-colors">
                              <Edit size={16} className="text-cyan-400" />
                            </button>
                            <button className="p-1 hover:bg-dark-card rounded transition-colors">
                              <Trash2 size={16} className="text-red-400" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {activeTab === 'questions' && (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white">Manage Questions</h3>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                  >
                    <Plus size={18} /> Add Question
                  </motion.button>
                </div>

                <div className="space-y-3">
                  {filteredQuestions.map((q) => (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-4 rounded-lg bg-dark-card border border-dark-border hover:border-cyan-500/50 transition-all"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <p className="text-white font-semibold mb-2">{q.text}</p>
                          <div className="flex gap-2 text-xs">
                            <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-400">{q.category}</span>
                            <span className={`px-2 py-1 rounded ${
                              q.difficulty === 'Easy'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {q.difficulty}
                            </span>
                            <span className="px-2 py-1 rounded bg-gray-500/20 text-gray-400">{q.created}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-dark-border rounded transition-colors">
                            <Edit size={18} className="text-cyan-400" />
                          </button>
                          <button className="p-2 hover:bg-dark-border rounded transition-colors">
                            <Trash2 size={18} className="text-red-400" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'duels' && (
              <>
                <h3 className="text-lg font-bold text-white mb-4">Recent Duels</h3>
                <div className="space-y-2 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-dark-border text-gray-400">
                        <th className="text-left px-4 py-3">Player 1</th>
                        <th className="text-left px-4 py-3">Player 2</th>
                        <th className="text-left px-4 py-3">Winner</th>
                        <th className="text-left px-4 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {duels.map((duel) => (
                        <tr key={duel.id} className="border-b border-dark-border hover:bg-dark-card/50">
                          <td className="px-4 py-3 text-white">{duel.player1}</td>
                          <td className="px-4 py-3 text-white">{duel.player2}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-green-500/20 text-green-400">
                              {duel.winner}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-300">{duel.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard
