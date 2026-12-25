import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../api.js";
import { logout } from "./authSlice.js";

export const fetchCart = createAsyncThunk("cart/fetch", async (_, api) => {
  try {
    return await apiRequest("/cart");
  } catch (error) {
    return api.rejectWithValue(error.message);
  }
});

export const addCartItem = createAsyncThunk(
  "cart/add",
  async ({ productId, quantity = 1 }, api) => {
    try {
      return await apiRequest("/cart/items", {
        method: "POST",
        body: JSON.stringify({ productId, quantity }),
      });
    } catch (error) {
      return api.rejectWithValue(error.message);
    }
  },
);

export const updateCartItem = createAsyncThunk(
  "cart/update",
  async ({ productId, quantity }, api) => {
    try {
      return await apiRequest(`/cart/items/${productId}`, {
        method: "PATCH",
        body: JSON.stringify({ quantity }),
      });
    } catch (error) {
      return api.rejectWithValue(error.message);
    }
  },
);

export const removeCartItem = createAsyncThunk(
  "cart/remove",
  async (productId, api) => {
    try {
      return await apiRequest(`/cart/items/${productId}`, { method: "DELETE" });
    } catch (error) {
      return api.rejectWithValue(error.message);
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], total: 0, status: "idle", error: null },
  reducers: {
    clearCart(state) {
      state.items = [];
      state.total = 0;
    },
  },
  extraReducers(builder) {
    const setCart = (state, action) => {
      state.items = action.payload.items;
      state.total = Number(action.payload.total);
      state.status = "succeeded";
      state.error = null;
    };
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCart.fulfilled, setCart)
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(addCartItem.fulfilled, setCart)
      .addCase(updateCartItem.fulfilled, setCart)
      .addCase(removeCartItem.fulfilled, setCart)
      .addCase(logout, (state) => {
        state.items = [];
        state.total = 0;
        state.error = null;
        state.status = "idle";
      })
      .addMatcher(
        (action) =>
          [addCartItem, updateCartItem, removeCartItem].some(
            (thunk) => thunk.rejected.match(action),
          ),
        (state, action) => {
          state.error = action.payload;
        },
      );
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
