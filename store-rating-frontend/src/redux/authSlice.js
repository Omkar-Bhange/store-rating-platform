import { createSlice } from "@reduxjs/toolkit";

const storedUser = localStorage.getItem("user");
const storedToken = localStorage.getItem("accessToken");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,

  accessToken: storedToken || null,

  isAuthenticated: !!storedToken,

  role: storedUser
    ? JSON.parse(storedUser)?.role
    : null,

  loading: false,

  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    clearError: (state) => {
      state.error = null;
    },

    loginSuccess: (state, action) => {
      const { user, token } = action.payload;

      state.user = user;
      state.role = user?.role || null;

      state.accessToken = token;

      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "accessToken",
        token
      );
    },

    updateUser: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(state.user)
      );
    },

    logout: (state) => {
      state.user = null;
      state.role = null;

      state.accessToken = null;

      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;

      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
    },

    restoreSession: (state) => {
      const user = localStorage.getItem("user");

      const token =
        localStorage.getItem("accessToken");

      if (user && token) {
        state.user = JSON.parse(user);

        state.role =
          JSON.parse(user)?.role || null;

        state.accessToken = token;

        state.isAuthenticated = true;
      }
    },
  },
});

export const {
  setLoading,
  setError,
  clearError,
  loginSuccess,
  updateUser,
  logout,
  restoreSession,
} = authSlice.actions;

export default authSlice.reducer;