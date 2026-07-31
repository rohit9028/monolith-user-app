import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import * as cartService from "../../services/cart.service";
import { LOCAL_STORAGE_KEYS } from "../../constants";

// ─── Helpers: localStorage fallback for unauthenticated users ────────
const loadLocalCart = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveLocalCart = (items) => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(items));
};

// ─── Async Thunks ─────────────────────────────────────────────────────
export const fetchCart = createAsyncThunk("cart/fetch", async (_, { rejectWithValue }) => {
  try {
    const res = await cartService.getCart();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to fetch cart");
  }
});

export const addItemToCart = createAsyncThunk("cart/addItem", async (payload, { rejectWithValue }) => {
  try {
    const rawProductId = payload.productId || payload._id || payload.id;
    if (!rawProductId) {
      return rejectWithValue("Product ID is required");
    }

    const formattedPayload = {
      productId: String(rawProductId),
      quantity: payload.quantity ? Math.min(10, Math.max(1, Number(payload.quantity))) : 1,
    };

    const variantVal = payload.selectedVariant || payload.variant;
    if (variantVal && typeof variantVal === "string" && variantVal.trim()) {
      formattedPayload.selectedVariant = variantVal.trim();
    }
    if (payload.selectedSize && typeof payload.selectedSize === "string" && payload.selectedSize.trim()) {
      formattedPayload.selectedSize = payload.selectedSize.trim();
    }
    if (payload.selectedColor && typeof payload.selectedColor === "string" && payload.selectedColor.trim()) {
      formattedPayload.selectedColor = payload.selectedColor.trim();
    }

    const res = await cartService.addToCart(formattedPayload);
    return res.data.data;
  } catch (err) {
    const errorMsg = err.response?.data?.message || err.message || "Failed to add item";
    return rejectWithValue(errorMsg);
  }
});

export const updateItemQuantity = createAsyncThunk("cart/updateQty", async (payload, { rejectWithValue }) => {
  try {
    const res = await cartService.updateCartItem(payload);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to update quantity");
  }
});

export const removeItem = createAsyncThunk("cart/removeItem", async (itemId, { rejectWithValue }) => {
  try {
    const res = await cartService.removeCartItem(itemId);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to remove item");
  }
});

export const clearCartAsync = createAsyncThunk("cart/clear", async (_, { rejectWithValue }) => {
  try {
    const res = await cartService.clearCart();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to clear cart");
  }
});

export const saveItemForLater = createAsyncThunk("cart/saveLater", async (itemId, { rejectWithValue }) => {
  try {
    const res = await cartService.saveForLater(itemId);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to save for later");
  }
});

export const moveItemToCart = createAsyncThunk("cart/moveToCart", async (itemId, { rejectWithValue }) => {
  try {
    const res = await cartService.moveToCart(itemId);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to move to cart");
  }
});

export const changeShipping = createAsyncThunk("cart/shipping", async (method, { rejectWithValue }) => {
  try {
    const res = await cartService.updateShipping(method);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to update shipping");
  }
});

export const applyCouponCode = createAsyncThunk("cart/applyCoupon", async (code, { rejectWithValue }) => {
  try {
    const res = await cartService.applyCoupon(code);
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Invalid coupon");
  }
});

export const removeCouponCode = createAsyncThunk("cart/removeCoupon", async (_, { rejectWithValue }) => {
  try {
    const res = await cartService.removeCoupon();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Failed to remove coupon");
  }
});

export const validateInventory = createAsyncThunk("cart/validateInventory", async (_, { rejectWithValue }) => {
  try {
    const res = await cartService.validateInventory();
    return res.data.data;
  } catch (err) {
    return rejectWithValue(err.message || "Validation failed");
  }
});

// ─── Initial State ────────────────────────────────────────────────────
const initialState = {
  // Backend-synced state
  cart: null,
  shippingOptions: [],

  // Local-only fallback (unauthenticated)
  localItems: loadLocalCart(),

  loading: false,
  actionLoading: false, // for add/remove/update operations
  error: null,
};

// ─── Helper: extract cart data from thunk payload ─────────────────────
const applyCartUpdate = (state, payload) => {
  if (payload?.cart) {
    state.cart = payload.cart;
  }
  if (payload?.shippingOptions) {
    state.shippingOptions = payload.shippingOptions;
  }
};

