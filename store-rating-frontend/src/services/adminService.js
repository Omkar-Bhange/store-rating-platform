import api from "./api";

const adminService = {
  // ==========================
  // Dashboard
  // ==========================

  async getDashboardStats() {
    const response = await api.get("/dashboard");
    return response.data;
  },

  async refreshDashboard() {
    const [dashboard, users, stores] = await Promise.all([
      this.getDashboardStats(),
      this.getAllUsers(),
      this.getStores(),
    ]);

    return {
      dashboard,
      users,
      stores,
    };
  },

  // ==========================
  // Users
  // ==========================

  async getAllUsers() {
    const response = await api.get("/users");
    return response.data;
  },

  async getUsers(params = {}) {
    const response = await api.get("/users", {
      params,
    });

    return response.data;
  },

  async getUserById(userId) {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  },

 async createUser(payload) {
  const response = await api.post(
    "/auth/register",
    payload
  );

  return response.data;
},

  async updateUser(userId, payload) {
    const response = await api.put(
      `/users/${userId}`,
      payload
    );

    return response.data;
  },

  async deleteUser(userId) {
    const response = await api.delete(
      `/users/${userId}`
    );

    return response.data;
  },

  async searchUsers(name) {
    const response = await api.get("/users", {
      params: { name },
    });

    return response.data;
  },

  // ==========================
  // Stores
  // ==========================

  async getStores(params = {}) {
    const response = await api.get("/stores", {
      params,
    });

    return response.data.data;
  },

  async getStoreById(storeId) {
    const response = await api.get(
      `/stores/${storeId}`
    );

    return response.data;
  },

  async createStore(payload) {
    const response = await api.post(
      "/stores",
      payload
    );

    return response.data;
  },

  async updateStore(storeId, payload) {
    const response = await api.put(
      `/stores/${storeId}`,
      payload
    );

    return response.data;
  },

  async deleteStore(storeId) {
    const response = await api.delete(
      `/stores/${storeId}`
    );

    return response.data;
  },

  async searchStores(name) {
    const response = await api.get("/stores", {
      params: { name },
    });

    return response.data;
  },

  // ==========================
  // Ratings
  // ==========================

  async getRatings(params = {}) {
    const response = await api.get("/ratings", {
      params,
    });

    return response.data;
  },

  async getRatingById(ratingId) {
    const response = await api.get(
      `/ratings/${ratingId}`
    );

    return response.data;
  },

  async deleteRating(ratingId) {
    const response = await api.delete(
      `/ratings/${ratingId}`
    );

    return response.data;
  },
};

export default adminService;