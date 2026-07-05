import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import { Swords, Loader2, X, Users, Signal } from 'lucide-react';

const DuelMatchmaking = () => {
  const [isSearching, setIsSearching] = useState(false);
  const [matchFound, setMatchFound] = useState(null); // { opponentName, roomId }
  const [countdown, setCountdown] = useState(3);
  const [playersOnline, setPlayersOnline] = useState(Math.floor(Math.random() * 50) + 12);
  
  const { socket, isConnected } = useSocket();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // MOCK MATCHMAKING for frontend MVP
    let searchTimeout;
    
    if (isSearching && !matchFound) {
      // Simulate finding a match after 3-5 seconds
      const searchTime = Math.floor(Math.random() * 3000) + 2000;
      
      searchTimeout = setTimeout(() => {
        setMatchFound({
          opponentName: 'CodeMaster_99',
          opponentSkill: user.skillLevel + (Math.floor(Math.random() * 100) - 50),
          roomId: 'room_' + Date.now()
        });
      }, searchTime);
    }

    return () => clearTimeout(searchTimeout);
  }, [isSearching, matchFound, user.skillLevel]);

  // Handle Match Found Countdown
  useEffect(() => {
    let timer;
    if (matchFound && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (matchFound && countdown === 0) {
      // Navigate to duel room when countdown finishes
      navigate(`/duel/${matchFound.roomId}`);
    }

    return () => clearInterval(timer);
  }, [matchFound, countdown, navigate]);

  const toggleSearch = () => {
    if (isSearching) {
      setIsSearching(false);
      setMatchFound(null);
      // emit leave queue
      if (socket) socket.emit('leave_queue');
    } else {
      setIsSearching(true);
      // emit join queue
      if (socket) socket.emit('join_queue', { userId: user.id, skillLevel: user.skillLevel });
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
      
      <div className="w-full max-w-xl text-center space-y-8">
        
        {/* Header section */}
        <div className="space-y-4">
          <motion.div 
            animate={isSearching && !matchFound ? { rotate: 360 } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center border-4 
              ${matchFound ? 'border-gaming-primary bg-gaming-primary/20 shadow-[0_0_30px_rgba(0,255,157,0.5)]' 
               : isSearching ? 'border-gaming-secondary border-t-transparent shadow-[0_0_20px_rgba(123,44,191,0.5)]' 
               : 'border-white/10 bg-gaming-surface'}`}
          >
            <Swords 
              size={40} 
              className={matchFound ? 'text-gaming-primary' : isSearching ? 'text-gaming-secondary' : 'text-gaming-muted'} 
            />
          </motion.div>
          
          <h1 className="text-4xl font-display font-bold text-white tracking-tight">
            {matchFound ? 'Match Found!' : isSearching ? 'Searching...' : '1v1 Ranked Duel'}
          </h1>
          
          <p className="text-gaming-muted">
            {matchFound 
              ? 'Get ready! The duel is about to begin.' 
              : isSearching 
                ? 'Looking for a worthy opponent near your skill level.' 
                : 'Test your knowledge against other players in real-time.'}
          </p>
        </div>

        {/* Server Status */}
        {!isSearching && !matchFound && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-6 glass-panel py-4 px-6 rounded-2xl w-max mx-auto"
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-gaming-primary shadow-[0_0_8px_#00FF9D]' : 'bg-red-500'}`}></div>
              <span className={isConnected ? 'text-gaming-primary' : 'text-red-500'}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="flex items-center gap-2 text-sm font-medium text-gaming-text">
              <Users size={16} className="text-gaming-secondary" />
              {playersOnline} Online
            </div>
          </motion.div>
        )}

        {/* Match Found UI */}
        {matchFound && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-panel p-8 rounded-3xl relative overflow-hidden border-2 border-gaming-primary/50 shadow-[0_0_40px_rgba(0,255,157,0.2)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gaming-primary/10 to-transparent"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              
              <div className="text-center">
                <div className="w-20 h-20 bg-gaming-surface rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/10">
                  <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="font-bold text-lg">{user.name}</div>
                <div className="text-gaming-primary text-sm">{user.skillLevel} MMR</div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="text-5xl font-display font-black text-white italic drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                  VS
                </div>
                {/* Countdown ring */}
                <div className="mt-4 relative w-16 h-16 flex items-center justify-center bg-black/40 rounded-full border border-gaming-primary/30">
                  <span className="text-2xl font-bold text-gaming-primary animate-pulse absolute z-10">{countdown}</span>
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle cx="32" cy="32" r="30" fill="transparent" stroke="rgba(0,255,157,0.2)" strokeWidth="4" />
                    <motion.circle 
                      cx="32" 
                      cy="32" 
                      r="30" 
                      fill="transparent" 
                      stroke="#00FF9D" 
                      strokeWidth="4" 
                      strokeDasharray="188"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: 188 }}
                      transition={{ duration: 3, ease: 'linear' }}
                    />
                  </svg>
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-20 h-20 bg-gaming-surface rounded-2xl flex items-center justify-center mx-auto mb-3 border border-gaming-accent/30 shadow-[0_0_15px_rgba(255,0,85,0.2)]">
                  <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gaming-accent to-orange-400">
                    {matchFound.opponentName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="font-bold text-lg text-white">{matchFound.opponentName}</div>
                <div className="text-gaming-accent text-sm">{matchFound.opponentSkill} MMR</div>
              </div>
              
            </div>
          </motion.div>
        )}

        {/* Action Button */}
        {!matchFound && (
          <button
            onClick={toggleSearch}
            className={`px-10 py-4 w-full md:w-auto rounded-full font-bold text-lg tracking-wider transition-all duration-300 transform shadow-xl
              ${isSearching 
                ? 'bg-gaming-accent text-white hover:bg-red-600 hover:shadow-[0_0_20px_rgba(255,0,85,0.6)] animate-pulse hover:animate-none' 
                : 'bg-gaming-primary text-gaming-bg hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,157,0.8)] border border-gaming-bg'
              }`}
          >
            <div className="flex items-center justify-center gap-3">
              {isSearching ? <X size={24} /> : <Swords size={24} />}
              {isSearching ? 'CANCEL SEARCH' : 'FIND MATCH'}
            </div>
          </button>
        )}

      </div>
    </div>
  );
};

export default DuelMatchmaking;
