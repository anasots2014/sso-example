import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Step 1: Login and get authorization code
      const loginResponse = await authService.login(username, password);
      console.log('Login successful, authorization code received');

      // Step 2: Exchange code for access token
      const tokenResponse = await authService.getToken(loginResponse.code);
      console.log('Access token received');

      // Step 3: Get user information
      authService.storeAuth(tokenResponse. accessToken, null);
      const userInfo = await authService.getUserInfo();
      console.log('User info retrieved:', userInfo);

      // Step 4: Store everything
      authService.storeAuth(tokenResponse.accessToken, userInfo);

      // Step 5: Redirect to dashboard or MVC callback
      const urlParams = new URLSearchParams(window.location.search);
      const mvcCallback = urlParams.get('returnUrl');

      if (mvcCallback) {
        // Redirect back to MVC app
        window.location.href = `${mvcCallback}?token=${tokenResponse.accessToken}&username=${userInfo.username}&email=${userInfo.email}`;
      } else {
        // Stay in React app
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.error_description || err.error || 'Login failed.  Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '500px', margin: '50px auto' }}>
        <div className="card">
          <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#2d3748' }}>
            SSO Login
          </h2>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {loading && <div className="spinner"></div>}

          <div style={{ marginTop:  '30px', padding: '15px', background: '#f7fafc', borderRadius: '5px' }}>
            <p style={{ fontSize: '14px', color: '#718096', marginBottom: '10px' }}>
              <strong>Test Credentials:</strong>
            </p>
            <p style={{ fontSize:  '14px', color: '#4a5568', margin: '5px 0' }}>
              Username: <code>demo</code> / Password: <code>demo123</code>
            </p>
            <p style={{ fontSize: '14px', color: '#4a5568', margin: '5px 0' }}>
              Username: <code>john.doe</code> / Password: <code>password123</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;