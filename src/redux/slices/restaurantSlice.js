import { createSlice } from '@reduxjs/toolkit';
import { normalizedRestaurants } from '../../materials/normalized-mock';

export const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState: normalizedRestaurants,
  reducers: {},
});

export default restaurantSlice.reducer;
