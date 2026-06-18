import api from "./api";

const ratingService = {
  // ==========================
  // Create Rating
  // ==========================

  async createRating(payload) {
    const response = await api.post(
      "/ratings",
      payload
    );

    return response.data;
  },

  // ==========================
  // Update Rating
  // ==========================

  async updateRating(ratingId, payload) {
    const response = await api.put(
      `/ratings/${ratingId}`,
      payload
    );

    return response.data;
  },

  // ==========================
  // Store Rating Helpers
  // ==========================

  async submitStoreRating(
    storeId,
    rating,
    review = ""
  ) {
    const response = await api.post(
      "/ratings",
      {
        storeId,
        rating,
        review,
      }
    );

    return response.data;
  },

  async updateStoreRating(
    ratingId,
    rating,
    review = ""
  ) {
    const response = await api.put(
      `/ratings/${ratingId}`,
      {
        rating,
        review,
      }
    );

    return response.data;
  },
};

export default ratingService;