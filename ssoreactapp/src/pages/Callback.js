import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const MVC_CALLBACK = process.env.REACT_APP_MVC_CALLBACK || 'https://localhost:7294/Account/Callback';

/**
 * OAuth Callback Page
 * Receives authorization request from MVC app and redirects to login
 */
const Callback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Processing SSO request.. .');
   alert('hiii')
  useEffect(() => {
    handleCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCallback = () => {
    const clientId = searchParams.get('client_id');
    const state = searchParams.get('state');
    const responseType = searchParams.get('response_type');

    console.log('Callback received:', { clientId, state, responseType });

    if (!clientId || !state || responseType !== 'code') {
      setStatus('Invalid SSO request parameters');
      setTimeout(() => navigate('/'), 3000);
      return;
    }

    // Store state for CSRF validation
    sessionStorage.setItem('oauth_state', state);
    sessionStorage.setItem('oauth_client_id', clientId);
    sessionStorage.setItem('mvc_callback', MVC_CALLBACK);

    setStatus('Redirecting to login...');
    
    // Redirect to login page with return URL
    setTimeout(() => {
      navigate(`/login?returnUrl=${encodeURIComponent(MVC_CALLBACK)}`);
    }, 1000);
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '100px auto' }}>
        <div className="card text-center">
          <h2 style={{ marginBottom: '20px', color: '#2d3748' }}>
            SSO Authentication
          </h2>
          
          <div className="spinner"></div>
          
          <p style={{ marginTop: '20px', color: '#4a5568' }}>
            {status}
          </p>

          <div style={{ marginTop: '30px', padding: '20px', background: '#f7fafc', borderRadius: '5px', textAlign: 'left' }}>
            <h4 style={{ marginBottom: '15px', color: '#2d3748' }}>OAuth Flow: </h4>
            <ol style={{ paddingLeft: '20px', color: '#4a5568' }}>
              <li>Received authorization request from MVC app ✓</li>
              <li>Validating parameters... </li>
              <li>Redirecting to login page...</li>
              <li>After login, you'll be redirected back to MVC app</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Callback;