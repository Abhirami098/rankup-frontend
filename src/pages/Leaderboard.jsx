import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LeaderboardTable from '../components/LeaderboardTable';
import { Trophy, Globe, Users, Target } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';


const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('global'); // 'global', 'friends', 'regional'
  const [leaderboardData, setLeaderboardData] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/users');
        // Sort by skillLevel descending
        const sortedUsers = res.data.sort((a, b) => b.skillLevel - a.skillLevel);
        
        // Map to LeaderboardTable format
        const formattedData = sortedUsers.map((u, index) => ({
          id: u._id,
          rank: index + 1,
          name: u.username,
          title: u.title || 'Beginner',
          score: u.skillLevel || 0,
          winRate: u.winRate || 0
        }));
        
        setLeaderboardData(formattedData);
      } catch (err) {
        console.error("Failed to fetch leaderboard", err);
      }
    };
    fetchUsers();
  }, []);

  const currentUserData = leaderboardData.find(u => u.id === user?._id);
  const currentUserRank = currentUserData ? currentUserData.rank : null;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pt-4 pb-12">
      
      <div className="text-center space-y-4 mb-10">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-yellow-400/20 shadow-[0_0_30px_rgba(250,204,21,0.3)] mb-2"
        >
          <Trophy size={40} className="text-yellow-400" />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-200 to-yellow-600">
          GLOBAL RANKINGS
        </h1>
        <p className="text-gaming-muted max-w-2xl mx-auto">
          Compete against the best developers worldwide. Climb the ranks to earn exclusive titles and prove your algorithmic mastery.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="glass-panel p-1.5 rounded-xl flex gap-1 bg-black/40">
          <button 
            onClick={() => setActiveTab('global')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
              activeTab === 'global' ? 'bg-gaming-primary/20 text-gaming-primary shadow-inner' : 'text-gaming-muted hover:text-white hover:bg-white/5'
            }`}
          >
            <Globe size={18} /> Global
          </button>
          <button 
            onClick={() => setActiveTab('friends')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
              activeTab === 'friends' ? 'bg-gaming-secondary/20 text-gaming-secondary shadow-inner' : 'text-gaming-muted hover:text-white hover:bg-white/5'
            }`}
          >
            <Users size={18} /> Friends
          </button>
          <button 
            onClick={() => setActiveTab('regional')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
              activeTab === 'regional' ? 'bg-gaming-accent/20 text-gaming-accent shadow-inner' : 'text-gaming-muted hover:text-white hover:bg-white/5'
            }`}
          >
            <Target size={18} /> Regional
          </button>
        </div>
      </div>

      {/* The Table */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <LeaderboardTable data={leaderboardData} currentUserRank={currentUserRank} />
      </motion.div>

      {/* Tiers explanation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
        <div className="glass-panel p-4 rounded-xl text-center border-b-4 border-amber-500">
          <div className="text-sm font-bold text-amber-500 mb-1">MASTER</div>
          <div className="text-xs text-gaming-muted">Top 1% Players</div>
        </div>
        <div className="glass-panel p-4 rounded-xl text-center border-b-4 border-gaming-secondary">
          <div className="text-sm font-bold text-gaming-secondary mb-1">EXPERT</div>
          <div className="text-xs text-gaming-muted">Top 10% Players</div>
        </div>
        <div className="glass-panel p-4 rounded-xl text-center border-b-4 border-gaming-primary">
          <div className="text-sm font-bold text-gaming-primary mb-1">SCHOLAR</div>
          <div className="text-xs text-gaming-muted">Top 40% Players</div>
        </div>
        <div className="glass-panel p-4 rounded-xl text-center border-b-4 border-white/20">
          <div className="text-sm font-bold text-white/70 mb-1">BEGINNER</div>
          <div className="text-xs text-gaming-muted">Everyone else</div>
        </div>
      </div>

    </div>
  );
};

export default Leaderboard;
