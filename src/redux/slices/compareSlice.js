import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const MAX_ITEMS = 4;
const STORAGE_KEY = "compare_items";

// Load persisted compare items from localStorage
const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // silently fail
  }
};

const compareSlice = createSlice({
  name: "compare",
  initialState: {
    items: loadFromStorage(),
    maxItems: MAX_ITEMS,
  },
  reducers: {
    addToCompare: (state, action) => {
      const product = action.payload;
      if (!product?._id) return;

      // Prevent duplicate
      if (state.items.find((p) => p._id === product._id)) {
        toast.error(`"${product.name}" is already in your comparison list`);
        return;
      }

      if (state.items.length >= MAX_ITEMS) {
        toast.error(`You can compare up to ${MAX_ITEMS} products at a time`);
        return;
      }

      state.items.push(product);
      saveToStorage(state.items);
      toast.success(`"${product.name}" added to comparison`);
    },

    removeFromCompare: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((p) => p._id !== productId);
      saveToStorage(state.items);
    },

    clearCompare: (state) => {
      state.items = [];
      saveToStorage([]);
    },
  },
});

export const { addToCompare, removeFromCompare, clearCompare } = compareSlice.actions;

// Selectors
export const selectCompareItems = (state) => state.compare.items;
export const selectCompareCount = (state) => state.compare.items.length;
export const selectIsInCompare = (productId) => (state) =>
  state.compare.items.some((p) => p._id === productId);

export default compareSlice.reducer;
