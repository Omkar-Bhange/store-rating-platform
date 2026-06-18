import api from "./api";

const userService = {
  // ==========================
  // Profile
  // ==========================

  async getProfile() {
    const response = await api.get("/users/profile");
    return response.data;
  },

  async getUserById(id) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  // ==========================
  // Users (Admin)
  // ==========================

  async getUsers(params = {}) {
    const response = await api.get("/users", {
      params,
    });

    return response.data;
  },

  async filterUsers(filters = {}) {
    const response = await api.get("/users", {
      params: filters,
    });

    return response.data;
  },

  async searchUsers(searchTerm) {
    const response = await api.get("/users", {
      params: {
        name: searchTerm,
      },
    });

    return response.data;
  },

  async getPaginatedUsers({
    name = "",
    email = "",
    role = "",
    sortBy = "",
    order = "ASC",
  } = {}) {
    const response = await api.get("/users", {
      params: {
        name,
        email,
        role,
        sortBy,
        order,
      },
    });

    return response.data;
  },

  // ==========================
  // Change Password
  // ==========================

  async changePassword(oldPassword, newPassword) {
    const response = await api.put(
      "/users/change-password",
      {
        oldPassword,
        newPassword,
      }
    );

    return response.data;
  },
};

export default userService;