import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Home = () => {
  const navigate = useNavigate();
  const [testUsers, setTestUsers] = useState([]);

  useEffect(() => {
    // Check if already authenticated
    if (authService. isAuthenticated()) {
      navigate('/dashboard');
    }

    // Fetch test users
    loadTestUsers();
  }, [navigate]);

  const loadTestUsers = async () => {
    try {
      const data = await authService.getTestUsers();
      setTestUsers(data. users || []);
    } catch (error) {
      console.error('Failed to load test users:', error);
    }
  };

  return (
    <div className="container">
      <div style={{ textAlign: 'center', color: 'white', paddingTop: '50px' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
          SSO React Application
        </h1>
        <p style={{ fontSize: '20px', marginBottom: '40px' }}>
          Welcome to the Single Sign-On receiving application
        </p>

        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '20px', color: '#2d3748' }}>
            Getting Started
          </h2>
          <p style={{ marginBottom:  '30px', color: '#4a5568' }}>
            This application receives SSO requests from the ASP.NET MVC initiator app
            and communicates with the Web API for authentication. 
          </p>

          <button
            className="btn btn-primary"
            style={{ width: '100%', marginBottom:  '15px' }}
            onClick={() => navigate('/login')}
          >
            Go to Login Page
          </button>

          <div style={{ marginTop: '30px', padding: '20px', background: '#f7fafc', borderRadius: '5px' }}>
            <h3 style={{ marginBottom: '15px', color: '#2d3748' }}>Available Test Users</h3>
            {testUsers.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Password</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {testUsers.map((user, index) => (
                    <tr key={index}>
                      <td><code>{user.username}</code></td>
                      <td><code>{user.password}</code></td>
                      <td><span className="badge badge-primary">{user.role}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{ color: '#718096' }}>Loading test users...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;