import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { productService, categoryService, brandService } from "../../services/product.service";
import { PRODUCTS_PER_PAGE } from "../../constants";

const initialFilters = {
  search: "",
  category: "",
  brand: "",
  minPrice: "",
  maxPrice: "",
  rating: "",
  inStock: "",
  discounted: "",
  featured: "",
  sort: "newest",
  page: 1,
  limit: PRODUCTS_PER_PAGE,
};

const initialState = {
  items: [],
  categories: [],
  brands: [],
  featured: [],
  bestSelling: [],
  flashSale: [],
  currentProduct: null,
  relatedProducts: [],
  pagination: null,
  filters: initialFilters,
  viewMode: "grid", // grid | list
  status: "idle",
  detailStatus: "idle",
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const res = await productService.getAll(params);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load products");
    }
  }
);

export const fetchProductDetails = createAsyncThunk(
  "products/fetchOne",
  async (idOrSlug, { rejectWithValue }) => {
    try {
      const res = await productService.getOne(idOrSlug);
      return res.data.product;
    } catch (err) {
      return rejectWithValue(err.message || "Product not found");
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk("products/fetchFeatured", async () => {
  const res = await productService.getFeatured();
  return res.data?.products || [];
});

export const fetchBestSelling = createAsyncThunk("products/fetchBestSelling", async () => {
  const res = await productService.getBestSelling();
  return res.data?.products || [];
});

export const fetchFlashSaleProducts = createAsyncThunk("products/fetchFlashSale", async () => {
  const res = await productService.getAll({ discounted: "true", limit: 8 });
  return res.data?.products || [];
});

export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
  const res = await categoryService.getAll();
  return res.data?.categories || [];
});

export const fetchBrands = createAsyncThunk("products/fetchBrands", async () => {
  const res = await brandService.getAll();
  return res.data?.brands || [];
});

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload, page: action.payload.page || 1 };
    },
    setPage: (state, action) => {
      state.filters.page = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialFilters;
    },
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.products;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.detailStatus = "loading";
        state.currentProduct = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.error = action.payload;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.featured = action.payload;
      })
      .addCase(fetchBestSelling.fulfilled, (state, action) => {
        state.bestSelling = action.payload;
      })
      .addCase(fetchFlashSaleProducts.fulfilled, (state, action) => {
        state.flashSale = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.brands = action.payload;
      });
  },
});

export const { setFilters, setPage, resetFilters, setViewMode, clearCurrentProduct } =
  productSlice.actions;
export default productSlice.reducer;
