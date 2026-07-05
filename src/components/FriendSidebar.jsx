import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlus, Check, MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import api from '../services/api';

const FriendSidebar = ({ isOpen, onClose }) => {
  const { user, setUser } = useAuth();
  const { socket } = useSocket();
  const [activeTab, setActiveTab] = useState('friends'); // 'friends', 'requests', 'chat'
  const [requests, setRequests] = useState([]);
  const [friends, setFriends] = useState([]); // This could be populated from backend
  const [activeChatFriend, setActiveChatFriend] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Fetch pending requests on mount/open
  useEffect(() => {
    if (isOpen && user) {
      fetchRequests();
      // Fetch friends from user object or backend (mocked for now)
      if (user.friends) {
        // Ideally we fetch full details, here we just assume ids or populated
        // We'll mock friends array for UI if empty
      }
    }
  }, [isOpen, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (data) => {
      // If the message is from our active chat friend, append it
      if (data.senderId === activeChatFriend?._id || data.receiverId === activeChatFriend?._id) {
         setMessages(prev => [...prev, data]);
      } else {
         // Show notification bell or unread count
      }
    };

    const handleReceiveRequest = (data) => {
      setRequests(prev => [...prev, { _id: data.timestamp, sender: { _id: data.senderId, username: data.senderName, title: data.senderTitle } }]);
    };

    socket.on('receive_message', handleReceiveMessage);
    socket.on('receive_friend_request', handleReceiveRequest);

    return () => {
      socket.off('receive_message', handleReceiveMessage);
      socket.off('receive_friend_request', handleReceiveRequest);
    };
  }, [socket, activeChatFriend]);

  const fetchRequests = async () => {
    try {
      const res = await api.get(`/users/${user._id}/friend-requests/pending`);
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadChat = async (friend) => {
    setActiveChatFriend(friend);
    setActiveTab('chat');
    try {
      const res = await api.get(`/chat/${user._id}/${friend._id}`);
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to load chat history", err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChatFriend) return;

    const msgData = {
      senderId: user._id, // Used for socket payload
      senderName: user.name,
      receiverId: activeChatFriend._id,
      content: newMessage,
      timestamp: new Date()
    };

    // Optimistically add to UI
    setMessages(prev => [...prev, msgData]);
    setNewMessage('');

    // Emit over socket
    if (socket) {
      socket.emit('send_message', msgData);
    }

    // Save to DB
    try {
      await api.post('/chat', {
        sender: user._id,
        receiver: activeChatFriend._id,
        content: msgData.content
      });
    } catch (err) {
      console.error(err);
    }
  };

  const acceptRequest = async (requestId, senderObj) => {
    try {
      await api.put(`/users/${user._id}/friend-requests/${requestId}/accept`);
      setRequests(requests.filter(req => req._id !== requestId));
      
      const updatedUser = { ...user, friends: [...(user.friends || []), senderObj] };
      setUser(updatedUser);
      localStorage.setItem('rankup_user', JSON.stringify(updatedUser));
      
      // Update UI friends list optimistic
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
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }} 
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed right-0 top-0 bottom-0 w-full md:w-[450px] bg-gaming-surface border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
              <h2 className="font-bold text-xl text-white">Social Hub</h2>
              <button onClick={onClose} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-gaming-muted transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            {activeTab !== 'chat' && (
              <div className="flex p-2 gap-2 border-b border-white/5 bg-black/10">
                <button 
                  onClick={() => setActiveTab('friends')}
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'friends' ? 'bg-gaming-primary/20 text-gaming-primary' : 'text-gaming-muted hover:bg-white/5'}`}
                >
                  Friends
                </button>
                <button 
                  onClick={() => setActiveTab('requests')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'requests' ? 'bg-gaming-secondary/20 text-gaming-secondary' : 'text-gaming-muted hover:bg-white/5'}`}
                >
                  Requests
                  {requests.length > 0 && <span className="bg-gaming-secondary text-black px-2 py-0.5 rounded-full text-xs">{requests.length}</span>}
                </button>
              </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              
              {activeTab === 'friends' && (
                <div className="space-y-3">
                  {user?.friends?.length > 0 ? (
                    user.friends.map(friend => {
                       // Mongoose populate might leave it as strings if not populated properly in UI state, mock render:
                       const friendId = typeof friend === 'string' ? friend : friend._id;
                       const friendName = typeof friend === 'string' ? `Player_${friend.substring(0,4)}` : friend.username;
                       return (
                        <div key={friendId} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-gaming-primary/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gaming-primary to-gaming-secondary flex items-center justify-center text-black font-bold">
                              {friendName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white">{friendName}</p>
                              <p className="text-xs text-gaming-primary">Online</p>
                            </div>
                          </div>
                          <button onClick={() => loadChat({ _id: friendId, username: friendName })} className="p-2 text-gaming-muted hover:text-white bg-black/30 rounded-lg hover:bg-gaming-primary/20 transition-all">
                            <MessageSquare size={16} />
                          </button>
                        </div>
                       );
                    })
                  ) : (
                    <div className="text-center text-gaming-muted mt-10">
                      <UserPlus className="mx-auto mb-3 opacity-50" size={32} />
                      <p>You have no friends yet.</p>
                      <p className="text-sm mt-1">Browse the leaderboard to add rivals!</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'requests' && (
                <div className="space-y-3">
                  {requests.length > 0 ? (
                    requests.map(req => (
                      <div key={req._id} className="p-3 rounded-xl bg-gaming-secondary/5 border border-gaming-secondary/20">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="flex-1">
                             <p className="text-sm font-bold text-white">{req.sender?.username || "Player"}</p>
                             <p className="text-xs text-gaming-secondary">{req.sender?.title || "RankUp Player"}</p>
                           </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => acceptRequest(req._id, req.sender)} className="flex-1 py-1.5 bg-gaming-primary/20 text-gaming-primary border border-gaming-primary/30 rounded-lg text-sm font-bold hover:bg-gaming-primary hover:text-black transition-colors flex justify-center items-center gap-1">
                             <Check size={16} /> Accept
                          </button>
                          <button onClick={() => rejectRequest(req._id)} className="flex-1 py-1.5 bg-black/40 text-gaming-muted rounded-lg text-sm font-bold hover:bg-gaming-accent/20 hover:text-gaming-accent transition-colors flex justify-center items-center gap-1">
                             <X size={16} /> Decline
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-gaming-muted mt-10">
                      <p>No pending friend requests.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'chat' && activeChatFriend && (
                <div className="flex flex-col h-full -mx-4 -mt-4 bg-[#0a0f16]">
                  <div className="p-3 bg-black/40 border-b border-white/5 flex items-center gap-3 sticky top-0 z-10">
                    <button onClick={() => setActiveTab('friends')} className="p-1.5 hover:bg-white/10 rounded-lg text-gaming-muted">
                      ←
                    </button>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gaming-primary flex items-center justify-center text-black font-bold">
                        {activeChatFriend.username.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-bold text-sm text-white">{activeChatFriend.username}</span>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                    {messages.length === 0 && (
                      <p className="text-center text-gaming-muted text-xs mt-4">Start of conversation</p>
                    )}
                    {messages.map((m, idx) => {
                      const isMe = m.senderId === user._id || m.sender === user._id;
                      return (
                        <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                           <div className={`max-w-[75%] p-3 rounded-2xl text-sm ${isMe ? 'bg-gaming-primary text-black rounded-tr-none' : 'bg-white/10 text-white rounded-tl-none'}`}>
                             {m.content}
                           </div>
                           <span className="text-[10px] text-gaming-muted mt-1">{new Date(m.timestamp || m.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  <form onSubmit={sendMessage} className="p-3 bg-black/40 border-t border-white/5 flex gap-2">
                    <input 
                      type="text" 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white focus:outline-none focus:border-gaming-primary focus:ring-1 focus:ring-gaming-primary"
                    />
                    <button type="submit" disabled={!newMessage.trim()} className="w-10 h-10 rounded-xl bg-gaming-primary text-black flex items-center justify-center disabled:opacity-50 disabled:bg-white/10 disabled:text-gaming-muted transition-colors">
                      <Send size={16} />
                    </button>
                  </form>
                </div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FriendSidebar;
