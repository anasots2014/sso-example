import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      // Try to get from localStorage first
      let user = authService.getStoredUserInfo();
      
      // If not in localStorage, fetch from API
      if (!user) {
        user = await authService.getUserInfo();
        authService.storeAuth(localStorage.getItem('access_token'), user);
      }
      
      setUserInfo(user);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load user info:', error);
      authService.clearAuth();
      navigate('/login');
    }
  };

  const handleLogout = () => {
    authService.clearAuth();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="text-center" style={{ paddingTop: '100px' }}>
          <div className="spinner"></div>
          <p style={{ color: 'white', marginTop: '20px' }}>Loading user information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '50px auto' }}>
        <div className="card">
          <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '30px', borderRadius: '10px 10px 0 0', color: 'white' }}>
            <h1 style={{ marginBottom: '10px' }}>
              Welcome, {userInfo?.firstName} {userInfo?.lastName}!
            </h1>
            <p style={{ margin: 0, opacity: 0.9 }}>
              You have successfully logged in via SSO from MVC Application
            </p>
          </div>

          <div style={{ padding: '30px' }}>
            <div className="alert alert-success">
              <strong>✓ SSO Login Successful</strong> - You were authenticated via the MVC application and are now logged into the React application.
            </div>

            <h3 style={{ marginBottom: '20px', color: '#2d3748' }}>User Information</h3>
            <table>
              <tbody>
                <tr>
                  <th style={{ width: '200px' }}>User ID:</th>
                  <td>{userInfo?.id}</td>
                </tr>
                <tr>
                  <th>Username:</th>
                  <td><code>{userInfo?.username}</code></td>
                </tr>
                <tr>
                  <th>Email:</th>
                  <td>{userInfo?.email}</td>
                </tr>
                <tr>
                  <th>First Name:</th>
                  <td>{userInfo?.firstName}</td>
                </tr>
                <tr>
                  <th>Last Name:</th>
                  <td>{userInfo?.lastName}</td>
                </tr>
                <tr>
                  <th>Role:</th>
                  <td><span className="badge badge-primary">{userInfo?.role}</span></td>
                </tr>
                <tr>
                  <th>Authentication Method:</th>
                  <td><span className="badge badge-success">SSO via MVC App</span></td>
                </tr>
              </tbody>
            </table>

            <div style={{ marginTop: '30px', padding: '20px', background: '#f7fafc', borderRadius: '5px' }}>
              <h4 style={{ marginBottom: '15px', color: '#2d3748' }}>Session Information</h4>
              <p style={{ color: '#4a5568', marginBottom: '10px' }}>
                <strong>Token Status:</strong> <span className="badge badge-success">Active</span>
              </p>
              <p style={{ color: '#4a5568', margin: 0 }}>
                <strong>Login Source:</strong> ASP.NET MVC Application
              </p>
            </div>

            <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
              <button onClick={handleLogout} className="btn btn-danger">
                Logout
              </button>
              <button onClick={() => window.location.href = 'https://localhost:5002'} className="btn btn-secondary">
                Return to MVC App
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;