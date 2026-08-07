import { createSlice } from '@reduxjs/toolkit';
import { normalizedRestaurants } from '../../materials/normalized-mock';

const initialState = {
  entities: normalizedRestaurants.reduce((acc, restaurant) => {
    acc[restaurant.id] = restaurant;
    return acc;
  }, {}),
  ids: normalizedRestaurants.map((restaurant) => restaurant.id),
};

export const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {},
});

export const selectRestaurantIds = (state) => state.restaurants.ids;

export const selectRestaurantById = (state, restaurantId) =>
  state.restaurants.entities[restaurantId];

export default restaurantSlice.reducer;
