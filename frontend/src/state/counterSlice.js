import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { quantity: 1 },
  reducers: {
    incrementQuantity(state) {
      state.quantity = Math.min(99, state.quantity + 1);
    },
    decrementQuantity(state) {
      state.quantity = Math.max(1, state.quantity - 1);
    },
    resetQuantity(state) {
      state.quantity = 1;
    },
  },
});

export const { incrementQuantity, decrementQuantity, resetQuantity } =
  counterSlice.actions;
export default counterSlice.reducer;
