import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api.js";

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      localStorage.setItem("common-goods-token", data.token);
      return data.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const signup = createAsyncThunk(
  "auth/signup",
  async (details, { rejectWithValue }) => {
    try {
      const data = await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify(details),
      });
      localStorage.setItem("common-goods-token", data.token);
      return data.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("common-goods-user") || "null"),
    token: localStorage.getItem("common-goods-token"),
    status: "idle",
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("common-goods-token");
      localStorage.removeItem("common-goods-user");
    },
  },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.token = localStorage.getItem("common-goods-token");
        localStorage.setItem("common-goods-user", JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(signup.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.token = localStorage.getItem("common-goods-token");
        localStorage.setItem("common-goods-user", JSON.stringify(action.payload));
      })
      .addCase(signup.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
