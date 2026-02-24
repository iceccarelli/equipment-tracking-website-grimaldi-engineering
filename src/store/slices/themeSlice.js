import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: "light",
    primaryColor: "#1976d2",
    fontSize: "medium",
    reducedMotion: false,
    highContrast: false,
  },
  reducers: {
    toggleThemeMode: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    setThemeMode: (state, action) => {
      state.mode = action.payload;
    },
    setPrimaryColor: (state, action) => {
      state.primaryColor = action.payload;
    },
    setFontSize: (state, action) => {
      state.fontSize = action.payload;
    },
    toggleReducedMotion: (state) => {
      state.reducedMotion = !state.reducedMotion;
    },
    toggleHighContrast: (state) => {
      state.highContrast = !state.highContrast;
    },
  },
});

export const {
  toggleThemeMode,
  setThemeMode,
  setPrimaryColor,
  setFontSize,
  toggleReducedMotion,
  toggleHighContrast,
} = themeSlice.actions;

export default themeSlice.reducer;
