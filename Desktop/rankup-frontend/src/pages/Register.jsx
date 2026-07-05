import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Swords, Mail, Lock, User, AlertCircle } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = await register(name, email, password);
    setLoading(false);

    if (result.success) {
      navigate('/onboarding');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center -mt-10 pb-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
          {/* Animated Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gaming-secondary/20 blur-[80px] -z-10 group-hover:bg-gaming-secondary/30 transition-colors duration-500"></div>

          <div className="flex flex-col items-center mb-8">
            <Link to="/about" className="cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-br from-gaming-secondary to-gaming-primary rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(123,44,191,0.4)] hover:scale-105 transition-transform duration-300">
                <Swords className="text-white" size={32} />
              </div>
            </Link>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gaming-muted text-center tracking-tight">
              Create Account
            </h1>
            <p className="text-gaming-muted text-sm mt-2 text-center">
              Join RankUp to start your competitive learning journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
              <label className="text-sm font-medium text-gaming-muted ml-1">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gaming-muted" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-field pl-11 focus:ring-gaming-secondary focus:border-gaming-secondary"
                  placeholder="ProCoder99"
                />
              </div>
            </div>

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
                  className="input-field pl-11 focus:ring-gaming-secondary focus:border-gaming-secondary"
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
                  className="input-field pl-11 focus:ring-gaming-secondary focus:border-gaming-secondary"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gaming-muted ml-1">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gaming-muted" />
                </div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field pl-11 focus:ring-gaming-secondary focus:border-gaming-secondary"
                  placeholder="••••••••"
                />
              </div>
            </div>



            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-secondary mt-6 flex justify-center items-center"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'REGISTER'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-gaming-muted text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-gaming-secondary hover:underline font-medium">
              Login here
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;


