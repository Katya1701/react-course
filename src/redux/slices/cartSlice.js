import { createSlice } from '@reduxjs/toolkit';

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {},
  reducers: {
    addToCart: (state, action) => {
      const dishId = action.payload;
      state[dishId] = (state[dishId] || 0) + 1;
    },
    removeFromCart: (state, action) => {
      const dishId = action.payload;
      if (state[dishId]) {
        state[dishId] -= 1;
        if (state[dishId] === 0) {
          delete state[dishId];
        }
      }
    },
  },
});

export const selectCartItemAmountById = (state, dishId) =>
  state.cart?.[dishId] || 0;

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
