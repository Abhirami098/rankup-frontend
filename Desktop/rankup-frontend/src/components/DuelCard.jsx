import React from 'react';
import { motion } from 'framer-motion';
import { Swords, Trophy, Clock, XCircle } from 'lucide-react';

const DuelCard = ({ duel, isDashboard = true }) => {
  const { 
    opponent, 
    result, // 'win', 'loss', 'draw'
    scoreDelta,
    date,
    duration,
    category
  } = duel;

  const isWin = result === 'win';
  const isLoss = result === 'loss';
  const resultColor = isWin ? 'text-gaming-primary' : isLoss ? 'text-gaming-accent' : 'text-yellow-400';
  const resultBg = isWin ? 'bg-gaming-primary/10 border-gaming-primary/30' : isLoss ? 'bg-gaming-accent/10 border-gaming-accent/30' : 'bg-yellow-400/10 border-yellow-400/30';
  const ResultIcon = isWin ? Trophy : isLoss ? XCircle : Swords;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: isDashboard ? 1.02 : 1 }}
      className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300 shadow-lg ${resultBg}`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
          isWin ? 'bg-gaming-primary/20' : isLoss ? 'bg-gaming-accent/20' : 'bg-yellow-400/20'
        }`}>
          <ResultIcon className={resultColor} size={24} />
        </div>
        
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gaming-muted">vs</span>
            <span className="font-bold text-white text-lg">{opponent}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gaming-muted mt-1">
            <span className="flex items-center gap-1"><Clock size={14} /> {duration}</span>
            <span className="uppercase text-[10px] tracking-wider font-bold px-2 py-0.5 rounded bg-black/40 border border-white/5">{category}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-white/10">
        <div className={`font-display font-bold text-xl ${resultColor}`}>
          {isWin ? 'VICTORY' : isLoss ? 'DEFEAT' : 'DRAW'}
        </div>
        <div className="flex items-center gap-2">
          <span className={`font-mono font-bold ${scoreDelta > 0 ? 'text-gaming-primary' : scoreDelta < 0 ? 'text-gaming-accent' : 'text-yellow-400'}`}>
            {scoreDelta > 0 ? '+' : ''}{scoreDelta} MMR
          </span>
          <span className="text-xs text-gaming-muted">{date}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default DuelCard;
