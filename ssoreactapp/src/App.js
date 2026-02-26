import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SSOLogin from './pages/SSOLogin';
import SSOCallback from './pages/SSOCallback'; 
import Unauthorized from './pages/Unauthorized';
import Dashboard from './pages/Dashboard';
import TokenRequest from './pages/TokenRequest';
import Login from './pages/Login';
import Callback from './pages/Callback';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/token-request" element={<TokenRequest />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sso-login" element={<SSOLogin />} />
          <Route path="/callback" element={<Callback />} />
           <Route path="/sso-callback" element={<SSOCallback />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;