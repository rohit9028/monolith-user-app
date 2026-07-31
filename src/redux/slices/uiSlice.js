import { createSlice } from "@reduxjs/toolkit";
import { LOCAL_STORAGE_KEYS } from "../../constants";

export const applyThemeToDOM = (themeMode = "dark") => {
  let isDark = false;
  if (themeMode === "dark") {
    isDark = true;
  } else if (themeMode === "system") {
    isDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  } else {
    isDark = false;
  }

  if (isDark) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

const initialState = {
  theme: localStorage.getItem(LOCAL_STORAGE_KEYS.THEME) || "dark",
  isMobileDrawerOpen: false,
  isCartDrawerOpen: false,
  isFilterDrawerOpen: false,
  isQuickViewOpen: false,
  quickViewProductId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, action.payload);
      applyThemeToDOM(action.payload);
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, state.theme);
      applyThemeToDOM(state.theme);
    },
    openMobileDrawer: (state) => {
      state.isMobileDrawerOpen = true;
    },
    closeMobileDrawer: (state) => {
      state.isMobileDrawerOpen = false;
    },
    openCartDrawer: (state) => {
      state.isCartDrawerOpen = true;
    },
    closeCartDrawer: (state) => {
      state.isCartDrawerOpen = false;
    },
    toggleFilterDrawer: (state) => {
      state.isFilterDrawerOpen = !state.isFilterDrawerOpen;
    },
    openQuickView: (state, action) => {
      state.isQuickViewOpen = true;
      state.quickViewProductId = action.payload;
    },
    closeQuickView: (state) => {
      state.isQuickViewOpen = false;
      state.quickViewProductId = null;
    },
  },
});

export const {
  setTheme,
  toggleTheme,
  openMobileDrawer,
  closeMobileDrawer,
  openCartDrawer,
  closeCartDrawer,
  toggleFilterDrawer,
  openQuickView,
  closeQuickView,
} = uiSlice.actions;

export default uiSlice.reducer;
