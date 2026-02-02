import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div style={{ maxWidth: '600px', margin: '100px auto' }}>
        <div className="card text-center">
          <div style={{ padding: '40px' }}>
            <div style={{ fontSize: '72px', color: '#f56565', marginBottom: '20px' }}>
              <i className="bi bi-shield-x"></i>
            </div>
            
            <h2 style={{ color: '#2d3748', marginBottom: '15px' }}>
              Access Denied
            </h2>
            
            <p style={{ color: '#718096', fontSize: '18px', marginBottom: '30px' }}>
              You are not authorized to access this application.
            </p>

            <div className="alert alert-error">
              <strong>Authorization Failed</strong>
              <p style={{ marginTop: '10px', marginBottom: 0 }}>
                Your token could not be verified or has expired. Please contact your administrator if you believe this is an error.
              </p>
            </div>

            <div style={{ marginTop: '30px' }}>
              <button 
                onClick={() => window.location.href = 'https://localhost:5002/Account/Login'} 
                className="btn btn-primary"
                style={{ marginRight: '10px' }}
              >
                Return to MVC App
              </button>
              <button 
                onClick={() => navigate('/')} 
                className="btn btn-secondary"
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;