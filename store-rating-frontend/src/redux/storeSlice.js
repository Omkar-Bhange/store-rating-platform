import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  selectedUser: null,

  searchTerm: "",

  filters: {
    role: "ALL",
    status: "ALL",
  },

  pagination: {
    currentPage: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 0,
  },

  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",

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

    setUsers: (state, action) => {
      state.users = action.payload || [];
      state.loading = false;
      state.error = null;
    },

    addUser: (state, action) => {
      state.users.unshift(action.payload);

      state.pagination.totalItems += 1;
    },

    updateUser: (state, action) => {
      const updatedUser = action.payload;

      state.users = state.users.map((user) =>
        user.id === updatedUser.id
          ? {
              ...user,
              ...updatedUser,
            }
          : user
      );

      if (
        state.selectedUser?.id === updatedUser.id
      ) {
        state.selectedUser = {
          ...state.selectedUser,
          ...updatedUser,
        };
      }
    },

    deleteUser: (state, action) => {
      const userId = action.payload;

      state.users = state.users.filter(
        (user) => user.id !== userId
      );

      if (
        state.selectedUser?.id === userId
      ) {
        state.selectedUser = null;
      }

      state.pagination.totalItems = Math.max(
        0,
        state.pagination.totalItems - 1
      );
    },

    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },

    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.pagination.currentPage = 1;
    },

    clearSearchTerm: (state) => {
      state.searchTerm = "";
    },

    setFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };

      state.pagination.currentPage = 1;
    },

    clearFilters: (state) => {
      state.filters = {
        role: "ALL",
        status: "ALL",
      };
    },

    setPagination: (state, action) => {
      state.pagination = {
        ...state.pagination,
        ...action.payload,
      };
    },

    setCurrentPage: (state, action) => {
      state.pagination.currentPage =
        action.payload;
    },

    setPageSize: (state, action) => {
      state.pagination.pageSize =
        action.payload;

      state.pagination.currentPage = 1;
    },

    resetUserState: () => initialState,
  },
});

export const {
  setLoading,
  setError,
  clearError,

  setUsers,
  addUser,
  updateUser,
  deleteUser,

  setSelectedUser,
  clearSelectedUser,

  setSearchTerm,
  clearSearchTerm,

  setFilters,
  clearFilters,

  setPagination,
  setCurrentPage,
  setPageSize,

  resetUserState,
} = userSlice.actions;

export default userSlice.reducer;