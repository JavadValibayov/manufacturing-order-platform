import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => {
  const res = await api.get('/orders/');
  return res.data;
});

export const fetchStats = createAsyncThunk('orders/fetchStats', async () => {
  const res = await api.get('/orders/stats/');
  return res.data;
});

export const createOrder = createAsyncThunk('orders/create', async (formData) => {
  const res = await api.post('/orders/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
});

export const fetchOrderById = createAsyncThunk('orders/fetchById', async (id) => {
  const res = await api.get(`/orders/${id}/`);
  return res.data;
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { items: [], current: null, stats: null, loading: false, error: null, success: false },
  reducers: { clearSuccess: state => { state.success = false; state.error = null; } },
  extraReducers: (builder) => {
    const pending = state => { state.loading = true; state.error = null; };
    const rejected = (state, action) => { state.loading = false; state.error = action.error.message; };

    builder
      .addCase(fetchOrders.pending, pending)
      .addCase(fetchOrders.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchOrders.rejected, rejected)
      .addCase(fetchStats.fulfilled, (state, action) => { state.stats = action.payload; })
      .addCase(createOrder.pending, pending)
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false; state.success = true;
        state.items.unshift(action.payload);
      })
      .addCase(createOrder.rejected, rejected)
      .addCase(fetchOrderById.fulfilled, (state, action) => { state.current = action.payload; });
  }
});

export const { clearSuccess } = ordersSlice.actions;
export default ordersSlice.reducer;
