import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://localhost:5001/api';

/**
 * Token Request Page
 * Receives clientId and MVC URL from MVC app
 * Validates them with Web API
 * Generates token and returns to MVC app
 */
const TokenRequest = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Processing token request...');
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  useEffect(() => {
    handleTokenRequest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTokenRequest = async () => {
    try {
      // Step 1: Extract parameters from MVC app
      const clientId = searchParams.get('clientId');
      const mvcUrl = searchParams.get('mvcUrl');
      const username = searchParams.get('username');
      const returnUrl = searchParams.get('returnUrl');

      console.log('Token request received:', { clientId, mvcUrl, username, returnUrl });

      if (!clientId || !mvcUrl || !username || !returnUrl) {
        setError('Invalid request. Missing required parameters.');
        redirectToMvc(returnUrl, null, 'Missing required parameters');
        return;
      }

      setStatus('Validating client ID and MVC URL...');
      setStep(2);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Step 2: Validate clientId and URL with Web API
      const validateResponse = await axios.post(`${API_BASE_URL}/auth/validate-client`, {
        clientId: clientId,
        requestedUrl: mvcUrl,
        username: username
      });

      if (!validateResponse.data.valid) {
        setError('Client validation failed. Unauthorized client or URL.');
        redirectToMvc(returnUrl, null, 'Client validation failed');
        return;
      }

      console.log('Client validated successfully');
      setStatus('Client validated! Generating token...');
      setStep(3);
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Step 3: Generate token from Web API
      const tokenResponse = await axios.post(`${API_BASE_URL}/auth/generate-token`, {
        clientId: clientId,
        username: username,
        mvcUrl: mvcUrl
      });

      const token = tokenResponse.data.token;

      if (!token) {
        setError('Failed to generate token');
        redirectToMvc(returnUrl, null, 'Token generation failed');
        return;
      }

      console.log('Token generated successfully');
      setStatus('Token generated! Returning to MVC application...');
      setStep(4);

      // Step 4: Return token to MVC app
      await new Promise(resolve => setTimeout(resolve, 1500));
      redirectToMvc(returnUrl, token, null);

    } catch (err) {
      console.error('Token request error:', err);
      const errorMessage = err.response?.data?.error_description || err.response?.data?.error || 'Token request failed';
      setError(errorMessage);
      
      const returnUrl = searchParams.get('returnUrl');
      if (returnUrl) {
        setTimeout(() => redirectToMvc(returnUrl, null, errorMessage), 2000);
      }
    }
  };

  const redirectToMvc = (returnUrl, token, error) => {
    if (!returnUrl) {
      console.error('No return URL provided');
      return;
    }

    const separator = returnUrl.includes('?') ? '&' : '?';
    let redirectUrl = returnUrl;

    if (token) {
      redirectUrl += `${separator}token=${encodeURIComponent(token)}`;
    }

    if (error) {
      redirectUrl += `${separator}error=${encodeURIComponent(error)}`;
    }

    console.log('Redirecting to:', redirectUrl);
    window.location.href = redirectUrl;
  };

  return (
    <div className="container">
      <div style={{ maxWidth: '700px', margin: '80px auto' }}>
        <div className="card text-center">
          <div style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '30px',
            borderRadius: '10px 10px 0 0',
            color: 'white'
          }}>
            <h2 style={{ margin: 0 }}>
              <i className="bi bi-key-fill" style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}></i>
              Token Generation
            </h2>
          </div>

          <div style={{ padding: '30px' }}>
            {error ? (
              <div className="alert alert-error">
                <strong>Token Request Failed</strong>
                <p style={{ marginTop: '10px' }}>{error}</p>
                <p style={{ marginTop: '10px', fontSize: '14px' }}>Redirecting back to MVC application...</p>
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
                <i className="bi bi-list-check"></i> Token Generation Process:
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
                    Received request from MVC application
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
                    Validating clientId and MVC URL with Web API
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
                    Generating token from Web API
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
                    Returning token to MVC application
                  </span>
                </div>
              </div>

              <div className="alert alert-info" style={{ marginTop: '20px', marginBottom: 0 }}>
                <small>
                  <strong><i className="bi bi-info-circle"></i> Note:</strong> The React application validates and generates the token. MVC application does not generate tokens.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenRequest;