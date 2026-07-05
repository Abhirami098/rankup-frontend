import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, Database, PlaySquare, Settings, Check, Trash2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import api from '../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('questions');
  const [questions, setQuestions] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newQuestion, setNewQuestion] = useState({ text: '', category: 'JavaScript', difficulty: 'Medium', options: ['', '', '', ''], correctAnswer: 0, explanation: '' });
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ username: '', email: '', password: '' });
  const [metrics, setMetrics] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [duelsList, setDuelsList] = useState([]);
  const [pendingNotes, setPendingNotes] = useState([]);
  const [pendingQuestions, setPendingQuestions] = useState([]);

  useEffect(() => {
    if (activeTab === 'questions') fetchQuestions();
    if (activeTab === 'dashboard') fetchMetrics();
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'duels') fetchDuels();
    if (activeTab === 'pending') fetchPending();
  }, [activeTab]);

  const fetchPending = async () => {
    try {
      const res = await api.get('/contributions/pending');
      setPendingNotes(res.data.notes);
      setPendingQuestions(res.data.questions);
    } catch (err) { console.error(err); }
  };

  const handleApprove = async (type, id) => {
    try {
      await api.patch(`/contributions/${type}/${id}`, { status: 'approved' });
      if (type === 'notes') setPendingNotes(pendingNotes.filter(n => n._id !== id));
      if (type === 'questions') setPendingQuestions(pendingQuestions.filter(q => q._id !== id));
    } catch(err) { console.error(err); }
  };

  const handleReject = async (type, id) => {
    try {
      await api.patch(`/contributions/${type}/${id}`, { status: 'rejected' });
      if (type === 'notes') setPendingNotes(pendingNotes.filter(n => n._id !== id));
      if (type === 'questions') setPendingQuestions(pendingQuestions.filter(q => q._id !== id));
    } catch(err) { console.error(err); }
  };

  const fetchMetrics = async () => {
    try {
      const res = await api.get('/admin/metrics');
      setMetrics(res.data);
    } catch (err) { console.error(err); }
  };
  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsersList(res.data);
    } catch (err) { console.error(err); }
  };
  const fetchDuels = async () => {
    try {
      const res = await api.get('/admin/duels');
      setDuelsList(res.data);
    } catch (err) { console.error(err); }
  };
  const handleDeleteUser = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
      setUsersList(usersList.filter(u => u._id !== id));
    } catch (err) { console.error(err); }
  };

  const handleAddAdminSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/admin-register', newAdmin);
      setUsersList([res.data, ...usersList]);
      setIsAddingAdmin(false);
      setNewAdmin({ username: '', email: '', password: '' });
    } catch (err) {
      console.error('Failed to add admin', err);
      alert('Failed to add admin. Ensure email and username are unique.');
    }
  };

  useEffect(() => {
    if (activeTab === 'questions') {
      fetchQuestions();
    }
  }, [activeTab]);

  const fetchQuestions = async () => {
    try {
      const res = await api.get('/questions');
      setQuestions(res.data);
    } catch (err) {
      console.error('Failed to fetch questions', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/questions/${id}`);
      setQuestions(q => q.filter(x => x._id !== id));
    } catch (err) {
      console.error('Failed to delete', err);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/questions', newQuestion);
      setQuestions([res.data, ...questions]);
      setIsAdding(false);
      setNewQuestion({ text: '', category: 'JavaScript', difficulty: 'Medium', options: ['', '', '', ''], correctAnswer: 0, explanation: '' });
    } catch (err) {
      console.error('Failed to add question', err);
    }
  };

  // Simple protection check (AuthContext sets mock admins based on 'admin' in email)
  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="pb-12 space-y-8 pt-4 animate-fade-in">
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gaming-accent/30 pb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
            <ShieldAlert className="text-gaming-accent" size={32} />
            Admin Control Panel
          </h1>
          <p className="text-gaming-muted mt-1">Manage users, questions, duels, and system settings.</p>
        </div>
        <div className="bg-gaming-accent/20 text-gaming-accent border border-gaming-accent/50 px-4 py-2 rounded-lg font-bold text-sm tracking-widest flex items-center gap-2 uppercase shadow-[0_0_15px_rgba(255,0,85,0.2)]">
          <div className="w-2 h-2 rounded-full bg-gaming-accent animate-pulse"></div>
          Restricted Area
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-full lg:w-64 space-y-2 shrink-0">
          {[
            { id: 'dashboard', name: 'Overview', icon: Settings },
            { id: 'users', name: 'Manage Users', icon: Users },
            { id: 'questions', name: 'Questions Bank', icon: Database },
            { id: 'pending', name: 'Verification Queue', icon: ShieldCheck },
            { id: 'duels', name: 'Active Duels', icon: PlaySquare },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-gaming-accent/20 text-gaming-accent shadow-[inset_4px_0_0_#FF0055]' 
                  : 'text-gaming-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              {item.name}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 glass-panel rounded-2xl p-6 min-h-[500px]">
          {activeTab === 'questions' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Question Bank</h2>
                <button 
                  onClick={() => setIsAdding(!isAdding)}
                  className="bg-gaming-primary text-gaming-bg font-bold px-4 py-2 rounded-lg hover:scale-105 transition-transform"
                >
                  {isAdding ? 'Cancel' : '+ Add Question'}
                </button>
              </div>

              {isAdding && (
                <form onSubmit={handleAddSubmit} className="bg-black/30 p-4 rounded-lg border border-gaming-primary/30 space-y-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-gaming-muted">Question Text</label>
                    <input 
                      type="text" required
                      value={newQuestion.text} onChange={e => setNewQuestion({...newQuestion, text: e.target.value})}
                      className="input-field" placeholder="Enter question..." 
                    />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex flex-col gap-2 w-1/2">
                      <label className="text-sm text-gaming-muted">Category</label>
                      <select 
                        value={newQuestion.category} onChange={e => setNewQuestion({...newQuestion, category: e.target.value})}
                        className="input-field bg-gaming-bg"
                      >
                        <option value="JavaScript">JavaScript</option>
                        <option value="DSA">DSA</option>
                        <option value="Python">Python</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2 w-1/2">
                      <label className="text-sm text-gaming-muted">Difficulty</label>
                      <select 
                        value={newQuestion.difficulty} onChange={e => setNewQuestion({...newQuestion, difficulty: e.target.value})}
                        className="input-field bg-gaming-bg"
                      >
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="space-y-3 pt-2">
                    <label className="text-sm text-gaming-muted font-bold block border-b border-gaming-muted/20 pb-1">Answer Options</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {newQuestion.options.map((option, idx) => (
                        <div key={idx} className="flex flex-col gap-1">
                          <div className="flex justify-between items-center text-xs text-gaming-muted">
                            <span>Option {idx + 1}</span>
                            <label className="flex items-center gap-1 cursor-pointer">
                              <input 
                                type="radio" 
                                name={`correctAnswer-${idx}`} 
                                checked={newQuestion.correctAnswer === idx} 
                                onChange={() => setNewQuestion({...newQuestion, correctAnswer: idx})}
                                className="accent-gaming-primary"
                              /> 
                              <span className={newQuestion.correctAnswer === idx ? "text-gaming-primary font-bold" : ""}>Correct Answer</span>
                            </label>
                          </div>
                          <input 
                            type="text" required
                            value={option} 
                            onChange={e => {
                              const newOptions = [...newQuestion.options];
                              newOptions[idx] = e.target.value;
                              setNewQuestion({...newQuestion, options: newOptions});
                            }}
                            className={`input-field ${newQuestion.correctAnswer === idx ? 'border-gaming-primary shadow-[0_0_10px_rgba(0,255,157,0.2)]' : ''}`}
                            placeholder={`Option ${idx + 1}`} 
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-sm text-gaming-muted font-bold block border-b border-gaming-muted/20 pb-1">Explanation (Why the answer is correct)</label>
                    <textarea 
                      required
                      value={newQuestion.explanation} 
                      onChange={e => setNewQuestion({...newQuestion, explanation: e.target.value})}
                      className="input-field min-h-[80px] resize-y" 
                      placeholder="Explain the reasoning behind the correct answer..." 
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-2">Save Question</button>
                </form>
              )}

              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full text-left">
                  <thead className="bg-black/50">
                    <tr>
                      <th className="p-4 text-sm font-medium text-gaming-muted">ID</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Text</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Category</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Difficulty</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {questions.length === 0 ? (
                      <tr><td colSpan="5" className="p-6 text-center text-gaming-muted">No questions found. Add one above!</td></tr>
                    ) : questions.map((q, index) => (
                      <tr key={q._id} className="hover:bg-white/5">
                        <td className="p-4 font-mono text-xs text-gaming-muted truncate max-w-[80px]">#{index + 1}</td>
                        <td className="p-4 text-sm text-white max-w-xs xl:max-w-md truncate">{q.text}</td>
                        <td className="p-4 text-sm"><span className="bg-gaming-secondary/20 text-gaming-secondary px-2 py-1 rounded text-xs border border-gaming-secondary/30">{q.category}</span></td>
                        <td className="p-4 text-sm">
                          <span className={`font-bold ${q.difficulty === 'Easy' ? 'text-gaming-primary' : q.difficulty === 'Medium' ? 'text-yellow-400' : 'text-gaming-accent'}`}>
                            {q.difficulty}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => handleDelete(q._id)} className="text-gaming-accent hover:text-red-500 text-sm bg-red-500/10 px-3 py-1 rounded">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && metrics && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">System Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-black/30 border border-gaming-primary/20 p-6 rounded-xl flex flex-col items-center gap-2">
                  <Users className="text-gaming-primary" size={40} />
                  <p className="text-gaming-muted text-sm uppercase tracking-wider">Total Users</p>
                  <p className="text-4xl font-bold text-white">{metrics.totalUsers}</p>
                </div>
                <div className="bg-black/30 border border-gaming-secondary/20 p-6 rounded-xl flex flex-col items-center gap-2">
                  <Database className="text-gaming-secondary" size={40} />
                  <p className="text-gaming-muted text-sm uppercase tracking-wider">Total Questions</p>
                  <p className="text-4xl font-bold text-white">{metrics.totalQuestions}</p>
                </div>
                <div className="bg-black/30 border border-gaming-accent/20 p-6 rounded-xl flex flex-col items-center gap-2">
                  <PlaySquare className="text-gaming-accent" size={40} />
                  <p className="text-gaming-muted text-sm uppercase tracking-wider">Active Duels</p>
                  <p className="text-4xl font-bold text-white">{metrics.activeDuels}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Manage Users</h2>
                <button 
                  onClick={() => setIsAddingAdmin(!isAddingAdmin)}
                  className="bg-gaming-accent text-white font-bold px-4 py-2 rounded-lg hover:scale-105 transition-transform shadow-[0_0_10px_rgba(255,0,85,0.4)]"
                >
                  {isAddingAdmin ? 'Cancel' : '+ Add Admin'}
                </button>
              </div>

              {isAddingAdmin && (
                <form onSubmit={handleAddAdminSubmit} className="bg-black/30 p-4 rounded-lg border border-gaming-accent/30 space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col gap-2 w-1/3">
                      <label className="text-sm text-gaming-muted">Username</label>
                      <input 
                        type="text" required
                        value={newAdmin.username} onChange={e => setNewAdmin({...newAdmin, username: e.target.value})}
                        className="input-field border-gaming-accent/30 focus:border-gaming-accent" placeholder="AdminName" 
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-1/3">
                      <label className="text-sm text-gaming-muted">Email</label>
                      <input 
                        type="email" required
                        value={newAdmin.email} onChange={e => setNewAdmin({...newAdmin, email: e.target.value})}
                        className="input-field border-gaming-accent/30 focus:border-gaming-accent" placeholder="admin@rankup.com" 
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-1/3">
                      <label className="text-sm text-gaming-muted">Password</label>
                      <input 
                        type="password" required minLength="6"
                        value={newAdmin.password} onChange={e => setNewAdmin({...newAdmin, password: e.target.value})}
                        className="input-field border-gaming-accent/30 focus:border-gaming-accent" placeholder="••••••••" 
                      />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-2 bg-gaming-accent hover:bg-red-600 text-white rounded-lg font-bold transition-colors">Create Admin Profiler</button>
                </form>
              )}

              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full text-left">
                  <thead className="bg-black/50">
                    <tr>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Username</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Email</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Role</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {usersList.map(u => (
                      <tr key={u._id} className="hover:bg-white/5">
                        <td className="p-4 text-sm text-white font-bold">{u.username}</td>
                        <td className="p-4 text-sm text-gaming-muted">{u.email}</td>
                        <td className="p-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                            {u.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4 text-right flex items-center justify-end gap-2">
                          <button onClick={() => handleDeleteUser(u._id)} className="text-gaming-accent hover:text-red-500 text-sm bg-red-500/10 px-3 py-1 rounded">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'duels' && (
             <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Live Duels Monitor</h2>
              <div className="overflow-x-auto rounded-lg border border-white/10">
                <table className="w-full text-left">
                  <thead className="bg-black/50">
                    <tr>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Room ID</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Status</th>
                      <th className="p-4 text-sm font-medium text-gaming-muted">Players</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {duelsList.length === 0 ? (
                      <tr><td colSpan="3" className="p-6 text-center text-gaming-muted">No active duels at the moment.</td></tr>
                    ) : duelsList.map(d => (
                      <tr key={d._id} className="hover:bg-white/5">
                        <td className="p-4 font-mono text-xs text-gaming-muted">{d.roomId}</td>
                        <td className="p-4 text-sm"><span className="text-green-400 font-bold">{d.status}</span></td>
                        <td className="p-4 text-sm text-white">{d.players.map(p => p.username).join(' vs ') || 'Awaiting...'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pending' && (
             <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Pending Contributions</h2>
              
              <h3 className="text-xl font-bold text-gaming-muted mt-8 mb-4">Questions</h3>
              <div className="space-y-4">
                {pendingQuestions.length === 0 ? <p className="text-gaming-muted">No pending questions.</p> : pendingQuestions.map(q => (
                  <div key={q._id} className="glass-panel p-4 rounded-xl border-l-4 border-l-yellow-400">
                    <p className="font-bold text-white text-lg">"{q.text}"</p>
                    <p className="text-sm text-gaming-muted mt-1">By: {q.author ? q.author.username : 'Unknown'} | Category: {q.category} | Diff: {q.difficulty}</p>
                    <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
                      {q.options.map((opt, i) => (
                        <div key={i} className={`p-2 rounded bg-white/5 ${q.correctAnswer === i ? 'text-gaming-primary font-bold border border-gaming-primary/50' : 'text-gray-400'}`}>{opt}</div>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-4">
                      <button onClick={() => handleApprove('questions', q._id)} className="bg-gaming-primary text-black font-bold rounded-lg hover:opacity-90 transition-opacity py-2 px-6">Approve</button>
                      <button onClick={() => handleReject('questions', q._id)} className="bg-transparent border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold rounded-lg transition-colors py-2 px-6">Reject</button>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-gaming-secondary mt-12 mb-4">Educational Notes</h3>
              <div className="space-y-4">
                {pendingNotes.length === 0 ? <p className="text-gaming-muted">No pending notes.</p> : pendingNotes.map(n => (
                  <div key={n._id} className="glass-panel p-4 rounded-xl border-l-4 border-l-gaming-secondary">
                    <p className="font-bold text-white text-lg">{n.title}</p>
                    <p className="text-sm text-gaming-muted mt-1">By: {n.author ? n.author.username : 'Unknown'} | Category: {n.category}</p>
                    <p className="mt-4 text-sm text-gray-300 bg-black/40 p-4 rounded-xl whitespace-pre-wrap">{n.content}</p>
                    <div className="mt-4 flex gap-4">
                      <button onClick={() => handleApprove('notes', n._id)} className="bg-gaming-secondary text-white font-bold rounded-lg hover:opacity-90 transition-opacity py-2 px-6">Approve</button>
                      <button onClick={() => handleReject('notes', n._id)} className="bg-transparent border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold rounded-lg transition-colors py-2 px-6">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
