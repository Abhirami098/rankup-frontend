import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star } from 'lucide-react';

const LeaderboardTable = ({ data, currentUserRank }) => {
  // Title colors
  const getTitleColor = (title) => {
    switch (title.toLowerCase()) {
      case 'master': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'expert': return 'bg-gaming-secondary/20 text-gaming-secondary border-gaming-secondary/30';
      case 'scholar': return 'bg-gaming-primary/20 text-gaming-primary border-gaming-primary/30';
      default: return 'bg-white/5 text-gaming-muted border-white/10';
    }
  };

  // Rank Icons
  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy size={20} className="text-yellow-400" />;
    if (rank === 2) return <Medal size={20} className="text-slate-300" />;
    if (rank === 3) return <Medal size={20} className="text-amber-600" />;
    return <span className="text-gaming-muted font-bold w-5 text-center">{rank}</span>;
  };

  return (
    <div className="w-full overflow-hidden rounded-xl glass-panel">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-black/40 border-b border-white/10">
              <th className="p-4 text-gaming-muted font-medium w-16 text-center">Rank</th>
              <th className="p-4 text-gaming-muted font-medium">Player</th>
              <th className="p-4 text-gaming-muted font-medium hidden sm:table-cell">Title</th>
              <th className="p-4 text-gaming-muted font-medium text-right">MMR</th>
              <th className="p-4 text-gaming-muted font-medium text-right hidden md:table-cell">Win Rate</th>
            </tr>
          </thead>
          <tbody>
            {data.map((player, index) => {
              const isCurrentUser = player.rank === currentUserRank;
              
              return (
                <motion.tr 
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border-b border-white/5 hover:bg-white/5 transition-colors
                    ${isCurrentUser ? 'bg-gaming-primary/10 border-gaming-primary/30' : ''}`}
                >
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      {getRankIcon(player.rank)}
                    </div>
                  </td>
                  
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs shadow-md">
                        {player.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="font-bold text-white flex items-center gap-2">
                        {player.name}
                        {isCurrentUser && <span className="bg-gaming-primary text-gaming-bg text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">You</span>}
                      </div>
                    </div>
                    {/* Mobile title display */}
                    <div className="sm:hidden mt-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getTitleColor(player.title)}`}>
                        {player.title}
                      </span>
                    </div>
                  </td>
                  
                  <td className="p-4 hidden sm:table-cell">
                    <span className={`text-xs font-bold px-2 py-1 rounded border uppercase tracking-wider ${getTitleColor(player.title)}`}>
                      {player.title}
                    </span>
                  </td>
                  
                  <td className="p-4 text-right">
                    <span className={`font-mono font-bold ${isCurrentUser ? 'text-gaming-primary' : 'text-white'}`}>
                      {player.score.toLocaleString()}
                    </span>
                  </td>
                  
                  <td className="p-4 text-right hidden md:table-cell text-gaming-muted font-mono">
                    {player.winRate}%
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderboardTable;
