const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh-token`,
    FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
    VERIFY_EMAIL: `${API_BASE_URL}/auth/verify-email`,
    ME: `${API_BASE_URL}/auth/me`,
    CHANGE_PASSWORD: `${API_BASE_URL}/auth/change-password`,
  },

  USERS: {
    GET_ALL: `${API_BASE_URL}/users`,
    GET_BY_ID: (id) => `${API_BASE_URL}/users/${id}`,
    CREATE: `${API_BASE_URL}/users`,
    UPDATE: (id) => `${API_BASE_URL}/users/${id}`,
    DELETE: (id) => `${API_BASE_URL}/users/${id}`,
    PROFILE: `${API_BASE_URL}/users/profile`,
    UPDATE_PROFILE: `${API_BASE_URL}/users/profile`,
  },

  STORES: {
    GET_ALL: `${API_BASE_URL}/stores`,
    GET_BY_ID: (id) => `${API_BASE_URL}/stores/${id}`,
    CREATE: `${API_BASE_URL}/stores`,
    UPDATE: (id) => `${API_BASE_URL}/stores/${id}`,
    DELETE: (id) => `${API_BASE_URL}/stores/${id}`,

    SEARCH: `${API_BASE_URL}/stores/search`,
    FILTER: `${API_BASE_URL}/stores/filter`,
    PAGINATED: `${API_BASE_URL}/stores/paginated`,
  },

  RATINGS: {
    GET_ALL: `${API_BASE_URL}/ratings`,
    GET_BY_ID: (id) => `${API_BASE_URL}/ratings/${id}`,

    CREATE: `${API_BASE_URL}/ratings`,
    UPDATE: (id) => `${API_BASE_URL}/ratings/${id}`,
    DELETE: (id) => `${API_BASE_URL}/ratings/${id}`,

    MY_RATINGS: `${API_BASE_URL}/ratings/my-ratings`,
    STORE_RATINGS: (storeId) =>
      `${API_BASE_URL}/ratings/store/${storeId}`,

    USER_RATINGS: (userId) =>
      `${API_BASE_URL}/ratings/user/${userId}`,
  },

  ADMIN: {
    DASHBOARD: `${API_BASE_URL}/admin/dashboard`,

    USERS: `${API_BASE_URL}/admin/users`,
    STORES: `${API_BASE_URL}/admin/stores`,
    RATINGS: `${API_BASE_URL}/admin/ratings`,

    USER_STATS: `${API_BASE_URL}/admin/stats/users`,
    STORE_STATS: `${API_BASE_URL}/admin/stats/stores`,
    RATING_STATS: `${API_BASE_URL}/admin/stats/ratings`,
  },

  OWNER: {
    DASHBOARD: `${API_BASE_URL}/owner/dashboard`,
    MY_STORE: `${API_BASE_URL}/owner/store`,
    REVIEWS: `${API_BASE_URL}/owner/reviews`,
    ANALYTICS: `${API_BASE_URL}/owner/analytics`,
  },
};

export { API_BASE_URL };

export default API_ENDPOINTS;