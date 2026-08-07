import { createSlice } from '@reduxjs/toolkit';
import { normalizedUsers } from '../../materials/normalized-mock';

export const userSlice = createSlice({
  name: 'users',
  initialState: normalizedUsers,
  reducers: {},
});

export const selectUserById = (state, userId) =>
  state.users?.find((user) => user.id === userId);

export default userSlice.reducer;
