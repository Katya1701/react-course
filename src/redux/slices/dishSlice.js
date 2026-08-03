import { createSlice } from '@reduxjs/toolkit';
import { normalizedDishes } from '../../materials/normalized-mock';

export const dishSlice = createSlice({
  name: 'dishes',
  initialState: normalizedDishes,
  reducers: {},
});

export const selectDishById = (state, dishId) =>
  state.dishes?.find((dish) => dish.id === dishId);

export default dishSlice.reducer;
