import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import restaurantReducer from './slices/restaurantSlice';
import dishReducer from './slices/dishSlice';
import reviewReducer from './slices/reviewSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    restaurants: restaurantReducer,
    dishes: dishReducer,
    reviews: reviewReducer,
    users: userReducer,
  },
});
