import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  accessToken: null,
  isLoading: false,
  isAuthenticated: false,
  isAuthInitialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, accessToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.isAuthenticated = Boolean(user);
      if (accessToken) {
        try {
          sessionStorage.setItem('_auth_token', accessToken);
        } catch (error) {
          console.warn('Could not save token to sessionStorage:', error);
        }
      }
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = Boolean(action.payload);
    },
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
      if (action.payload) {
        try {
          sessionStorage.setItem('_auth_token', action.payload);
        } catch (error) {
          console.warn('Could not save token to sessionStorage:', error);
        }
      }
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setAuthInitialized: (state, action) => {
      state.isAuthInitialized = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      try {
        sessionStorage.removeItem('_auth_token');
      } catch (error) {
        console.warn('Could not clear sessionStorage:', error);
      }
    },
    restoreFromSessionStorage: (state) => {
      try {
        const token = sessionStorage.getItem('_auth_token');
        if (token) state.accessToken = token;
      } catch (error) {
        console.warn('Could not restore from sessionStorage:', error);
      }
    },
  },
});

export const {
  setCredentials,
  setUser,
  setAccessToken,
  setLoading,
  setAuthInitialized,
  logout,
  restoreFromSessionStorage,
} = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin';

export default authSlice.reducer;
