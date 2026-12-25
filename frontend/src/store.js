import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./state/authSlice.js";
import cartReducer from "./state/cartSlice.js";
import counterReducer from "./state/counterSlice.js";
import productsReducer from "./state/productsSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    counter: counterReducer,
    products: productsReducer,
  },
});
