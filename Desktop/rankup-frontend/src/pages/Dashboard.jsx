import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swords, Trophy, Target, Activity, Zap, Shield, BarChart2, Star, UserPlus, Check, X } from 'lucide-react';
import LeaderboardTable from '../components/LeaderboardTable';
import api from '../services/api';

const StatCard = ({ icon: Icon, label, value, colorClass, gradient }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-panel p-6 rounded-2xl relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-[40px] group-hover:opacity-20 transition-opacity`}></div>
    <div className="flex items-center gap-4">
      <div className={`p-4 rounded-xl ${colorClass} bg-opacity-20`}>
        <Icon className={colorClass.replace('bg-', 'text-')} size={28} />
      </div>
      <div>
        <div className="text-gaming-muted text-sm font-medium">{label}</div>
        <div className="text-3xl font-display font-bold text-white mt-1">{value}</div>
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { user, setUser } = useAuth();
  const { socket } = useSocket();
  const [requests, setRequests] = useState([]);
  const [leaderboardData, setLeaderboardData] = useState([]);

  useEffect(() => {
    if (user) {
      api.get(`/users/${user._id}/friend-requests/pending`)
        .then(res => setRequests(res.data))
        .catch(err => console.error("Failed to fetch requests", err));
        
      api.get('/users')
        .then(res => {
           const sortedUsers = res.data.sort((a, b) => b.skillLevel - a.skillLevel);
           const formattedData = sortedUsers.slice(0, 5).map((u, index) => ({
             id: u._id,
             rank: index + 1,
             name: u.username,
             title: u.title || 'Beginner',
             score: u.skillLevel || 0,
             winRate: u.winRate || 0
           }));
           setLeaderboardData(formattedData);
        })
        .catch(err => console.error("Failed to fetch leaderboard", err));
    }
  }, [user]);

  const currentUserData = leaderboardData.find(u => u.id === user?._id);
  const currentUserRank = currentUserData ? currentUserData.rank : null;

  const acceptRequest = async (requestId, senderObj) => {
    try {
      await api.put(`/users/${user._id}/friend-requests/${requestId}/accept`);
      setRequests(requests.filter(req => req._id !== requestId));
      
      const updatedUser = { ...user, friends: [...(user.friends || []), senderObj] };
      setUser(updatedUser);
      localStorage.setItem('rankup_user', JSON.stringify(updatedUser));
      
      if (socket) {
        socket.emit('accept_friend_request', { senderId: senderObj._id, receiverId: user._id, receiverName: user.name });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const rejectRequest = async (requestId) => {
    try {
      await api.put(`/users/${user._id}/friend-requests/${requestId}/reject`);
      setRequests(requests.filter(req => req._id !== requestId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pb-12 space-y-8 animate-fade-in pt-4">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-gaming-surface to-black/80 rounded-3xl p-8 border border-white/5 relative overflow-hidden shadow-2xl">
        {/* Abstract shapes */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-gaming-primary/20 rounded-full blur-[80px]"></div>
        <div className="absolute right-40 -bottom-20 w-48 h-48 bg-gaming-secondary/20 rounded-full blur-[60px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-gaming-primary to-gaming-secondary p-1 relative shadow-[0_0_30px_rgba(0,255,157,0.3)]">
              <div className="w-full h-full bg-gaming-bg rounded-xl flex items-center justify-center">
                <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="absolute -bottom-3 -right-3 bg-gaming-accent text-white px-2 py-1 rounded-lg text-xs font-bold border-2 border-gaming-bg">
                Lv 0
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white">{user.name}</h1>
              <div className="flex items-center gap-3 mt-2 justify-center md:justify-start">
                <span className="bg-gaming-primary/20 text-gaming-primary border border-gaming-primary/40 px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider flex items-center gap-1">
                  <Shield size={14} /> {user.title}
                </span>
                <span className="text-gaming-muted text-sm">
                  Joined {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'March 2026'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <Link to="/matchmaking" className="btn-primary flex items-center gap-2">
              <Swords size={20} />
              JOIN DUEL
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Target} 
          label="Skill Rating" 
          value={user.skillLevel} 
          colorClass="bg-gaming-primary text-gaming-primary" 
          gradient="from-gaming-primary to-transparent" 
        />
        <StatCard 
          icon={Star} 
          label="Total Score" 
          value={user.score.toLocaleString()} 
          colorClass="bg-yellow-400 text-yellow-400" 
          gradient="from-yellow-400 to-transparent" 
        />
        <StatCard 
          icon={Trophy} 
          label="Global Rank" 
          value={`#${user.rank}`} 
          colorClass="bg-gaming-secondary text-gaming-secondary" 
          gradient="from-gaming-secondary to-transparent" 
        />
        <StatCard 
          icon={Zap} 
          label="Win Rate" 
          value={user.winRate !== undefined ? `${user.winRate}%` : "0%"} 
          colorClass="bg-gaming-accent text-gaming-accent" 
          gradient="from-gaming-accent to-transparent" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Leaderboard Snippet */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold flex items-center gap-3">
              <Trophy className="text-yellow-400" />
              Top Players
            </h2>
            <Link to="/leaderboard" className="text-sm text-gaming-muted hover:text-white transition-colors">
              View Full Leaderboard
            </Link>
          </div>
          
          <LeaderboardTable data={leaderboardData} currentUserRank={currentUserRank} />
        </div>

        {/* Quick Links / Training / Social */}
        <div className="space-y-6">
          {/* Pending Friend Requests */}
          {requests.length > 0 && (
            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-display font-bold flex items-center gap-2 text-white">
                <UserPlus className="text-gaming-accent" size={20} />
                Friend Requests
                <span className="bg-gaming-accent text-white px-2 py-0.5 rounded-full text-xs">{requests.length}</span>
              </h2>
              <div className="space-y-3">
                {requests.map(req => (
                  <div key={req._id} className="glass-panel p-4 rounded-xl border-l-4 border-l-gaming-accent/50">
                    <p className="font-bold text-white text-sm">{req.sender?.username}</p>
                    <p className="text-xs text-gaming-muted mb-3">{req.sender?.title}</p>
                    <div className="flex gap-2">
                       <button onClick={() => acceptRequest(req._id, req.sender)} className="flex-1 py-1.5 bg-gaming-primary/20 text-gaming-primary rounded text-xs font-bold hover:bg-gaming-primary hover:text-black transition-colors flex justify-center items-center gap-1">
                          <Check size={14} /> Accept
                       </button>
                       <button onClick={() => rejectRequest(req._id)} className="flex-1 py-1.5 bg-black/40 text-gaming-muted rounded text-xs font-bold hover:text-white transition-colors flex justify-center items-center gap-1">
                          <X size={14} /> Decline
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <h2 className="text-2xl font-display font-bold flex items-center gap-3">
            <BarChart2 className="text-gaming-secondary" />
            Training Zone
          </h2>
          
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-gaming-secondary/50 hover:bg-white/5 transition-colors cursor-pointer group">
            <h3 className="font-bold text-lg text-white group-hover:text-gaming-secondary transition-colors">Algorithm Visualizations</h3>
            <p className="text-gaming-muted text-sm mt-2 mb-4">
              Master core computer science algorithms through interactive animations.
            </p>
            <Link to="/visualizations" className="text-sm text-white font-medium bg-gaming-secondary/20 px-4 py-2 rounded-lg inline-block group-hover:bg-gaming-secondary group-hover:text-white transition-all">
              Start Learning →
            </Link>
          </div>

          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-gaming-primary/50 hover:bg-white/5 transition-colors cursor-pointer group">
            <h3 className="font-bold text-lg text-white group-hover:text-gaming-primary transition-colors">Community Nexus</h3>
            <p className="text-gaming-muted text-sm mt-2 mb-4">
              Check out the top ranked players, review study notes, and browse the Q&A forum.
            </p>
            <Link to="/community" className="text-sm text-white font-medium bg-gaming-primary/20 px-4 py-2 rounded-lg inline-block group-hover:bg-gaming-primary group-hover:text-gaming-bg transition-all">
              Join the Hub →
            </Link>
          </div>

          {user.skillLevel >= 1000 && (
            <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-yellow-400 hover:bg-white/5 transition-colors cursor-pointer group mt-6">
              <h3 className="font-bold text-lg text-white group-hover:text-yellow-400 transition-colors">Knowledge Forge</h3>
              <p className="text-gaming-muted text-sm mt-2 mb-4">
                You are a {user.title}. Contribute new duel questions or study notes to the platform.
              </p>
              <Link to="/contribute" className="text-sm text-black font-bold bg-yellow-400 px-4 py-2 rounded-lg inline-block group-hover:scale-105 transition-all">
                Forge Item →
              </Link>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default Dashboard;
