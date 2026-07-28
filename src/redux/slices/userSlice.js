import { createSlice } from '@reduxjs/toolkit';
import { normalizedUsers } from '../../materials/normalized-mock';

export const userSlice = createSlice({
  name: 'users',
  initialState: normalizedUsers,
  reducers: {},
});

export default userSlice.reducer;