// ─── Slice ────────────────────────────────────────────────────────────
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Local (unauthenticated) cart operations
    addToLocalCart: (state, action) => {
      const { productId, variant, quantity = 1, ...rest } = action.payload;
      const existing = state.localItems.find(
        (item) => item.productId === productId && item.variant === variant
      );
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, 10);
      } else {
        state.localItems.push({ productId, variant, quantity, ...rest });
      }
      saveLocalCart(state.localItems);
    },
    removeFromLocalCart: (state, action) => {
      const { productId, variant } = action.payload;
      state.localItems = state.localItems.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      );
      saveLocalCart(state.localItems);
    },
    updateLocalQty: (state, action) => {
      const { productId, variant, quantity } = action.payload;
      const item = state.localItems.find((i) => i.productId === productId && i.variant === variant);
      if (item) item.quantity = Math.max(1, Math.min(quantity, 10));
      saveLocalCart(state.localItems);
    },
    clearLocalCart: (state) => {
      state.localItems = [];
      saveLocalCart([]);
    },
    clearCartState: (state) => {
      state.cart = null;
      state.localItems = [];
      state.shippingOptions = [];
      state.error = null;
      saveLocalCart([]);
    },
  },
  extraReducers: (builder) => {
    // Fetch cart
    builder.addCase(fetchCart.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(fetchCart.fulfilled, (state, action) => {
      state.loading = false;
      applyCartUpdate(state, action.payload);
    });
    builder.addCase(fetchCart.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add item
    builder.addCase(addItemToCart.pending, (state) => { state.actionLoading = true; });
    builder.addCase(addItemToCart.fulfilled, (state, action) => {
      state.actionLoading = false;
      applyCartUpdate(state, action.payload);
    });
    builder.addCase(addItemToCart.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to add item");
    });

    // Update qty
    builder.addCase(updateItemQuantity.pending, (state) => { state.actionLoading = true; });
    builder.addCase(updateItemQuantity.fulfilled, (state, action) => {
      state.actionLoading = false;
      applyCartUpdate(state, action.payload);
    });
    builder.addCase(updateItemQuantity.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to update quantity");
    });

    // Remove item
    builder.addCase(removeItem.pending, (state) => { state.actionLoading = true; });
    builder.addCase(removeItem.fulfilled, (state, action) => {
      state.actionLoading = false;
      applyCartUpdate(state, action.payload);
      toast("Item removed from cart", { icon: "🗑️" });
    });
    builder.addCase(removeItem.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Failed to remove item");
    });

    // Clear cart
    builder.addCase(clearCartAsync.fulfilled, (state, action) => {
      applyCartUpdate(state, action.payload);
    });

    // Save for later
    builder.addCase(saveItemForLater.pending, (state) => { state.actionLoading = true; });
    builder.addCase(saveItemForLater.fulfilled, (state, action) => {
      state.actionLoading = false;
      applyCartUpdate(state, action.payload);
      toast.success("Saved for later");
    });
    builder.addCase(saveItemForLater.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload);
    });

    // Move to cart
    builder.addCase(moveItemToCart.pending, (state) => { state.actionLoading = true; });
    builder.addCase(moveItemToCart.fulfilled, (state, action) => {
      state.actionLoading = false;
      applyCartUpdate(state, action.payload);
      toast.success("Moved to cart");
    });
    builder.addCase(moveItemToCart.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload);
    });

    // Shipping
    builder.addCase(changeShipping.fulfilled, (state, action) => {
      applyCartUpdate(state, action.payload);
    });

    // Apply coupon
    builder.addCase(applyCouponCode.pending, (state) => { state.actionLoading = true; });
    builder.addCase(applyCouponCode.fulfilled, (state, action) => {
      state.actionLoading = false;
      applyCartUpdate(state, action.payload);
      toast.success(`Coupon applied! You saved ₹${action.payload.discountAmount || ""}`);
    });
    builder.addCase(applyCouponCode.rejected, (state, action) => {
      state.actionLoading = false;
      toast.error(action.payload || "Invalid coupon code");
    });

    // Remove coupon
    builder.addCase(removeCouponCode.fulfilled, (state, action) => {
      applyCartUpdate(state, action.payload);
      toast("Coupon removed", { icon: "✂️" });
    });

    // Inventory validation
    builder.addCase(validateInventory.fulfilled, (state, action) => {
      applyCartUpdate(state, action.payload);
    });
  },
});

export const { addToLocalCart, removeFromLocalCart, updateLocalQty, clearLocalCart, clearCartState } =
  cartSlice.actions;

const EMPTY_ARRAY = [];

// ─── Selectors ────────────────────────────────────────────────────────
export const selectCart = (state) => state.cart.cart;
export const selectCartItems = (state) => state.cart.cart?.items || state.cart.localItems;
export const selectSavedForLater = (state) => state.cart.cart?.savedForLater || EMPTY_ARRAY;
export const selectCartTotal = (state) => state.cart.cart?.total || 0;
export const selectCartSubtotal = (state) => state.cart.cart?.subtotal || 0;
export const selectCartCount = (state) =>
  (state.cart.cart?.items || state.cart.localItems).reduce((sum, item) => sum + item.quantity, 0);
export const selectCartLoading = (state) => state.cart.loading;
export const selectCartActionLoading = (state) => state.cart.actionLoading;
export const selectShippingOptions = (state) => state.cart.shippingOptions;
export const selectLocalCartItems = (state) => state.cart.localItems;

export default cartSlice.reducer;
