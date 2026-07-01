import { createSlice } from "@reduxjs/toolkit";

const loadUser = () => {
  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
};

const loadToken = () => {
  return localStorage.getItem("token");
};

const initialState = {
  user: loadUser(),
  token: loadToken(),
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;

      localStorage.setItem("user", JSON.stringify(action.payload.user));

      localStorage.setItem("token", action.payload.token);
    },

    logout: (state) => {
      state.user = null;
      state.token = null;

      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;
