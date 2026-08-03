import { createSlice } from '@reduxjs/toolkit';
import { normalizedRestaurants } from '../../materials/normalized-mock';

export const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState: normalizedRestaurants,
  reducers: {},
});

export const selectRestaurantById = (state, restaurantId) =>
  state.restaurants?.find((restaurant) => restaurant.id === restaurantId);

export default restaurantSlice.reducer;
