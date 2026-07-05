import React from 'react';
import { motion } from 'framer-motion';

const QuestionCard = ({ 
  question, 
  options, 
  selectedOption, 
  onSelectOption, 
  disabled, 
  correctOption = null,
  timeRemaining = null,
  maxTime = 15
}) => {
  // Calculate timer progress percentage
  const timerPercentage = timeRemaining !== null ? (timeRemaining / maxTime) * 100 : 100;
  
  // Timer color changes to red when < 5 seconds
  const timerColor = timeRemaining && timeRemaining <= 5 ? 'bg-gaming-accent' : 'bg-gaming-primary';

  return (
    <div className="glass-panel p-6 md:p-8 rounded-2xl w-full max-w-2xl mx-auto shadow-[0_0_30px_rgba(0,0,0,0.5)]">
      
      {/* Timer Bar */}
      {timeRemaining !== null && (
        <div className="w-full h-2 bg-black/50 rounded-full mb-6 overflow-hidden">
          <motion.div 
            className={`h-full ${timerColor}`}
            initial={{ width: '100%' }}
            animate={{ width: `${timerPercentage}%` }}
            transition={{ duration: 1, ease: 'linear' }}
          />
        </div>
      )}

      {/* Question */}
      <h2 className="text-xl md:text-2xl font-display font-semibold text-white mb-8 border-l-4 border-gaming-primary pl-4">
        {question}
      </h2>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = correctOption === index;
          const isWrong = correctOption !== null && isSelected && !isCorrect;
          
          let btnClasses = "p-4 rounded-xl border-2 text-left font-medium transition-all duration-300 w-full ";
          
          if (correctOption !== null) {
            // Revealed state
            if (isCorrect) {
              btnClasses += "bg-gaming-primary/20 border-gaming-primary text-white shadow-[0_0_15px_rgba(0,255,157,0.3)]";
            } else if (isWrong) {
              btnClasses += "bg-gaming-accent/20 border-gaming-accent text-white";
            } else {
              btnClasses += "bg-gaming-surface/40 border-white/5 text-gaming-muted opacity-50";
            }
          } else {
            // Interactive state
            if (isSelected) {
              btnClasses += "bg-gaming-secondary/30 border-gaming-secondary text-white shadow-[0_0_15px_rgba(123,44,191,0.5)]";
            } else if (!disabled) {
              btnClasses += "bg-gaming-surface border-white/10 hover:border-gaming-primary/50 hover:bg-white/5 text-gaming-text hover:text-white";
            } else {
              btnClasses += "bg-gaming-surface/50 border-white/5 text-gaming-muted";
            }
          }

          const labels = ['A', 'B', 'C', 'D'];

          return (
            <motion.button
              key={index}
              whileHover={!disabled && correctOption === null ? { scale: 1.02 } : {}}
              whileTap={!disabled && correctOption === null ? { scale: 0.98 } : {}}
              onClick={() => onSelectOption(index)}
              disabled={disabled || correctOption !== null}
              className={btnClasses}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm bg-black/30 border
                  ${isSelected ? 'border-gaming-secondary text-gaming-secondary' : isCorrect ? 'border-gaming-primary text-gaming-primary' : isWrong ? 'border-gaming-accent text-gaming-accent' : 'border-white/20 text-white/70'}`}
                >
                  {labels[index]}
                </span>
                <span className="flex-1">{option}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
