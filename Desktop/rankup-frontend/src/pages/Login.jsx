import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Swords, Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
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
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
          {/* Animated Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gaming-primary/20 blur-[80px] -z-10 group-hover:bg-gaming-primary/30 transition-colors duration-500"></div>

          <div className="flex flex-col items-center mb-8">
            <Link to="/about" className="cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-gaming-primary to-gaming-secondary rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,255,157,0.4)] hover:scale-105 transition-transform duration-300">
                <Swords className="text-gaming-bg" size={32} />
              </div>
            </Link>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gaming-muted text-center tracking-tight">
              Welcome Back
            </h1>
            <p className="text-gaming-muted text-sm mt-2 text-center">
              Enter your credentials to access your account. 
            </p>
          </div>



          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gaming-accent/10 border border-gaming-accent/50 text-gaming-accent px-4 py-3 rounded-lg flex items-center gap-3 text-sm"
              >
                <AlertCircle size={16} />
                {error}
              </motion.div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-gaming-muted ml-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gaming-muted" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-11"
                  placeholder="player@rankup.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gaming-muted ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gaming-muted" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-11"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary mt-4 flex justify-center items-center"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-gaming-bg border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'LOGIN TO RANKUP'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-gaming-muted text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-gaming-primary hover:underline font-medium">
              Register here
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
