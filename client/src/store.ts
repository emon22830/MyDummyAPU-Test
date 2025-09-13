import { configureStore, createSlice } from '@reduxjs/toolkit';

// Theme slice
interface ThemeState {
  isDark: boolean;
}

const initialState: ThemeState = {
  isDark: true, // default to dark theme
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    initFromStorage: (state) => {
      const savedTheme = localStorage.getItem("theme") || "dark";
      state.isDark = savedTheme === "dark";
    },
    toggle: (state) => {
      state.isDark = !state.isDark;
    },
  },
});

export const { initFromStorage, toggle } = themeSlice.actions;

// Configure store
export const store = configureStore({
  reducer: {
    theme: themeSlice.reducer,
  },
});

// Store subscription to sync localStorage and document.documentElement.classList
store.subscribe(() => {
  const state = store.getState();
  const theme = state.theme.isDark ? "dark" : "light";
  
  localStorage.setItem("theme", theme);
  document.documentElement.classList.toggle("dark", state.theme.isDark);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;