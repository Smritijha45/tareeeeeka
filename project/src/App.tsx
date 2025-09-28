import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import OfflineIndicator from './components/OfflineIndicator';
import SplashScreen from './pages/SplashScreen';
import Login from './pages/Login';
import Home from './pages/Home';
import SubmitComplaint from './pages/SubmitComplaint';
import TrackComplaints from './pages/TrackComplaints';
import Profile from './pages/Profile';
import AuthorityDashboard from './pages/AuthorityDashboard';
import ComplaintDetail from './pages/ComplaintDetail';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { OfflineProvider } from './contexts/OfflineContext';

const AppContent: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <OfflineIndicator />
      
      {user && <Header />}
      
      <main className="flex-1 pb-20 md:pb-0">
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/home" />} />
          <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
          <Route path="/submit" element={user ? <SubmitComplaint /> : <Navigate to="/login" />} />
          <Route path="/track" element={user ? <TrackComplaints /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/complaint/:id" element={user ? <ComplaintDetail /> : <Navigate to="/login" />} />
          <Route path="/authority" element={user?.role === 'authority' ? <AuthorityDashboard /> : <Navigate to="/home" />} />
          <Route path="/" element={<Navigate to={user ? "/home" : "/login"} />} />
        </Routes>
      </main>
      
      {user && <Navigation />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <LanguageProvider>
        <AuthProvider>
          <OfflineProvider>
            <AppContent />
          </OfflineProvider>
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}

export default App;