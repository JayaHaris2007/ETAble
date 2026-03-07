import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DinerRegister from './pages/DinerRegister';
import RestaurantRegister from './pages/RestaurantRegister';
import DinerLogin from './pages/DinerLogin';
import RestaurantLogin from './pages/RestaurantLogin';
import DinerDashboard from './pages/DinerDashboard';
import EmailVerification from './pages/EmailVerification';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register-diner" element={<DinerRegister />} />
        <Route path="/register-partner" element={<RestaurantRegister />} />
        <Route path="/login" element={<DinerLogin />} />
        <Route path="/partner-login" element={<RestaurantLogin />} />
        <Route path="/dashboard" element={<DinerDashboard />} />
        <Route path="/verify-email" element={<EmailVerification />} />
      </Routes>
    </Router>
  );
}

export default App;
