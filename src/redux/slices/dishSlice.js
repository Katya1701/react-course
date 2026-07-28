import { createSlice } from '@reduxjs/toolkit';
import { normalizedDishes } from '../../materials/normalized-mock';

export const dishSlice = createSlice({
  name: 'dishes',
  initialState: normalizedDishes,
  reducers: {},
});

export default dishSlice.reducer;
