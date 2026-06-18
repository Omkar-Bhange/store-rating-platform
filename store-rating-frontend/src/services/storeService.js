import api from "./api";

const storeService = {
  // ==========================
  // Stores
  // ==========================

  async getStores(params = {}) {
    const response = await api.get("/stores", {
      params,
    });

    return response.data;
  },

  async createStore(payload) {
    const response = await api.post(
      "/stores",
      payload
    );

    return response.data;
  },

  // ==========================
  // Search & Filters
  // ==========================

  async searchStores(name) {
    const response = await api.get("/stores", {
      params: {
        name,
      },
    });

    return response.data;
  },

  async searchByAddress(address) {
    const response = await api.get("/stores", {
      params: {
        address,
      },
    });

    return response.data;
  },

  async filterStores(filters = {}) {
    const response = await api.get("/stores", {
      params: filters,
    });

    return response.data;
  },

  async getPaginatedStores({
    name = "",
    email = "",
    address = "",
    sortBy = "",
    order = "ASC",
  } = {}) {
    const response = await api.get("/stores", {
      params: {
        name,
        email,
        address,
        sortBy,
        order,
      },
    });

    return response.data;
  },

  // ==========================
  // Owner Dashboard
  // ==========================

  async getOwnerDashboard() {
    const response = await api.get(
      "/owner/dashboard"
    );

    return response.data;
  },
};

export default storeService;