import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import QuestionCard from '../components/QuestionCard';
import { Swords, Trophy, Activity, AlertTriangle } from 'lucide-react';
import api from '../services/api';

const DuelRoom = () => {
  const { roomId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Duel State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(15);
  const [isRevealing, setIsRevealing] = useState(false);
  const [duelStatus, setDuelStatus] = useState('playing'); // playing, finished
  const [questions, setQuestions] = useState([]);
  
  // Review State
  const [userAnswers, setUserAnswers] = useState([]);
  const [showReview, setShowReview] = useState(false);

  // Determine difficulty from skillLevel
  const getDifficulty = (skillLevel) => {
    if (skillLevel < 1200) return 'beginner';
    if (skillLevel < 1400) return 'scholar';
    return 'advanced';
  };

  // Setup Questions Once
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const subject = (user && user.subjectPreference) ? user.subjectPreference : 'dsa';
        const skillLevel = (user && user.skillLevel) ? user.skillLevel : 1000;
        const difficulty = getDifficulty(skillLevel);
        
        const diffMap = { beginner: 'Easy', scholar: 'Medium', advanced: 'Hard' };
        const subjMap = { javascript: 'JavaScript', dsa: 'DSA', python: 'Python' };

        const res = await api.get('/questions');
        const allQuestions = res.data;
        let bank = allQuestions.filter(q => q.category === subjMap[subject] && q.difficulty === diffMap[difficulty]);

        if (bank.length === 0) {
           bank = allQuestions.filter(q => q.category === 'DSA' && q.difficulty === 'Easy');
        }
        
        // limit to 10 questions for a duel
        bank = bank.slice(0, 10);
        
        setQuestions(bank.map(q => ({
          ...q,
          timeLimit: 15
        })));
        setTimeRemaining(15);
      } catch (err) {
        console.error("Failed to fetch questions", err);
      }
    };

    if (user) {
      fetchQuestions();
    }
  }, [user]);

  // Scores
  const [myScore, setMyScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);

  // Default opponent based on user skill
  const opponentSkill = (user && user.skillLevel) ? user.skillLevel + 10 : 1240;
  const opponent = { name: "CodeMaster_99", skillLevel: opponentSkill };

  // Guard against questions array not being loaded yet
  const currentQuestion = questions.length > 0 ? questions[currentQuestionIndex] : null;

  // Timer Effect
  useEffect(() => {
    let timer;
    if (duelStatus === 'playing' && !isRevealing && timeRemaining > 0 && currentQuestion) {
      timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && !isRevealing && duelStatus === 'playing' && currentQuestion) {
      handleTimeUp();
    }
    return () => clearInterval(timer);
  }, [timeRemaining, isRevealing, duelStatus, currentQuestion]);

  // Handle Answer Submission or Time Up
  const handleAnswerSubmit = (optionIndex) => {
    if (isRevealing || duelStatus !== 'playing') return;
    
    setSelectedOption(optionIndex);
    processAnswerResult(optionIndex);
  };

  const handleTimeUp = () => {
    processAnswerResult(null); // Null means no answer
  };

  const processAnswerResult = (optionIndex) => {
    setIsRevealing(true);
    setUserAnswers(prev => [...prev, optionIndex]);
    
    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    
    // Update score if correct (+100 flat points points, no time bonus)
    if (isCorrect) {
      setMyScore(prev => prev + 100);
    }

    // Mock opponent answering logic (60% chance they get it right)
    const opponentCorrect = Math.random() > 0.4;
    if (opponentCorrect) {
      setOpponentScore(prev => prev + 100);
    }

    // Move to next question after delay
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsRevealing(false);
        setTimeRemaining(questions[currentQuestionIndex + 1].timeLimit);
      } else {
        setDuelStatus('finished');
      }
    }, 3000); // Show right answer for 3 seconds
  };

  // Render Finished State
  if (duelStatus === 'finished') {
    const isWinner = myScore > opponentScore;
    const isTie = myScore === opponentScore;
    const mmrChange = isWinner ? 25 : isTie ? 0 : -15;

    if (showReview) {
      return (
        <div className="max-w-4xl mx-auto space-y-6 pt-4 pb-12 animate-fade-in relative z-10 px-4 md:px-0">
          <button onClick={() => setShowReview(false)} className="btn-outline mb-4">← Back to Results</button>
          <h2 className="text-3xl font-display font-black text-white mb-6 uppercase tracking-tight">Match Review</h2>
          <div className="space-y-6">
            {questions.map((q, idx) => {
              const myAns = userAnswers[idx];
              const isCorrect = myAns === q.correctAnswer;
              const skipped = myAns === null || myAns === undefined;
              return (
                <div key={q._id || idx} className={`glass-panel p-6 rounded-2xl border-l-4 ${isCorrect ? 'border-l-gaming-primary' : skipped ? 'border-l-yellow-400' : 'border-l-gaming-accent'}`}>
                  <h3 className="text-lg font-bold text-white mb-4">Q{idx + 1}: {q.text}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {q.options.map((opt, oIdx) => {
                      let bgColor = 'bg-white/5 border-white/10 text-gaming-muted';
                      if (oIdx === q.correctAnswer) bgColor = 'bg-gaming-primary/20 border-gaming-primary/50 text-gaming-primary font-bold shadow-[0_0_10px_rgba(0,255,157,0.2)]';
                      else if (oIdx === myAns && !isCorrect) bgColor = 'bg-gaming-accent/20 border-gaming-accent/50 text-gaming-accent font-bold';
                      
                      return (
                        <div key={oIdx} className={`p-3 rounded-xl border ${bgColor} flex justify-between items-center transition-all`}>
                          <span>{opt}</span>
                          {oIdx === q.correctAnswer && <span className="text-sm uppercase tracking-wider">Correct</span>}
                          {oIdx === myAns && !isCorrect && <span className="text-sm uppercase tracking-wider">Your Answer</span>}
                        </div>
                      )
                    })}
                  </div>
                  {skipped && <div className="text-yellow-400 font-bold mb-4 flex items-center gap-2"><AlertTriangle size={18} /> You ran out of time and skipped this question.</div>}
                  {q.explanation && (
                    <div className="bg-black/60 border border-white/10 p-4 rounded-xl mt-4 relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gaming-secondary opacity-50"></div>
                      <span className="text-sm text-gaming-secondary font-bold block mb-1 uppercase tracking-wider pl-2">Explanation</span>
                      <p className="text-gray-300 pl-2 text-sm leading-relaxed">{q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel p-8 md:p-12 rounded-3xl w-full max-w-2xl text-center shadow-2xl relative overflow-hidden"
        >
          {/* Background effect */}
          <div className={`absolute inset-0 bg-gradient-to-b opacity-10 ${
            isWinner ? 'from-gaming-primary' : isTie ? 'from-yellow-400' : 'from-gaming-accent'
          }`}></div>

          <div className="relative z-10">
            <h1 className={`text-5xl font-display font-black mb-2 uppercase tracking-tight ${
              isWinner ? 'text-gaming-primary' : isTie ? 'text-yellow-400' : 'text-gaming-accent'
            }`}>
              {isWinner ? 'Victory!' : isTie ? 'Draw!' : 'Defeat!'}
            </h1>
            <p className="text-gaming-muted mb-8 text-lg">
              {isWinner ? 'You outsmarted your opponent.' : isTie ? 'Evenly matched.' : 'Better luck next time.'}
            </p>

            <div className="flex justify-center items-center gap-8 md:gap-16 mb-12">
              <div className="text-center">
                <div className="text-xl font-bold mb-2">{user ? user.name : 'You'}</div>
                <div className="text-5xl font-mono font-bold text-white">{myScore}</div>
              </div>
              
              <div className="text-3xl text-gaming-muted font-display italic">VS</div>
              
              <div className="text-center">
                <div className="text-xl font-bold mb-2">{opponent.name}</div>
                <div className="text-5xl font-mono font-bold text-white">{opponentScore}</div>
              </div>
            </div>

            <div className={`text-2xl font-bold mb-8 ${isWinner ? 'text-gaming-primary' : isTie ? 'text-yellow-400' : 'text-gaming-accent'}`}>
              {mmrChange > 0 ? '+' : ''}{mmrChange} MMR
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => setShowReview(true)} className="btn-outline border-gaming-secondary text-gaming-secondary hover:bg-gaming-secondary hover:text-black">
                Review Performance
              </button>
              <button onClick={() => navigate('/dashboard')} className="btn-outline">
                Dashboard
              </button>
              <button onClick={() => navigate('/matchmaking')} className="btn-primary">
                Play Again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render Loading State if user/questions aren't ready
  if (!user || questions.length === 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-4 border-gaming-secondary border-t-transparent animate-spin"></div>
      </div>
    );
  }

  // Render Playing State
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in relative pt-4">
      
      {/* Top Banner - Scores & Players */}
      <div className="glass-panel rounded-2xl p-4 flex justify-between items-center shadow-lg border border-white/5 bg-black/40">
        
        {/* Player 1 (Me) */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <div className="text-sm text-gaming-primary font-bold">{user ? user.name : 'Player 1'}</div>
            <div className="text-xs text-gaming-muted">{user ? user.skillLevel : 1000} MMR</div>
          </div>
          <div className="bg-gaming-primary/20 bg-opacity-30 border border-gaming-primary px-4 py-2 rounded-xl text-2xl font-mono font-bold text-white shadow-[0_0_15px_rgba(0,255,157,0.3)]">
            {myScore}
          </div>
        </div>

        {/* Center VS icon */}
        <div className="flex flex-col items-center mx-4">
          <div className="text-sm font-bold text-white/50 tracking-widest hidden sm:block mb-1">
            Q {currentQuestionIndex + 1}/{questions.length}
          </div>
          <Swords className="text-gaming-muted opacity-50" size={24} />
        </div>

        {/* Player 2 (Opponent) */}
        <div className="flex items-center gap-4">
          <div className="bg-gaming-accent/20 bg-opacity-30 border border-gaming-accent px-4 py-2 rounded-xl text-2xl font-mono font-bold text-white shadow-[0_0_15px_rgba(255,0,85,0.3)]">
            {opponentScore}
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-sm text-gaming-accent font-bold">{opponent.name}</div>
            <div className="text-xs text-gaming-muted">{opponent.skillLevel} MMR</div>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      {currentQuestion && (
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion._id || currentQuestionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <QuestionCard 
                question={`Question ${currentQuestionIndex + 1}: ${currentQuestion.text}`}
                options={currentQuestion.options}
                selectedOption={selectedOption}
                onSelectOption={handleAnswerSubmit}
                disabled={isRevealing}
                correctOption={isRevealing ? currentQuestion.correctAnswer : null}
                timeRemaining={timeRemaining}
                maxTime={currentQuestion.timeLimit}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Status or Alert messages */}
      {isRevealing && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center font-bold text-lg text-gaming-secondary animate-pulse"
        >
          Waiting for next question...
        </motion.div>
      )}

    </div>
  );
};

export default DuelRoom;
