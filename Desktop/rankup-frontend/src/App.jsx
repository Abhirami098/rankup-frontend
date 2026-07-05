import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DuelMatchmaking from './pages/DuelMatchmaking';
import DuelRoom from './pages/DuelRoom';
import Leaderboard from './pages/Leaderboard';
import Community from './pages/Community';
import Contribute from './pages/Contribute';
import Visualizations from './pages/Visualizations';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import AdminVisualizations from './pages/AdminVisualizations';
import Onboarding from './pages/Onboarding';
import About from './pages/About';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-glow w-16 h-16 rounded-full border-4 border-gaming-primary border-t-transparent"></div></div>;
  if (!user) return <Navigate to="/login" />;
  
  return children;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-glow w-16 h-16 rounded-full border-4 border-red-600 border-t-transparent"></div></div>;
  if (!user) return <Navigate to="/admin-login" />;
  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-hero-pattern">
        <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
        <Navbar />
        <main className="flex-grow z-10 pt-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-register" element={<AdminRegister />} />
            <Route path="/register" element={<Register />} />
            <Route path="/about" element={<About />} />
            
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/matchmaking" element={<ProtectedRoute><DuelMatchmaking /></ProtectedRoute>} />
            <Route path="/duel/:roomId" element={<ProtectedRoute><DuelRoom /></ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
            <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
            <Route path="/contribute" element={<ProtectedRoute><Contribute /></ProtectedRoute>} />
            <Route path="/visualizations" element={<ProtectedRoute><Visualizations /></ProtectedRoute>} />
            <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
            
            {/* Admin protection */}
            <Route path="/admindashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin-visualizations" element={<AdminRoute><AdminVisualizations /></AdminRoute>} />
            
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
