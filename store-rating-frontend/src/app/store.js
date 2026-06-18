import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../redux/authSlice";
import userReducer from "../redux/userSlice";
import storeReducer from "../redux/storeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    stores: storeReducer,
  },

  devTools: import.meta.env.MODE !== "production",
});

export default store;