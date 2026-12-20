const API_BASE = (window.APP_CONFIG && window.APP_CONFIG.API_BASE_URL)
  ? window.APP_CONFIG.API_BASE_URL
  : 'http://localhost:5000/api';

const API = {
  async request(endpoint, method = 'GET', body = null, auth = false) {
    if (API_BASE.includes('YOUR-RENDER-BACKEND')) {
      return {
        success: false,
        message: 'Backend API URL is not configured. Update PRODUCTION_API_URL in frontend/js/config.js.'
      };
    }

    const headers = { 'Content-Type': 'application/json' };
    if (auth) {
      const token = localStorage.getItem('token');
      if (token) headers['Authorization'] = `Bearer ${token}`;
    }
    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, options);
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        return {
          success: false,
          message: `Server returned an unexpected response (${res.status}). If deployed on Render free tier, please wait a moment and try again.`
        };
      }
      const data = await res.json();
      return data;
    } catch (err) {
      return { success: false, message: 'Network error. Please check if the server is running and CORS is configured.' };
    }
  },

  // Auth
  register(name, email, password) {
    return this.request('/auth/register', 'POST', { name, email, password });
  },
  login(email, password) {
    return this.request('/auth/login', 'POST', { email, password });
  },
  getProfile() {
    return this.request('/auth/profile', 'GET', null, true);
  },

  // Projects
  getProjects() {
    return this.request('/projects', 'GET', null, true);
  },
  getProject(id) {
    return this.request(`/projects/${id}`, 'GET', null, true);
  },
  createProject(data) {
    return this.request('/projects', 'POST', data, true);
  },
  updateProject(id, data) {
    return this.request(`/projects/${id}`, 'PUT', data, true);
  },
  deleteProject(id) {
    return this.request(`/projects/${id}`, 'DELETE', null, true);
  },
  toggleFavorite(id) {
    return this.request(`/projects/${id}/favorite`, 'PUT', null, true);
  }
};
