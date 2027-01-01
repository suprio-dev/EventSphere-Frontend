import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "favorites",
  initialState: [],
  reducers: {
    toggleFavorites(state) {},
    removeFavorites(state) {},
    clearFavorites(state) {},
  },
});

export const { toggleFavorites, removeFavorites, clearFavorites } =
  favoriteSlice.actions;

export default favoriteSlice.reducer;
