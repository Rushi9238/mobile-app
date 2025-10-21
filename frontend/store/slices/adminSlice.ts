import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Admin {
  id: string;
  email: string;
  password: string;
  name: string;
}

interface AdminState {
  admin: Admin;
}

const initialState: AdminState = {
  admin: {
    id: 'admin1',
    email: 'admin@pigmy.com',
    password: 'admin123',
    name: 'System Admin',
  },
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    updateAdmin: (state, action: PayloadAction<Admin>) => {
      state.admin = action.payload;
    },
  },
});

export const { updateAdmin } = adminSlice.actions;
export default adminSlice.reducer;
