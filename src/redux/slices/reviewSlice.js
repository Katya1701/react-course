import { createSlice } from '@reduxjs/toolkit';
import { normalizedReviews } from '../../materials/normalized-mock';

const initialState = {
  entities: normalizedReviews.reduce((acc, review) => {
    acc[review.id] = review;
    return acc;
  }, {}),
  ids: normalizedReviews.map((review) => review.id),
};

export const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {},
});

export const selectReviewById = (state, reviewId) =>
  state.reviews.entities[reviewId];

export const selectReviewIds = (state) => state.reviews.ids;

export default reviewSlice.reducer;
