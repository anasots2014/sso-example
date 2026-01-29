import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../services/authService';

/**
 * SSO Login Page
 * Receives credentials from MVC app and authenticates with Web API
 */
const SSOLogin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Authenticating...');
  const [error, setError] = useState('');

  useEffect(() => {
    handleSSOLogin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSSOLogin = async () => {
    try {
      // Extract parameters from URL
      const clientId = searchParams.get('client_id');
      const state = searchParams.get('state');
      const username = searchParams.get('username');
      const password = searchParams.get('password');

      // Validate parameters
      if (!clientId || !state || !username || !password) {
        setError('Invalid SSO request. Missing required parameters.');
        setTimeout(() => navigate('/login'), 3000);
        return;
      }

      setStatus('Validating credentials with Web API...');

      // Step 1: Login and get authorization code
      const loginResponse = await authService.login(username, password);
      console.log('Login successful, authorization code received');

      setStatus('Exchanging authorization code for access token...');

      // Step 2: Exchange code for access token
      const tokenResponse = await authService.getToken(loginResponse.code);
      console.log('Access token received');

      setStatus('Fetching user information...');

      // Step 3: Get user information
      authService.storeAuth(tokenResponse.accessToken, null);
      const userInfo = await authService.getUserInfo(); 
      console.log('User info retrieved:', userInfo);

      // Step 4: Store everything
      authService.storeAuth(tokenResponse.accessToken, userInfo);

      setStatus('Login successful! Redirecting to dashboard...');

      // Step 5: Redirect to React dashboard (NO redirect back to MVC)
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (err) {
      console.error('SSO Login error:', err);
      setError(err.error_description || err.error || 'SSO authentication failed. Please try again.');
      setTimeout(() => navigate('/login'), 3000);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '100px auto' }}>
        <div className="card text-center">
          <h2 style={{ marginBottom: '20px', color: '#2d3748' }}>
            SSO Authentication
          </h2>
          
          {error ? (
            <div className="alert alert-error">
              <strong>Error:</strong> {error}
            </div>
          ) : (
            <>
              <div className="spinner"></div>
              
              <p style={{ marginTop: '20px', color: '#4a5568', fontSize: '18px' }}>
                {status}
              </p>
            </>
          )}

          <div style={{ marginTop: '30px', padding: '20px', background: '#f7fafc', borderRadius: '5px', textAlign: 'left' }}>
            <h4 style={{ marginBottom: '15px', color: '#2d3748' }}>SSO Process:</h4>
            <ol style={{ paddingLeft: '20px', color: '#4a5568' }}>
              <li>Received credentials from MVC application ✓</li>
              <li>Validating with Web API...</li>
              <li>Exchanging for access token...</li>
              <li>Fetching user information...</li>
              <li>Redirecting to dashboard...</li>
            </ol>
            <div className="alert alert-info" style={{ marginTop: '15px' }}>
              <small><strong>Note:</strong> You will remain in the React application. No redirect back to MVC.</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SSOLogin;