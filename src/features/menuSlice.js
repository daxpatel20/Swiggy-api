import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

// fetchMenuItems  (was: getFoods)
export const fetchMenuItems = createAsyncThunk(
  "menu/fetchMenuItems",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/foods");
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// createMenuItem  (was: addFood)
export const createMenuItem = createAsyncThunk(
  "menu/createMenuItem",
  async (formData, thunkAPI) => {
    try {
      const res = await axiosInstance.post("/foods", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// editMenuItem  (was: updateFood)
export const editMenuItem = createAsyncThunk(
  "menu/editMenuItem",
  async ({ id, formData }, thunkAPI) => {
    try {
      const res = await axiosInstance.put(`/foods/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// removeMenuItem  (was: deleteFood)
export const removeMenuItem = createAsyncThunk(
  "menu/removeMenuItem",
  async (id, thunkAPI) => {
    try {
      await axiosInstance.delete(`/foods/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    menuItems: [],
    isLoading: false,
    menuError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuItems.pending, (state) => { state.isLoading = true; })
      .addCase(fetchMenuItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.menuItems = action.payload;
      })
      .addCase(fetchMenuItems.rejected, (state, action) => {
        state.isLoading = false;
        state.menuError = action.payload;
      })
      .addCase(createMenuItem.pending, (state) => { state.isLoading = true; })
      .addCase(createMenuItem.fulfilled, (state, action) => {
        state.isLoading = false;
        state.menuItems.unshift(action.payload);
      })
      .addCase(createMenuItem.rejected, (state, action) => {
        state.isLoading = false;
        state.menuError = action.payload;
      })
      .addCase(editMenuItem.fulfilled, (state, action) => {
        const idx = state.menuItems.findIndex((item) => item._id === action.payload._id);
        if (idx !== -1) state.menuItems[idx] = action.payload;
      })
      .addCase(removeMenuItem.fulfilled, (state, action) => {
        state.menuItems = state.menuItems.filter((item) => item._id !== action.payload);
      });
  },
});

export default menuSlice.reducer;
