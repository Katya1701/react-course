import { createSlice } from '@reduxjs/toolkit';
import { normalizedReviews } from '../../materials/normalized-mock';

export const reviewSlice = createSlice({
  name: 'reviews',
  initialState: normalizedReviews,
  reducers: {},
});

export default reviewSlice.reducer;
