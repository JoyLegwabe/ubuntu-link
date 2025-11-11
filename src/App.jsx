
import React, { useState, createContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Scholarships from './pages/Scholarships';
import Mentorship from './pages/Mentorship';
import ResumeBuilder from './pages/ResumeBuilder';
import Admin from './pages/Admin';
import Auth from './pages/Auth';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

export const UserContext = createContext(null);

import { useNavigate } from 'react-router-dom';

function App() {
  // Simulated auth state (replace with Firebase logic later)
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  function handleLogout() {
    setUser(null);
    navigate('/auth');
  }

  return (
    <UserContext.Provider value={user}>
      <div className="app-container">
        {/* Navbar always shows, but only shows full links if logged in */}
        <Navbar user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Auth routes always accessible */}
          <Route path="/auth/*" element={<Auth setUser={setUser} />} />
          {/* Protected routes: only show if logged in */}
          {user && <Route path="/dashboard" element={<Dashboard />} />}
          {user && <Route path="/jobs" element={<Jobs />} />}
          {user && <Route path="/scholarships" element={<Scholarships />} />}
          {user && <Route path="/mentorship" element={<Mentorship />} />}
          {user && <Route path="/resume" element={<ResumeBuilder />} />}
          {user && <Route path="/admin" element={<Admin />} />}
          {/* Redirect protected routes to /auth if not logged in */}
          {!user && <Route path="/dashboard" element={<Navigate to="/auth" />} />}
          {!user && <Route path="/jobs" element={<Navigate to="/auth" />} />}
          {!user && <Route path="/scholarships" element={<Navigate to="/auth" />} />}
          {!user && <Route path="/mentorship" element={<Navigate to="/auth" />} />}
          {!user && <Route path="/resume" element={<Navigate to="/auth" />} />}
          {!user && <Route path="/admin" element={<Navigate to="/auth" />} />}
        </Routes>
      </div>
    </UserContext.Provider>
  );
}

export default App;
