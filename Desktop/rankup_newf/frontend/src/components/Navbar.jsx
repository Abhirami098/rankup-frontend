import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, LogOut, Home, Zap, BookOpen } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = React.useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
    setIsOpen(false)
  }

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: Home },
    { label: 'Duel', path: '/duel-matchmaking', icon: Zap },
    { label: 'Leaderboard', path: '/leaderboard', icon: Zap },
    { label: 'Visualizations', path: '/visualizations', icon: Home },
    { label: 'Skill Assessment', path: '/skill-assessment', icon: BookOpen },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl font-bold neon-glow"
            >
              ⚡ RankUp
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group relative text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  {item.label}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </div>
          )}

          {/* User Info & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user && (
              <div className="hidden sm:flex items-center gap-3 px-3 py-2 rounded-lg glass">
                <div className="text-right">
                  <p className="text-sm font-bold text-cyan-400">{user.username}</p>
                  <p className="text-xs text-gray-400">{user.skillLevel}</p>
                </div>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-dark-card transition-colors"
            >
              {isOpen ? (
                <X size={24} className="text-cyan-400" />
              ) : (
                <Menu size={24} className="text-cyan-400" />
              )}
            </button>

            {/* Logout button */}
            {isAuthenticated && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-colors"
              >
                <LogOut size={18} />
                Logout
              </motion.button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 border-t border-dark-border mt-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-dark-card rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-400 hover:bg-dark-card rounded-lg transition-colors mt-2"
            >
              Logout
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
