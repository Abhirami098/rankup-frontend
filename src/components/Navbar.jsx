import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Trophy, 
  Swords, 
  LayoutDashboard, 
  Activity, 
  LogOut, 
  Menu,
  X,
  ShieldAlert,
  Users,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FriendSidebar from './FriendSidebar';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!user) return null;

  let navLinks = [];

  if (user.role === 'admin') {
    navLinks = [
      { name: 'Command Center', path: '/admindashboard', icon: <ShieldAlert size={20} /> },
      { name: 'System Analytics', path: '/admin-visualizations', icon: <Activity size={20} /> },
    ];
  } else {
    navLinks = [
      { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
      { name: 'Play Duel', path: '/matchmaking', icon: <Swords size={20} /> },
      { name: 'Community', path: '/community', icon: <Users size={20} /> },
      { name: 'Visualizations', path: '/visualizations', icon: <Activity size={20} /> },
    ];
  }

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-gaming-primary/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/about" className="flex items-center gap-2 group">
          <div className="bg-gaming-primary p-1.5 rounded-md group-hover:shadow-[0_0_10px_#00FF9D] transition-shadow">
            <Swords className="text-gaming-bg" size={24} />
          </div>
          <span className="font-display font-bold text-2xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-gaming-primary to-gaming-secondary">
            RANKUP
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center justify-between flex-1 ml-10">
          <div className="flex gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 relative
                    ${isActive ? 'text-gaming-primary' : 'text-gaming-text hover:text-white hover:bg-white/5'}`}
                >
                  {link.icon}
                  {link.name}
                  {isActive && (
                    <motion.div 
                      layoutId="nav-pill"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-gaming-primary shadow-[0_0_8px_#00FF9D]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="text-gaming-muted hover:text-white transition-colors p-2 rounded-full hover:bg-white/10 relative"
              title="Friends & Chat"
            >
              <MessageCircle size={20} />
            </button>
            <div className="flex items-center gap-3 bg-black/30 px-3 py-1.5 rounded-full border border-white/10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gaming-primary to-gaming-secondary flex items-center justify-center font-bold text-sm text-gaming-bg">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold leading-none">{user.name}</span>
                {user.role === 'admin' ? (
                  <span className="text-[10px] text-gaming-accent font-bold mt-0.5 tracking-wider">ADMIN</span>
                ) : (
                  <span className="text-[10px] text-gaming-primary font-mono">{user.skillLevel} MMR</span>
                )}
              </div>
            </div>
            
            <button 
              onClick={logout}
              className="text-gaming-muted hover:text-gaming-accent transition-colors p-2 rounded-full hover:bg-gaming-accent/10"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gaming-text p-2"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass-panel border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              <div className="flex items-center gap-3 mb-4 p-3 bg-black/20 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gaming-primary to-gaming-secondary flex items-center justify-center font-bold text-gaming-bg">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="font-bold">{user.name}</div>
                  {user.role === 'admin' ? (
                    <div className="text-sm text-gaming-accent font-bold mt-0.5 tracking-wider">
                      SYSTEM ADMINISTRATOR
                    </div>
                  ) : (
                    <div className="text-sm text-gaming-primary flex gap-2">
                      <span>Rank {user.rank}</span>
                      <span>•</span>
                      <span>{user.skillLevel} MMR</span>
                    </div>
                  )}
                </div>
              </div>

              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all
                      ${isActive ? 'bg-gaming-primary/20 text-gaming-primary border border-gaming-primary/30' : 'text-gaming-text hover:bg-white/5'}`}
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                );
              })}
              
              <button 
                onClick={logout}
                className="flex items-center gap-3 px-4 py-3 mt-2 rounded-lg font-medium text-gaming-accent hover:bg-gaming-accent/10 transition-all border border-transparent hover:border-gaming-accent/30"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Friend/Chat Sidebar */}
      <FriendSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </nav>
  );
};

export default Navbar;
