import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Brain, Sparkles } from 'lucide-react';
import api from '../services/api';

const Onboarding = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [subject, setSubject] = useState('javascript');
  const [assessmentAnswers, setAssessmentAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
  });

  const [showVerification, setShowVerification] = useState(false);
  const [verificationQuestions, setVerificationQuestions] = useState([]);
  const [verificationAnswers, setVerificationAnswers] = useState({});
  const [initialLevelData, setInitialLevelData] = useState(null);
  const [verificationResultUI, setVerificationResultUI] = useState(null);

  const verificationBank = {
    javascript: [
      { id: 'v_js_1', q: 'Complete the code to log to the console: console.____("Hello");', a: 'log' },
      { id: 'v_js_2', q: 'Keyword to declare a block-scoped variable:', a: 'let' },
      { id: 'v_js_3', q: 'Array method to add an element to the end:', a: 'push' },
      { id: 'v_js_4', q: 'Keyword to define a function:', a: 'function' },
      { id: 'v_js_5', q: 'What does === check for? (Value and ____)', a: 'type' },
    ],
    dsa: [
      { id: 'v_dsa_1', q: 'Time complexity of binary search (e.g., O(log n)):', a: 'o(log n)' },
      { id: 'v_dsa_2', q: 'Data structure that uses LIFO:', a: 'stack' },
      { id: 'v_dsa_3', q: 'Data structure that uses FIFO:', a: 'queue' },
      { id: 'v_dsa_4', q: 'Algorithm to find shortest path in unweighted graph:', a: 'bfs' },
      { id: 'v_dsa_5', q: 'Time complexity of merge sort in all cases:', a: 'o(n log n)' },
    ],
    python: [
      { id: 'v_py_1', q: 'Keyword to define a function in Python:', a: 'def' },
      { id: 'v_py_2', q: 'Built-in function to get length of a list:', a: 'len' },
      { id: 'v_py_3', q: 'Data type of {"key": "value"} (e.g., list, dict):', a: 'dict' },
      { id: 'v_py_4', q: 'Keyword to include an external module:', a: 'import' },
      { id: 'v_py_5', q: 'Method to add an item to the end of a list:', a: 'append' },
    ],
  };

  const knowledgeQuestionsBySubject = {
    javascript: [
      {
        id: 'q1',
        question: 'How comfortable are you with JavaScript basics (variables, loops, functions)?',
        options: [
          { label: 'Just starting out', value: '0' },
          { label: 'Can write small scripts', value: '1' },
          { label: 'Very comfortable', value: '2' },
        ],
      },
      {
        id: 'q2',
        question: 'Which best describes your experience with building web pages?',
        options: [
          { label: 'Mostly reading tutorials', value: '0' },
          { label: 'Built a few simple pages', value: '1' },
          { label: 'Built multiple responsive pages', value: '2' },
        ],
      },
      {
        id: 'q3',
        question: 'How familiar are you with React components and state?',
        options: [
          { label: 'Not familiar yet', value: '0' },
          { label: 'I have used them in a small project', value: '1' },
          { label: 'I use them confidently', value: '2' },
        ],
      },
      {
        id: 'q4',
        question: 'How often do you debug errors on your own?',
        options: [
          { label: 'Rarely', value: '0' },
          { label: 'Sometimes', value: '1' },
          { label: 'Often and confidently', value: '2' },
        ],
      },
    ],
    dsa: [
      {
        id: 'q1',
        question: 'How comfortable are you with Big-O notation?',
        options: [
          { label: 'Just heard of it', value: '0' },
          { label: 'Can analyze basic loops', value: '1' },
          { label: 'Confident with time/space analysis', value: '2' },
        ],
      },
      {
        id: 'q2',
        question: 'How often do you solve array and string problems?',
        options: [
          { label: 'Rarely', value: '0' },
          { label: 'Occasionally', value: '1' },
          { label: 'Regularly', value: '2' },
        ],
      },
      {
        id: 'q3',
        question: 'How familiar are you with common data structures (stack, queue, hash map)?',
        options: [
          { label: 'Not familiar yet', value: '0' },
          { label: 'Know the basics', value: '1' },
          { label: 'Use them confidently', value: '2' },
        ],
      },
      {
        id: 'q4',
        question: 'How comfortable are you with recursion?',
        options: [
          { label: 'Avoid it', value: '0' },
          { label: 'Can follow simple recursion', value: '1' },
          { label: 'Use it to solve problems', value: '2' },
        ],
      },
    ],
    python: [
      {
        id: 'q1',
        question: 'How comfortable are you with Python for data tasks?',
        options: [
          { label: 'Just starting out', value: '0' },
          { label: 'Can write small scripts', value: '1' },
          { label: 'Use it confidently', value: '2' },
        ],
      },
      {
        id: 'q2',
        question: 'How familiar are you with pandas or similar tools?',
        options: [
          { label: 'Not familiar yet', value: '0' },
          { label: 'Used it a few times', value: '1' },
          { label: 'Use it regularly', value: '2' },
        ],
      },
      {
        id: 'q3',
        question: 'How comfortable are you with statistics basics (mean, variance, correlation)?',
        options: [
          { label: 'Not comfortable yet', value: '0' },
          { label: 'Know the basics', value: '1' },
          { label: 'Confident', value: '2' },
        ],
      },
      {
        id: 'q4',
        question: 'How often do you clean or preprocess datasets?',
        options: [
          { label: 'Rarely', value: '0' },
          { label: 'Sometimes', value: '1' },
          { label: 'Often', value: '2' },
        ],
      },
    ],
  };

  const knowledgeQuestions = knowledgeQuestionsBySubject[subject];

  const answeredCount = knowledgeQuestions
    .map((q) => assessmentAnswers[q.id])
    .filter((v) => v !== '').length;

  const totalScore = knowledgeQuestions.reduce((sum, q) => {
    const value = assessmentAnswers[q.id];
    return sum + (value ? Number(value) : 0);
  }, 0);

  const levelLabel = totalScore <= 3 ? 'Beginner' : totalScore <= 6 ? 'Scholar' : 'Advanced';
  const newSkillLevel = totalScore <= 3 ? 0 : totalScore <= 6 ? 1000 : 1500;

  const isFormComplete = answeredCount === knowledgeQuestions.length;
  const isVerificationComplete = verificationQuestions.length > 0 && verificationQuestions.every(vq => verificationAnswers[vq.id]?.trim());

  const finalizeOnboarding = async (finalLevelLabel, finalSkillLevel) => {
    if (user) {
      try {
        const res = await api.put(`/users/${user._id}`, {
          title: finalLevelLabel,
          skillLevel: finalSkillLevel,
          subjectPreference: subject
        });
        
        const updatedUser = { 
          ...user, 
          title: res.data.title, 
          skillLevel: res.data.skillLevel,
          subjectPreference: res.data.subjectPreference 
        };
        
        setUser(updatedUser);
        localStorage.setItem('rankup_user', JSON.stringify(updatedUser));
      } catch (err) {
        console.error("Failed to sync onboarding properties to db:", err);
      }
    }
    navigate('/dashboard');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormComplete) return;

    if (levelLabel === 'Beginner') {
      await finalizeOnboarding(levelLabel, newSkillLevel);
    } else {
      const bank = verificationBank[subject];
      const shuffled = [...bank].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 2);
      
      setVerificationQuestions(selected);
      setInitialLevelData({ levelLabel, newSkillLevel });
      setShowVerification(true);
    }
  };

  const handleVerificationSubmit = async (e) => {
    e.preventDefault();
    if (!isVerificationComplete) return;
    
    let score = 0;
    verificationQuestions.forEach(vq => {
      const userAnswer = (verificationAnswers[vq.id] || '').toLowerCase().trim();
      if (userAnswer === vq.a.toLowerCase()) {
        score += 1;
      }
    });

    let finalLevelLabel = initialLevelData.levelLabel;
    let finalSkillLevel = initialLevelData.newSkillLevel;

    if (initialLevelData.levelLabel === 'Advanced') {
      if (score === 1) {
        finalLevelLabel = 'Scholar';
        finalSkillLevel = 1000;
      } else if (score === 0) {
        finalLevelLabel = 'Beginner';
        finalSkillLevel = 0;
      }
    } else if (initialLevelData.levelLabel === 'Scholar') {
      if (score === 0) {
        finalLevelLabel = 'Beginner';
        finalSkillLevel = 0;
      }
    }

    setVerificationResultUI({
      score,
      maxScore: verificationQuestions.length,
      finalLevelLabel,
      finalSkillLevel,
      initialLevelLabel: initialLevelData.levelLabel
    });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gaming-secondary/20 blur-[100px] -z-10 group-hover:bg-gaming-primary/20 transition-colors duration-700"></div>

          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-gaming-secondary to-gaming-primary rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(123,44,191,0.4)]">
              <Brain className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gaming-muted text-center tracking-tight">
              {verificationResultUI ? "Verification Complete" : showVerification ? "Skill Verification Test" : "Skill Calibration"}
            </h1>
            <p className="text-gaming-muted text-sm mt-2 text-center max-w-md">
              {verificationResultUI 
                ? "Review your answers and your final assigned rank."
                : showVerification 
                ? "You selected a level that requires a quick verification. Complete this test to confirm your rank."
                : "Answer a few questions to help us understand your experience level and calibrate your starting rank."}
            </p>
          </div>

          {verificationResultUI ? (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="flex justify-center items-center gap-3 mb-6">
                  <span className="text-gaming-muted text-sm font-medium">Final Score:</span>
                  <span className={`text-2xl font-bold px-3 py-1 rounded-lg border ${verificationResultUI.score === verificationResultUI.maxScore ? 'border-gaming-primary text-gaming-primary bg-gaming-primary/10' : verificationResultUI.score > 0 ? 'border-gaming-secondary text-gaming-secondary bg-gaming-secondary/10' : 'border-gaming-accent text-gaming-accent bg-gaming-accent/10'}`}>
                    {verificationResultUI.score} / {verificationResultUI.maxScore}
                  </span>
                </div>
                
                <div className="p-5 rounded-2xl bg-gaming-card/40 border border-gaming-secondary/20 inline-block min-w-[200px]">
                  <p className="text-sm text-gaming-muted mb-2 tracking-wide uppercase">Your Placed Rank</p>
                  <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gaming-muted">
                    {verificationResultUI.finalLevelLabel}
                  </p>
                  {verificationResultUI.finalLevelLabel !== verificationResultUI.initialLevelLabel && (
                    <p className="text-xs text-gaming-accent mt-3">
                       Adjusted from {verificationResultUI.initialLevelLabel} based on test results.
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gaming-accent/20">
                <h3 className="text-sm font-semibold text-white">Answer Review</h3>
                {verificationQuestions.map((q) => {
                  const uAns = (verificationAnswers[q.id] || '').toLowerCase().trim();
                  const cAns = q.a.toLowerCase();
                  const isCorrect = uAns === cAns;
                  return (
                    <div key={q.id} className={`p-4 rounded-xl border transition-colors ${isCorrect ? 'bg-gaming-primary/5 border-gaming-primary/30' : 'bg-gaming-accent/5 border-gaming-accent/30'}`}>
                      <p className="text-sm font-medium text-white mb-3 bg-gaming-bg/50 p-2 rounded-lg border border-gaming-accent/10">
                        {q.q}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-sm mt-3 p-2">
                        <div>
                          <p className="text-gaming-muted text-xs mb-1 uppercase tracking-wider">Your Answer</p>
                          <p className={isCorrect ? 'text-gaming-primary font-mono' : 'text-gaming-accent font-mono line-through'}>
                            {verificationAnswers[q.id] || '(Blank)'}
                          </p>
                        </div>
                        <div>
                          <p className="text-gaming-muted text-xs mb-1 uppercase tracking-wider">Correct Answer</p>
                          <p className="text-gaming-primary font-mono bg-gaming-primary/10 px-2 py-0.5 rounded inline-block">{q.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-6">
                <button 
                  onClick={() => finalizeOnboarding(verificationResultUI.finalLevelLabel, verificationResultUI.finalSkillLevel)}
                  className="w-full bg-gradient-to-r from-gaming-primary to-gaming-secondary text-gaming-bg py-4 rounded-xl font-bold tracking-wider transition-all duration-300 flex justify-center items-center hover:opacity-90 shadow-[0_0_20px_rgba(0,255,157,0.3)]"
                >
                  START YOUR JOURNEY
                </button>
              </div>
            </div>
          ) : showVerification ? (
            <form onSubmit={handleVerificationSubmit} className="space-y-6">
              <div className="space-y-4 pt-4 border-t border-gaming-accent/20">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-white">Fill in the blanks</h2>
                  <span className="px-3 py-1 rounded-full bg-gaming-card/50 text-xs font-medium text-gaming-secondary border border-gaming-secondary/20">
                    {verificationQuestions.length} Questions
                  </span>
                </div>
                
                <div className="grid gap-4">
                  {verificationQuestions.map((q, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      key={q.id} 
                      className="glass-panel p-5 rounded-xl border border-gaming-accent/10 focus-within:border-gaming-primary/50 transition-colors"
                    >
                      <p className="text-sm font-medium text-white mb-3 bg-gaming-card/50 p-3 rounded-lg border border-gaming-accent/20 font-mono">
                        {q.q}
                      </p>
                      <input
                        type="text"
                        value={verificationAnswers[q.id] || ''}
                        onChange={(e) => setVerificationAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                        className="input-field w-full py-3 px-4 text-sm bg-gaming-bg/80 border border-gaming-accent/30 focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary transition-all text-white rounded-lg outline-none"
                        placeholder="Type your answer..."
                        required
                        autoComplete="off"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={!isVerificationComplete}
                  className={`w-full py-4 rounded-xl font-bold tracking-wider transition-all duration-300 flex justify-center items-center ${
                    isVerificationComplete 
                      ? 'bg-gradient-to-r from-gaming-primary to-gaming-secondary text-gaming-bg hover:opacity-90 shadow-[0_0_20px_rgba(0,255,157,0.3)]' 
                      : 'bg-gaming-card text-gaming-muted cursor-not-allowed opacity-50'
                  }`}
                >
                  SUBMIT & FINISH
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-white flex items-center gap-2">
                <Sparkles size={16} className="text-gaming-primary" />
                Select Your Subject of Expertise
              </label>
              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setAssessmentAnswers({ q1: '', q2: '', q3: '', q4: '' });
                }}
                className="input-field py-3 text-base focus:ring-gaming-secondary focus:border-gaming-secondary bg-gaming-card/80"
              >
                <option value="javascript">JavaScript</option>
                <option value="dsa">Data Structures & Algorithms</option>
                <option value="python">Python</option>
              </select>
            </div>

            <div className="space-y-4 pt-4 border-t border-gaming-accent/20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Knowledge Check</h2>
                <span className="px-3 py-1 rounded-full bg-gaming-card/50 text-xs font-medium text-gaming-secondary border border-gaming-secondary/20">
                  {answeredCount} / {knowledgeQuestions.length} Answered
                </span>
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2">
                {knowledgeQuestions.map((q, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    key={q.id} 
                    className="glass-panel p-5 rounded-xl border border-gaming-accent/10 hover:border-gaming-primary/30 transition-colors"
                  >
                    <p className="text-sm font-medium text-white mb-4 line-clamp-2 min-h-[40px]">{q.question}</p>
                    <div className="space-y-3">
                      {q.options.map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                            assessmentAnswers[q.id] === opt.value 
                              ? 'bg-gaming-secondary/10 border-gaming-secondary text-white' 
                              : 'border-transparent bg-gaming-bg/50 text-gaming-muted hover:bg-gaming-card hover:text-white'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.value}
                            checked={assessmentAnswers[q.id] === opt.value}
                            onChange={(e) =>
                              setAssessmentAnswers((prev) => ({
                                ...prev,
                                [q.id]: e.target.value,
                              }))
                            }
                            className="mt-1 accent-gaming-secondary"
                          />
                          <span className="text-sm">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={!isFormComplete}
                className={`w-full py-4 rounded-xl font-bold tracking-wider transition-all duration-300 flex justify-center items-center ${
                  isFormComplete 
                    ? 'bg-gradient-to-r from-gaming-primary to-gaming-secondary text-gaming-bg hover:opacity-90 shadow-[0_0_20px_rgba(0,255,157,0.3)]' 
                    : 'bg-gaming-card text-gaming-muted cursor-not-allowed opacity-50'
                }`}
              >
                CONTINUE
              </button>
            </div>
          </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;
