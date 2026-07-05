import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, HelpCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';
import { Navigate } from 'react-router-dom';

const Contribute = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('question'); // 'question' | 'note'
  const [successMsg, setSuccessMsg] = useState('');

  const [questionData, setQuestionData] = useState({ text: '', category: 'JavaScript', difficulty: 'Medium', options: ['', '', '', ''], correctAnswer: 0, explanation: '' });
  const [noteData, setNoteData] = useState({ title: '', content: '', category: 'JavaScript' });

  // Only Scholars and Advanced can contribute
  if (!user || user.skillLevel < 1000) {
    return <Navigate to="/dashboard" />;
  }

  const isAdvanced = user.skillLevel >= 1500;
  // Advanced gets auto-approval. Scholar logic routes to queue.
  const autoApprove = isAdvanced;

  const handleQuestionSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/contributions/questions', { 
        ...questionData, 
        authorId: user._id,
        status: autoApprove ? 'approved' : 'pending' 
      });
      setSuccessMsg(`Question submitted successfully! ${autoApprove ? 'It is live in the Duel Room.' : 'Waiting for Admin verification.'}`);
      setQuestionData({ text: '', category: 'JavaScript', difficulty: 'Medium', options: ['', '', '', ''], correctAnswer: 0, explanation: '' });
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleNoteSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/contributions/notes', { 
        ...noteData, 
        authorId: user._id,
        status: autoApprove ? 'approved' : 'pending' 
      });
      setSuccessMsg(`Note submitted successfully! ${autoApprove ? 'It is live in the Community Vault.' : 'Waiting for Admin verification.'}`);
      setNoteData({ title: '', content: '', category: 'JavaScript' });
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 animate-fade-in px-4">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-4xl font-display font-black text-white uppercase tracking-tight mb-2">Knowledge Forge</h1>
        <p className="text-gaming-muted max-w-xl">
          Welcome, {user.title}. Here you can forge new challenges for players or archive essential study notes. 
          {autoApprove ? ' Your contributions are auto-approved.' : ' Your submissions will be reviewed by Admins.'}
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button 
          onClick={() => setActiveTab('question')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'question' ? 'bg-gaming-primary text-gaming-bg shadow-[0_0_15px_rgba(0,255,157,0.4)]' : 'glass-panel text-gaming-muted hover:text-white'}`}
        >
          <HelpCircle size={20} /> Duel Question
        </button>
        <button 
          onClick={() => setActiveTab('note')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'note' ? 'bg-gaming-secondary text-white shadow-[0_0_15px_rgba(123,44,191,0.4)]' : 'glass-panel text-gaming-muted hover:text-white'}`}
        >
          <BookOpen size={20} /> Education Note
        </button>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 rounded-xl border border-gaming-primary bg-gaming-primary/10 flex items-center gap-3 text-white font-bold animate-pulse">
          <CheckCircle className="text-gaming-primary" />
          {successMsg}
        </div>
      )}

      {activeTab === 'question' && (
        <form onSubmit={handleQuestionSubmit} className="glass-panel p-8 rounded-2xl space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gaming-muted">Question Text</label>
            <textarea required value={questionData.text} onChange={e => setQuestionData({...questionData, text: e.target.value})} className="input-field min-h-[80px]" placeholder="What is..."></textarea>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gaming-muted">Category</label>
              <select value={questionData.category} onChange={e => setQuestionData({...questionData, category: e.target.value})} className="input-field bg-gaming-bg">
                <option value="JavaScript">JavaScript</option>
                <option value="DSA">DSA</option>
                <option value="Python">Python</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gaming-muted">Difficulty</label>
              <select value={questionData.difficulty} onChange={e => setQuestionData({...questionData, difficulty: e.target.value})} className="input-field bg-gaming-bg">
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="text-sm font-bold text-gaming-muted block border-b border-white/10 pb-1">Answer Options</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questionData.options.map((opt, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-xs text-gaming-muted">
                    <span>Option {idx + 1}</span>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="optRadio" checked={questionData.correctAnswer === idx} onChange={() => setQuestionData({...questionData, correctAnswer: idx})} className="accent-gaming-primary" /> 
                      <span className={questionData.correctAnswer === idx ? "text-gaming-primary font-bold" : ""}>Correct</span>
                    </label>
                  </div>
                  <input type="text" required value={opt} onChange={e => {
                      const newOpts = [...questionData.options];
                      newOpts[idx] = e.target.value;
                      setQuestionData({...questionData, options: newOpts});
                    }} className={`input-field ${questionData.correctAnswer === idx ? 'border-gaming-primary shadow-[0_0_10px_rgba(0,255,157,0.2)]' : ''}`} placeholder={`Option ${idx + 1}...`} />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gaming-muted">Explanation</label>
            <textarea required value={questionData.explanation} onChange={e => setQuestionData({...questionData, explanation: e.target.value})} className="input-field min-h-[80px]" placeholder="Explain why the answer is correct..."></textarea>
          </div>

          <button type="submit" className="btn-primary w-full py-4 uppercase tracking-widest text-lg font-black">Forge Question</button>
        </form>
      )}

      {activeTab === 'note' && (
        <form onSubmit={handleNoteSubmit} className="glass-panel p-8 rounded-2xl space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gaming-muted">Note Title</label>
            <input type="text" required value={noteData.title} onChange={e => setNoteData({...noteData, title: e.target.value})} className="input-field" placeholder="e.g. Understanding React Hooks" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gaming-muted">Category</label>
            <select value={noteData.category} onChange={e => setNoteData({...noteData, category: e.target.value})} className="input-field bg-gaming-bg">
              <option value="JavaScript">JavaScript</option>
              <option value="DSA">DSA</option>
              <option value="Python">Python</option>
              <option value="General">General Programming</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gaming-muted">Content / Guide</label>
            <textarea required value={noteData.content} onChange={e => setNoteData({...noteData, content: e.target.value})} className="input-field min-h-[200px]" placeholder="Write your educational note here. You can use Markdown formatting..."></textarea>
          </div>

          <button type="submit" className="w-full py-4 uppercase tracking-widest text-lg font-black bg-gaming-secondary text-white rounded-xl shadow-[0_0_20px_rgba(123,44,191,0.3)] hover:bg-opacity-90 transition-all">Publish Note</button>
        </form>
      )}
    </div>
  );
};

export default Contribute;
