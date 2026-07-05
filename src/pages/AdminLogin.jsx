import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, AlertCircle } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { adminLogin, logout } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await adminLogin(email, password);
    setLoading(false);

    if (result.success) {
      const storedUser = JSON.parse(localStorage.getItem('rankup_user'));
      if (storedUser && storedUser.role === 'admin') {
        navigate('/admindashboard');
      } else {
        // Log them back out if normal user
        setError('Access Restricted: Administrators Only. Your violation has been logged.');
        logout();
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center -mt-20">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group border-red-900/40">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-red-600/10 blur-[80px] -z-10 group-hover:bg-red-600/20 transition-colors duration-500"></div>

          <div className="flex flex-col items-center mb-8">
            <Link to="/about" className="cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-900 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:scale-105 transition-transform duration-300">
                <Shield className="text-white" size={32} />
              </div>
            </Link>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-red-600 text-center tracking-tight">
              Admin Portal
            </h1>
            <p className="text-gaming-muted text-sm mt-2 text-center">
              Elevated access required.
            </p>
          </div>



          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-900/30 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg flex items-center gap-3 text-sm"
              >
                <AlertCircle size={20} className="shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-gaming-muted ml-1">Admin Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gaming-muted" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-11 focus:border-red-500"
                  placeholder="admin@rankup.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gaming-muted ml-1">Admin Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gaming-muted" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-11 focus:border-red-500"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 mt-4 flex justify-center items-center shadow-[0_0_15px_rgba(220,38,38,0.3)] border-red-500/50 hover:border-red-400"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'ACCESS COMMAND CENTER'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-gaming-muted text-sm flex flex-col gap-2">
            <Link to="/login" className="text-gaming-primary hover:underline font-medium opacity-70 mt-2">
              Return to Player Login
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
