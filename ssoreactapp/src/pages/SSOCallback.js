import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../services/authService';

/**
 * SSO Callback Page
 * Receives Bearer token from MVC app and verifies with Web API
 */
const SSOCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Verifying authentication...');
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
 
  useEffect(() => {
    handleSSOCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSSOCallback = async () => {
    try {
      // Step 1: Extract Bearer token from URL
      const token = searchParams.get('token');
      const clientId = searchParams.get('client_id');

      if (!token || !clientId) {
        setError('Invalid SSO request. Missing token or client ID.');
        setTimeout(() => navigate('/unauthorized'), 3000);
        return;
      }

      setStatus('Bearer token received from MVC application');
      setStep(2);

      console.log('Received Bearer token:', token.substring(0, 20) + '...');

      // Step 2: Verify token with Web API
      setStatus('Verifying token with Web API...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      const isValid = await authService.verifyToken(token);

      if (!isValid) {
        setError('Token verification failed. You are not authorized to access this application.');
        setTimeout(() => navigate('/unauthorized'), 3000);
        return;
      }

      setStep(3);
      setStatus('Token verified successfully! Fetching user information...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Step 3: Get user information
      authService.storeAuth(token, null);
      const userInfo = await authService.getUserInfo();
      console.log('User info retrieved:', userInfo);

      setStep(4);
      setStatus('User authorized! Redirecting to dashboard...');

      // Step 4: Store token and redirect to dashboard
      authService.storeAuth(token, userInfo);

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (err) {
      console.error('SSO Callback error:', err);
      setError(err.error_description || err.error || 'Authorization failed. Please contact administrator.');
      setTimeout(() => navigate('/unauthorized'), 3000);
    }
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '700px', margin: '80px auto' }}>
        <div className="card text-center">
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            padding: '30px', 
            borderRadius: '10px 10px 0 0',
            color: 'white' 
          }}>
            <h2 style={{ margin: 0 }}>
              <i className="bi bi-shield-check" style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}></i>
              SSO Authentication
            </h2>
          </div>

          <div style={{ padding: '30px' }}>
            {error ? (
              <div className="alert alert-error">
                <strong>Authorization Failed</strong>
                <p style={{ marginTop: '10px' }}>{error}</p>
              </div>
            ) : (
              <>
                <div className="spinner"></div>
                
                <p style={{ marginTop: '20px', color: '#2d3748', fontSize: '18px', fontWeight: '600' }}>
                  {status}
                </p>
              </>
            )}

            <div style={{ 
              marginTop: '30px', 
              padding: '25px', 
              background: '#f7fafc', 
              borderRadius: '10px', 
              textAlign: 'left' 
            }}>
              <h4 style={{ marginBottom: '20px', color: '#2d3748' }}>
                <i className="bi bi-list-check"></i> Verification Process:
              </h4>
              <div style={{ paddingLeft: '10px' }}>
                <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    width: '30px', 
                    height: '30px', 
                    borderRadius: '50%', 
                    background: step >= 1 ? '#48bb78' : '#e2e8f0',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '15px',
                    fontWeight: 'bold'
                  }}>
                    {step > 1 ? '✓' : '1'}
                  </div>
                  <span style={{ color: step >= 1 ? '#2d3748' : '#a0aec0' }}>
                    Received Bearer token from MVC application
                  </span>
                </div>

                <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    width: '30px', 
                    height: '30px', 
                    borderRadius: '50%', 
                    background: step >= 2 ? '#48bb78' : '#e2e8f0',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '15px',
                    fontWeight: 'bold'
                  }}>
                    {step > 2 ? '✓' : '2'}
                  </div>
                  <span style={{ color: step >= 2 ? '#2d3748' : '#a0aec0' }}>
                    Verifying token with Web API
                  </span>
                </div>

                <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    width: '30px', 
                    height: '30px', 
                    borderRadius: '50%', 
                    background: step >= 3 ? '#48bb78' : '#e2e8f0',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '15px',
                    fontWeight: 'bold'
                  }}>
                    {step > 3 ? '✓' : '3'}
                  </div>
                  <span style={{ color: step >= 3 ? '#2d3748' : '#a0aec0' }}>
                    Checking user authorization
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    width: '30px', 
                    height: '30px', 
                    borderRadius: '50%', 
                    background: step >= 4 ? '#48bb78' : '#e2e8f0',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '15px',
                    fontWeight: 'bold'
                  }}>
                    {step >= 4 ? '✓' : '4'}
                  </div>
                  <span style={{ color: step >= 4 ? '#2d3748' : '#a0aec0' }}>
                    Redirecting to dashboard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SSOCallback;