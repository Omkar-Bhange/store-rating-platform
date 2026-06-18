import api from './api';

const authService = {


  async getAllUsers() {
  const response = await api.get("/users");
  return response.data;
},

async updateUser(id, payload) {
  const response = await api.put(
    `/users/${id}`,
    payload
  );

  return response.data;
},

async deleteUser(id) {
  const response = await api.delete(
    `/users/${id}`
  );

  return response.data;
},
  // Login
 // Login
login: async (email, password) => {
  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });

    const { token, user } = response.data.data;

    localStorage.setItem('accessToken', token);
    localStorage.setItem('user', JSON.stringify(user));

    return {
      success: true,
      data: {
        accessToken: token,
        user,
      },
    };
  } catch (error) {
    return {
      success: false,
      error:
        error.response?.data?.message ||
        error.message ||
        'Login failed',
    };
  }
},
  // User Registration
  signup: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.message ||
          'Signup failed',
      };
    }
  },

  // Admin Create User / Owner
  createUser: async (userData) => {
    try {
      const response = await api.post('/auth/create-user', userData);

      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error.response?.data?.message ||
          error.message ||
          'Failed to create user',
      };
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');

    delete api.defaults.headers.common.Authorization;

    window.location.href = '/login';
  },

  // Check Authentication
  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },

  // Current User
  getCurrentUser: () => {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  // Check Role
  hasRole: (roles) => {
    const user = authService.getCurrentUser();

    if (!user) return false;

    const allowedRoles = Array.isArray(roles)
      ? roles
      : [roles];

    return allowedRoles.includes(user.role);
  },

  // Get User Role
  getUserRole: () => {
    const user = authService.getCurrentUser();
    return user?.role || null;
  },
};

export default authService;