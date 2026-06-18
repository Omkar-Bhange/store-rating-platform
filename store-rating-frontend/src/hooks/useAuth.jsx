import { useState, useEffect, useCallback, useContext, createContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import authService from '../services/authService';
import api from '../services/api';

// Create Auth Context
const AuthContext = createContext(null);

// Auth Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Load user from localStorage on mount
  useEffect(() => {
    const token =
      localStorage.getItem("accessToken");

    const userData =
      localStorage.getItem("user");

    if (token && userData) {
      const parsedUser =
        JSON.parse(userData);

      setUser(parsedUser);
      setIsAuthenticated(true);

      api.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;
    }

    setIsLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    setIsLoading(true);

    try {
      const response = await authService.login(
        email,
        password
      );

      if (!response.success) {
        throw new Error(
          response.error || "Login failed"
        );
      }

      const { accessToken, user } = response.data;

      localStorage.setItem(
        "accessToken",
        accessToken
      );

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      setUser(user);
      setIsAuthenticated(true);

      api.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${accessToken}`;

      toast.success("Login Successful");

      // Redirect by role
     const role = user.role?.toLowerCase();

if (role === "admin") {
  navigate("/admin/dashboard");
} else if (role === "owner") {
  navigate("/owner/dashboard");
} else {
  navigate("/user/dashboard");
}

      return {
        success: true,
        user,
      };
    } catch (error) {
      const message =
        error.message || "Login failed";

      toast.error(message);

      return {
        success: false,
        error: message,
      };
    } finally {
      setIsLoading(false);
    }
  };
  // Signup function
  const signup = useCallback(async (userData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.signup(userData);

      if (response.success) {
        toast.success('Account created successfully! Please login.');
        navigate('/login');
        return { success: true };
      } else {
        throw new Error(response.message || 'Signup failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Signup failed. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  // Logout function
  const handleLogout = useCallback(() => {
    localStorage.removeItem(
      "accessToken"
    );

    localStorage.removeItem("user");

    delete api.defaults.headers.common[
      "Authorization"
    ];

   setUser(null);
setIsAuthenticated(false);

navigate("/login", {
  replace: true,
});

toast.success("Logged out");
  }, [navigate]);

  // Update user profile
  const updateUser = useCallback(async (userData) => {
    try {
      const response = await authService.updateProfile(userData);

      if (response.success) {
        const updatedUser = response.data;
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        toast.success('Profile updated successfully');
        return { success: true, data: updatedUser };
      } else {
        throw new Error(response.message || 'Update failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Update failed. Please try again.';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, []);

  // Change password
  const changePassword = useCallback(async (currentPassword, newPassword) => {
    try {
      const response = await authService.changePassword(currentPassword, newPassword);

      if (response.success) {
        toast.success('Password changed successfully');
        return { success: true };
      } else {
        throw new Error(response.message || 'Password change failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Password change failed. Please try again.';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, []);

  // Reset password (request)
  const requestPasswordReset = useCallback(async (email) => {
    try {
      const response = await authService.requestPasswordReset(email);

      if (response.success) {
        toast.success('Password reset email sent');
        return { success: true };
      } else {
        throw new Error(response.message || 'Request failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Request failed. Please try again.';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, []);

  // Reset password (confirm)
  const confirmPasswordReset = useCallback(async (token, newPassword) => {
    try {
      const response = await authService.confirmPasswordReset(token, newPassword);

      if (response.success) {
        toast.success('Password reset successfully');
        navigate('/login');
        return { success: true };
      } else {
        throw new Error(response.message || 'Reset failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Reset failed. Please try again.';
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, [navigate]);

  // Check if user has specific role
  const hasRole = useCallback((roles) => {
    if (!user) return false;
    const userRoles = Array.isArray(roles) ? roles : [roles];
    return userRoles.includes(user.role);
  }, [user]);

  // Check if user has permission
  const hasPermission = useCallback((permission) => {
    if (!user) return false;
    const permissions = user.permissions || [];
    return permissions.includes(permission);
  }, [user]);

  // Refresh token
  const refreshToken = useCallback(async () => {
    try {
      const response = await authService.refreshToken();
      if (response.success) {
        const { accessToken } = response.data;
        localStorage.setItem('accessToken', accessToken);
        api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      await handleLogout();
      return false;
    }
  }, [handleLogout]);

  // Context value
  const value = {
  user,
  setUser,
  isLoading,
  isAuthenticated,
  error,

  login,
  signup,
  logout: handleLogout,

  hasRole,
  hasPermission,

  updateUser,
  changePassword,

  isAdmin:
    user?.role === "ADMIN",

  isOwner:
    user?.role === "OWNER",

  isUser:
    user?.role === "USER",
};



  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default useAuth;