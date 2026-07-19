import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const login = createAsyncThunk('auth/login', async ({ username, password }, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/token/', { username, password });
    localStorage.setItem('access_token', res.data.access);
    return res.data;
  } catch (err) {
    return rejectWithValue('Invalid username or password');
  }
});

export const register = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const res = await api.post('/users/register/', userData);
    return res.data;
  } catch (err) {
    return rejectWithValue('Registration failed. Username may already exist.');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: !!localStorage.getItem('access_token'),
    loading: false, error: null, registered: false
  },
  reducers: {
    logout: state => {
      localStorage.removeItem('access_token');
      state.isAuthenticated = false;
    },
    clearError: state => { state.error = null; state.registered = false; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, state => { state.loading = true; state.error = null; })
      .addCase(login.fulfilled, state => { state.loading = false; state.isAuthenticated = true; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(register.pending, state => { state.loading = true; state.error = null; })
      .addCase(register.fulfilled, state => { state.loading = false; state.registered = true; })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  }
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
