import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

// fetchDeliveries  (was: getOrders)
export const fetchDeliveries = createAsyncThunk(
  "delivery/fetchDeliveries",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/orders");
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// changeDeliveryStatus  (was: updateOrderStatus)
export const changeDeliveryStatus = createAsyncThunk(
  "delivery/changeDeliveryStatus",
  async ({ id, status }, thunkAPI) => {
    try {
      const res = await axiosInstance.put(`/orders/${id}/status`, { status });
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const deliverySlice = createSlice({
  name: "delivery",
  initialState: {
    deliveries: [],
    isLoading: false,
    deliveryError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeliveries.pending, (state) => { state.isLoading = true; })
      .addCase(fetchDeliveries.fulfilled, (state, action) => {
        state.isLoading = false;
        state.deliveries = action.payload;
      })
      .addCase(fetchDeliveries.rejected, (state, action) => {
        state.isLoading = false;
        state.deliveryError = action.payload;
      })
      .addCase(changeDeliveryStatus.fulfilled, (state, action) => {
        const idx = state.deliveries.findIndex((d) => d._id === action.payload._id);
        if (idx !== -1) state.deliveries[idx] = action.payload;
      });
  },
});

export default deliverySlice.reducer;
