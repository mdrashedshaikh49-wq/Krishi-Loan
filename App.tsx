
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import KYC from './pages/KYC';
import Apply from './pages/Apply';
import Repay from './pages/Repay';
import Support from './pages/Support';
import News from './pages/News';
import Admin from './pages/Admin';
import Layout from './components/Layout';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuth, setIsAuth] = useState<boolean>(false);

  // Persistence simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('krishi_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuth(true);
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsAuth(true);
    localStorage.setItem('krishi_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuth(false);
    localStorage.removeItem('krishi_user');
  };

  const updateUser = (updated: Partial<User>) => {
    if (user) {
      const newUser = { ...user, ...updated };
      setUser(newUser);
      localStorage.setItem('krishi_user', JSON.stringify(newUser));
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-green-50 max-w-md mx-auto relative shadow-2xl overflow-hidden flex flex-col">
        <Routes>
          {!isAuth ? (
            <>
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/signup" element={<Signup onSignup={handleLogin} />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          ) : (
            <Route element={<Layout user={user!} onLogout={handleLogout} />}>
              <Route path="/" element={<Dashboard user={user!} />} />
              <Route path="/kyc" element={<KYC user={user!} onUpdate={updateUser} />} />
              <Route path="/apply" element={<Apply user={user!} onUpdate={updateUser} />} />
              <Route path="/repay" element={<Repay user={user!} onUpdate={updateUser} />} />
              <Route path="/news" element={<News />} />
              <Route path="/support" element={<Support />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          )}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
