import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

// registerPartner  (was: registerUser)
export const registerPartner = createAsyncThunk(
  "userAuth/registerPartner",
  async (formData, thunkAPI) => {
    try {
      const res = await axiosInstance.post("/auth/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// signInPartner  (was: loginUser)
export const signInPartner = createAsyncThunk(
  "userAuth/signInPartner",
  async (credentials, thunkAPI) => {
    try {
      const res = await axiosInstance.post("/auth/login", credentials);
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// fetchPartnerProfile  (was: getProfile)
export const fetchPartnerProfile = createAsyncThunk(
  "userAuth/fetchPartnerProfile",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/auth/me");
      return res.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const userAuthSlice = createSlice({
  name: "userAuth",
  initialState: {
    partner: null,
    isLoading: false,
    authError: null,
  },
  reducers: {
    signOutPartner: (state) => {
      state.partner = null;
      state.authError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerPartner.pending, (state) => {
        state.isLoading = true;
        state.authError = null;
      })
      .addCase(registerPartner.fulfilled, (state, action) => {
        state.isLoading = false;
        state.partner = action.payload;
      })
      .addCase(registerPartner.rejected, (state, action) => {
        state.isLoading = false;
        state.authError = action.payload;
      })
      .addCase(signInPartner.pending, (state) => {
        state.isLoading = true;
        state.authError = null;
      })
      .addCase(signInPartner.fulfilled, (state, action) => {
        state.isLoading = false;
        state.partner = action.payload;
      })
      .addCase(signInPartner.rejected, (state, action) => {
        state.isLoading = false;
        state.authError = action.payload;
      })
      .addCase(fetchPartnerProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchPartnerProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.partner = action.payload;
      })
      .addCase(fetchPartnerProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.authError = action.payload;
      });
  },
});

export const { signOutPartner } = userAuthSlice.actions;
export default userAuthSlice.reducer;
