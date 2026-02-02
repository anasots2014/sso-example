import api from '../config/api';

const CLIENT_ID = process.env.REACT_APP_CLIENT_ID || 'sso-mvc-client';
const CLIENT_SECRET = process.env.REACT_APP_CLIENT_SECRET || 'super-secret-key-12345';

/**
 * Authentication Service
 * Handles all authentication-related API calls
 */
const authService = {
  /**
   * Login with username and password
   * Returns authorization code
   */
  async login(username, password) {
    try {
      const response = await api.post(`/auth/login?clientId=${CLIENT_ID}`, {
        username,
        password,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Login failed' };
    }
  },
  
  async verifyToken(token) {
    try {
      const response = await api.post('/auth/verify-token', {
        token: token,
      });
      return response.data.valid === true;
    } catch (error) {
      console.error('Token verification failed:', error);
      return false;
    }
  },
  /**
   * Exchange authorization code for access token
   */
  async getToken(authorizationCode) {
    try {
      const response = await api.post('/auth/token', {
        code: authorizationCode,
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Token exchange failed' };
    }
  },

  /**
   * Get current user information
   */
  async getUserInfo() {
    try {
      const response = await api.get('/user/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to get user info' };
    }
  },

  /**
   * Get test users (for demo)
   */
  async getTestUsers() {
    try {
      const response = await api.get('/user/test-users');
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to get test users' };
    }
  },

  /**
   * Store authentication data
   */
  storeAuth(token, userInfo) {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_info', JSON.stringify(userInfo));
  },

  /**
   * Clear authentication data
   */
  clearAuth() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_info');
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  },

  /**
   * Get stored user info
   */
  getStoredUserInfo() {
    const userInfo = localStorage.getItem('user_info');
    return userInfo ? JSON.parse(userInfo) : null;
  },
};

export default authService;