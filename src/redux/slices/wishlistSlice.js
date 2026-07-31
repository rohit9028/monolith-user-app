import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import * as wishlistService from "../../services/wishlist.service";
import { LOCAL_STORAGE_KEYS } from "../../constants";

// ─── Local fallback ───────────────────────────────────────────────────
const loadLocal = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.WISHLIST);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};
const saveLocal = (items) => localStorage.setItem(LOCAL_STORAGE_KEYS.WISHLIST, JSON.stringify(items));

// ─── Async Thunks ─────────────────────────────────────────────────────
export const fetchWishlist = createAsyncThunk("wishlist/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await wishlistService.getWishlist();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const addToWishlistAsync = createAsyncThunk("wishlist/add", async (productId, { rejectWithValue }) => {
  try {
    const res = await wishlistService.addToWishlist(productId);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const removeFromWishlistAsync = createAsyncThunk("wishlist/remove", async (productId, { rejectWithValue }) => {
  try {
    await wishlistService.removeFromWishlist(productId);
    return { productId };
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const clearWishlistAsync = createAsyncThunk("wishlist/clear", async (_, { rejectWithValue }) => {
  try {
    await wishlistService.clearWishlist();
    return {};
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// ─── Slice ────────────────────────────────────────────────────────────
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: loadLocal(), // local snapshot of product objects
    productIds: [], // just IDs for fast lookup (from backend)
    loading: false,
    error: null,
  },
  reducers: {
    // Local toggle (unauthenticated)
    toggleWishlistLocal: (state, action) => {
      const exists = state.items.find((item) => item._id === action.payload._id);
      if (exists) {
        state.items = state.items.filter((item) => item._id !== action.payload._id);
      } else {
        state.items.push(action.payload);
      }
      saveLocal(state.items);
    },
    clearWishlistState: (state) => {
      state.items = [];
      state.productIds = [];
      saveLocal([]);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchWishlist.pending, (state) => { state.loading = true; });
    builder.addCase(fetchWishlist.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload.products || [];
      state.productIds = (action.payload.products || []).map((p) => p._id);
      saveLocal(state.items);
    });
    builder.addCase(fetchWishlist.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    builder.addCase(addToWishlistAsync.fulfilled, (state, action) => {
      const { productId } = action.payload;
      if (!state.productIds.includes(productId)) {
        state.productIds.push(productId);
      }
      toast.success("Added to wishlist ❤️");
    });
    builder.addCase(addToWishlistAsync.rejected, (state, action) => {
      toast.error(action.payload || "Failed to add to wishlist");
    });

    builder.addCase(removeFromWishlistAsync.fulfilled, (state, action) => {
      const { productId } = action.payload;
      state.items = state.items.filter((p) => p._id !== productId);
      state.productIds = state.productIds.filter((id) => id !== productId);
      saveLocal(state.items);
      toast("Removed from wishlist", { icon: "💔" });
    });

    builder.addCase(clearWishlistAsync.fulfilled, (state) => {
      state.items = [];
      state.productIds = [];
      saveLocal([]);
    });
  },
});

export const { toggleWishlistLocal, clearWishlistState } = wishlistSlice.actions;

// Selectors
export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistIds = (state) => state.wishlist.productIds;
export const selectIsWishlisted = (productId) => (state) =>
  state.wishlist.productIds.includes(productId) ||
  state.wishlist.items.some((item) => item._id === productId);
export const selectWishlistLoading = (state) => state.wishlist.loading;

export default wishlistSlice.reducer;
