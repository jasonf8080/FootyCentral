// src/slices/newSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type InitialState = {
  showMobileMenu: boolean
};

const initialState: InitialState = {
  showMobileMenu: false,
};


const menuSlice = createSlice({
  name: 'menuSlice',
  initialState,
  reducers: {
    setShowMobileMenu: (state) => {
      state.showMobileMenu = !state.showMobileMenu;
    },
  },
});

////// EXPORTS //////
export const { setShowMobileMenu } = menuSlice.actions;
export default menuSlice.reducer;
