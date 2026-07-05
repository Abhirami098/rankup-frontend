import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { Users, Library, MessageSquare, Award, UserPlus, Check, ShieldCheck } from 'lucide-react';
import api from '../services/api';

const Community = () => {
  const { user, setUser } = useAuth();
  const { socket } = useSocket();
  const [activeTab, setActiveTab] = useState('leaderboard'); // 'leaderboard', 'qna', 'notes'
  
  // Data State
  const [usersList, setUsersList] = useState([]);
  const [forumPosts, setForumPosts] = useState([]);
  const [notesList, setNotesList] = useState([]);
  
  // Sub-State
  const [newQuestion, setNewQuestion] = useState('');
  const [answerInputs, setAnswerInputs] = useState({});
  const [selectedUser, setSelectedUser] = useState(null); // For Profile Modal

  useEffect(() => {
    if (activeTab === 'leaderboard') fetchUsers();
    if (activeTab === 'qna') fetchForum();
    if (activeTab === 'notes') fetchNotes();
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      // Sort by skill level descending
      const sorted = res.data.sort((a, b) => b.skillLevel - a.skillLevel);
      setUsersList(sorted);
    } catch(err) { console.error(err); }
  };

  const fetchForum = async () => {
    try {
      const res = await api.get('/forum');
      setForumPosts(res.data);
    } catch(err) { console.error(err); }
  };

  const fetchNotes = async () => {
    try {
      const res = await api.get('/contributions/notes');
      setNotesList(res.data);
    } catch(err) { console.error(err); }
  };

  const handlePostForum = async (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    try {
      const res = await api.post('/forum', { queryText: newQuestion, authorId: user._id });
      // manually populate to avoid refetching immediately
      res.data.askedBy = { _id: user._id, username: user.username, title: user.title, skillLevel: user.skillLevel };
      setForumPosts([res.data, ...forumPosts]);
      setNewQuestion('');
    } catch(err) { console.error(err); }
  };

  const handleAnswerForum = async (postId) => {
    const text = answerInputs[postId];
    if (!text || !text.trim()) return;
    try {
      const res = await api.patch(`/forum/${postId}/answer`, { responseText: text, answererId: user._id });
      setForumPosts(forumPosts.map(p => p._id === postId ? res.data : p));
      setAnswerInputs({ ...answerInputs, [postId]: '' });
    } catch(err) { console.error(err); }
  };

  const handleAddFriend = async (targetUser) => {
    try {
      if (!user) return alert("Please log in");
      await api.post(`/users/${user._id}/friend-requests`, { receiverId: targetUser._id });
      alert(`Friend request sent to ${targetUser.username}!`);
      
      if (socket) {
        socket.emit('send_friend_request', {
           receiverId: targetUser._id,
           senderId: user._id,
           senderName: user.name,
           senderTitle: user.title
        });
      }
    } catch(err) { 
      console.error(err); 
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  const isAdvanced = user?.skillLevel >= 1500;
  
  // Checking local user object friends list (which might be an array of objects or strings)
  const isFriend = (targetId) => {
      if (!user || (!user.friends && !user.friendIds)) return false;
      // Some implementations might return population or raw ids. Handle safely.
      const friendsList = user.friends || [];
      return friendsList.some(f => (f._id || f) === targetId);
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 animate-fade-in relative z-10">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-4xl font-display font-black text-white uppercase tracking-tight mb-2">Community Nexus</h1>
        <p className="text-gaming-muted max-w-xl">
          Connect with peers, get help from advanced scholars, read study notes, and climb the leaderboard.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button onClick={() => setActiveTab('leaderboard')} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'leaderboard' ? 'bg-gaming-primary text-black shadow-[0_0_15px_rgba(0,255,157,0.4)]' : 'glass-panel text-gaming-muted hover:text-white'}`}>
          <Users size={20} /> Leaderboard
        </button>
        <button onClick={() => setActiveTab('qna')} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'qna' ? 'bg-gaming-secondary text-white shadow-[0_0_15px_rgba(123,44,191,0.4)]' : 'glass-panel text-gaming-muted hover:text-white'}`}>
          <MessageSquare size={20} /> Q&A Forum
        </button>
        <button onClick={() => setActiveTab('notes')} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'notes' ? 'bg-gaming-accent text-white shadow-[0_0_15px_rgba(255,0,85,0.4)]' : 'glass-panel text-gaming-muted hover:text-white'}`}>
          <Library size={20} /> Notes Vault
        </button>
      </div>

      {/* LEADERBOARD & USERS */}
      {activeTab === 'leaderboard' && (
        <div className="glass-panel rounded-2xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usersList.map((u, i) => (
              <div key={u._id} className="bg-black/40 border border-white/5 p-6 rounded-xl flex flex-col items-center text-center relative overflow-hidden group">
                {i < 3 && (
                  <div className={`absolute top-0 w-full h-1 ${i === 0 ? 'bg-yellow-400' : i === 1 ? 'bg-gray-300' : 'bg-orange-400'}`}></div>
                )}
                
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gaming-dark to-black border-2 border-gaming-muted flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-white">{u.username[0].toUpperCase()}</span>
                </div>
                
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  {u.username}
                  {u.skillLevel >= 1500 && <Award size={16} className="text-yellow-400" title="Advanced User" />}
                </h3>
                <p className="text-xs text-gaming-primary font-bold uppercase tracking-widest">{u.title || 'Beginner'}</p>
                
                <div className="mt-4 flex gap-4 w-full justify-center text-sm font-mono text-gaming-muted">
                  <div className="bg-white/5 px-3 py-1 rounded">MMR: {u.skillLevel || 0}</div>
                  <div className="bg-white/5 px-3 py-1 rounded">Score: {u.score || 0}</div>
                </div>

                <div className="mt-6 flex gap-2 w-full">
                  <button onClick={() => setSelectedUser(u)} className="flex-1 btn-outline py-2 text-sm border-white/10 text-white hover:border-white/30">Profile</button>
                  {user && user._id !== u._id && (
                    isFriend(u._id) ? (
                       <button disabled className="flex-1 bg-white/10 text-gaming-primary font-bold py-2 rounded-lg text-sm flex items-center justify-center gap-1 cursor-default"><Check size={14} /> Friends</button>
                    ) : (
                       <button onClick={() => handleAddFriend(u)} className="flex-1 bg-gaming-secondary text-white font-bold py-2 rounded-lg text-sm hover:bg-opacity-80 flex items-center justify-center gap-1"><UserPlus size={14} /> Add</button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Q&A FORUM */}
      {activeTab === 'qna' && (
        <div className="space-y-6">
          <form onSubmit={handlePostForum} className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row gap-4">
            <input 
              type="text" 
              value={newQuestion} 
              onChange={e => setNewQuestion(e.target.value)} 
              placeholder="Ask a question to the community..." 
              className="flex-1 input-field bg-black/40 border-white/10"
              required 
            />
            <button type="submit" className="bg-gaming-secondary text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity whitespace-nowrap">Ask Question</button>
          </form>

          <div className="space-y-4">
            {forumPosts.map(post => (
              <div key={post._id} className="glass-panel p-6 rounded-2xl border-l-4 border-l-gaming-secondary">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">"{post.queryText}"</h3>
                    <p className="text-sm text-gaming-muted mt-1">Asked by {post.askedBy?.username} • Rank: {post.askedBy?.title}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${post.status === 'answered' ? 'bg-gaming-primary/20 text-gaming-primary border border-gaming-primary/30' : 'bg-gaming-secondary/20 text-gaming-secondary border border-gaming-secondary/30'}`}>
                    {post.status}
                  </span>
                </div>

                {post.status === 'answered' && post.responseText && (
                  <div className="bg-black/40 border border-gaming-primary/20 p-5 rounded-xl ml-4 sm:ml-8 relative">
                    <div className="absolute top-5 -left-3 border-y-8 border-y-transparent border-r-[12px] border-r-gaming-primary/20"></div>
                    <p className="text-sm text-gaming-primary font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                       <ShieldCheck size={16} /> Solution by {post.answeredBy?.username} (Advanced)
                    </p>
                    <p className="text-gray-200 whitespace-pre-wrap">{post.responseText}</p>
                  </div>
                )}

                {post.status === 'open' && isAdvanced && (
                   <div className="mt-4 flex gap-2 ml-4 sm:ml-8">
                     <textarea 
                       value={answerInputs[post._id] || ''} 
                       onChange={e => setAnswerInputs({...answerInputs, [post._id]: e.target.value})} 
                       placeholder="Provide the solution..." 
                       className="flex-1 input-field text-sm min-h-[50px] resize-y"
                     />
                     <button onClick={() => handleAnswerForum(post._id)} className="btn-primary py-2 px-6">Submit Answer</button>
                   </div>
                )}
              </div>
            ))}
            {forumPosts.length === 0 && <p className="text-center text-gaming-muted p-10">No questions asked yet. Be the first!</p>}
          </div>
        </div>
      )}

      {/* NOTES VAULT */}
      {activeTab === 'notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {notesList.map(note => (
            <div key={note._id} className="glass-panel p-8 rounded-2xl transition-transform hover:-translate-y-1 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gaming-accent/10 rounded-full blur-[50px] group-hover:bg-gaming-accent/20 transition-all"></div>
              
              <div className="flex justify-between items-start mb-6">
                <span className="bg-gaming-accent/20 text-gaming-accent border border-gaming-accent/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {note.category}
                </span>
                <span className="text-xs text-gaming-muted flex items-center gap-1"><Check size={14} className="text-gaming-primary"/> Verified</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{note.title}</h3>
              <p className="text-sm text-gaming-muted mb-6 border-b border-white/10 pb-4">Authored by <span className="text-gaming-primary">{note.author?.username}</span> • {note.author?.title}</p>
              
              <div className="bg-black/30 p-5 rounded-xl text-gray-300 text-sm whitespace-pre-wrap leading-relaxed max-h-[300px] overflow-y-auto custom-scrollbar relative z-10">
                {note.content}
              </div>
            </div>
          ))}
          {notesList.length === 0 && <p className="text-gaming-muted col-span-2 text-center p-10">No notes in the vault yet.</p>}
        </div>
      )}

      {/* PROFILE MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedUser(null)}>
          <div className="glass-panel max-w-md w-full rounded-3xl overflow-hidden relative" onClick={e => e.stopPropagation()}>
            <div className={`h-32 bg-gradient-to-r ${selectedUser.skillLevel >= 1500 ? 'from-yellow-500 via-orange-500 to-red-500' : 'from-gaming-primary via-gaming-secondary to-gaming-accent'} opacity-30`}></div>
            <div className="p-8 -mt-16 relative flex flex-col items-center text-center">
               <div className={`w-24 h-24 rounded-full bg-black border-4 ${selectedUser.skillLevel >= 1500 ? 'border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.5)]' : 'border-gaming-primary shadow-[0_0_20px_rgba(0,255,157,0.5)]'} flex items-center justify-center mb-4`}>
                 <span className="text-4xl font-bold text-white">{selectedUser.username[0].toUpperCase()}</span>
               </div>
               
               <h2 className="text-3xl font-bold text-white mb-1 flex items-center gap-2">
                 {selectedUser.username}
                 {selectedUser.skillLevel >= 1500 && <Award size={20} className="text-yellow-400" />}
               </h2>
               <p className={`${selectedUser.skillLevel >= 1500 ? 'text-yellow-400' : 'text-gaming-primary'} font-bold uppercase tracking-widest text-sm mb-6`}>{selectedUser.title}</p>
               
               <div className="grid grid-cols-2 gap-4 w-full mb-8">
                 <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                   <p className="text-gaming-muted text-xs uppercase mb-1">Skill Level</p>
                   <p className="text-2xl font-mono text-white">{selectedUser.skillLevel || 0}</p>
                 </div>
                 <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                   <p className="text-gaming-muted text-xs uppercase mb-1">Subject</p>
                   <p className="text-xl font-bold text-white capitalize">{selectedUser.subjectPreference || 'Versatile'}</p>
                 </div>
               </div>
               
               <div className="w-full text-left bg-black/40 border border-white/10 p-5 rounded-xl max-h-[200px] overflow-y-auto">
                 <h4 className="text-sm font-bold text-gaming-muted mb-3 uppercase tracking-wider border-b border-white/10 pb-2">Achievements</h4>
                 <ul className="space-y-3 mt-4">
                   {/* Automatically grant achievements based on skill level */}
                   <li className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 p-3 rounded-lg"><Check size={16} className="text-gaming-primary shrink-0" /> <span className="font-medium">Registered RankUp Member</span></li>
                   {selectedUser.skillLevel >= 1000 && <li className="flex items-center gap-3 text-sm text-gray-300 bg-gaming-secondary/10 border border-gaming-secondary/20 p-3 rounded-lg"><Award size={16} className="text-gaming-secondary shrink-0" /> <span className="font-medium">Scholar of Code</span></li>}
                   {selectedUser.skillLevel >= 1500 && <li className="flex items-center gap-3 text-sm bg-yellow-400/10 border border-yellow-400/20 p-3 rounded-lg"><Award size={18} className="text-yellow-400 shrink-0" /> <span className="font-bold text-yellow-100">Advanced Grandmaster</span></li>}
                   {selectedUser.achievements && selectedUser.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 p-3 rounded-lg"><Check size={16} className="text-gaming-primary shrink-0" /> <span className="font-medium">{ach}</span></li>
                   ))}
                 </ul>
               </div>

               <button onClick={() => setSelectedUser(null)} className="mt-8 btn-outline w-full py-3">Close Profile</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
