import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";
import toast from "react-hot-toast";

// ---------------- PAGES THUNKS ----------------
export const fetchPages = createAsyncThunk(
  "cms/fetchPages",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/cms/pages");
      return response.data.data.pages;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch pages";
      return rejectWithValue(message);
    }
  }
);

export const createPage = createAsyncThunk(
  "cms/createPage",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/cms/pages", payload);
      toast.success("Page created successfully!");
      return response.data.data.page;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to create page";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updatePage = createAsyncThunk(
  "cms/updatePage",
  async ({ id, ...payload }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/cms/pages/${id}`, payload);
      toast.success("Page updated successfully!");
      return response.data.data.page;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to update page";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deletePage = createAsyncThunk(
  "cms/deletePage",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/admin/cms/pages/${id}`);
      toast.success("Page deleted!");
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to delete page";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ---------------- FAQS THUNKS ----------------
export const fetchFaqs = createAsyncThunk(
  "cms/fetchFaqs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/cms/faqs");
      return response.data.data.faqs;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch FAQs";
      return rejectWithValue(message);
    }
  }
);

export const createFaq = createAsyncThunk(
  "cms/createFaq",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/cms/faqs", payload);
      toast.success("FAQ created!");
      return response.data.data.faq;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to create FAQ";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateFaq = createAsyncThunk(
  "cms/updateFaq",
  async ({ id, ...payload }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/cms/faqs/${id}`, payload);
      toast.success("FAQ updated!");
      return response.data.data.faq;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to update FAQ";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteFaq = createAsyncThunk(
  "cms/deleteFaq",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/admin/cms/faqs/${id}`);
      toast.success("FAQ deleted!");
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to delete FAQ";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ---------------- BLOGS THUNKS ----------------
export const fetchBlogs = createAsyncThunk(
  "cms/fetchBlogs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/cms/blogs");
      return response.data.data.blogs;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch blogs";
      return rejectWithValue(message);
    }
  }
);

export const createBlog = createAsyncThunk(
  "cms/createBlog",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/cms/blogs", payload);
      toast.success("Blog post created!");
      return response.data.data.blog;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to create blog";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateBlog = createAsyncThunk(
  "cms/updateBlog",
  async ({ id, ...payload }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/cms/blogs/${id}`, payload);
      toast.success("Blog post updated!");
      return response.data.data.blog;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to update blog";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteBlog = createAsyncThunk(
  "cms/deleteBlog",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/admin/cms/blogs/${id}`);
      toast.success("Blog post deleted!");
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to delete blog";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ---------------- ANNOUNCEMENTS THUNKS ----------------
export const fetchAnnouncements = createAsyncThunk(
  "cms/fetchAnnouncements",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/cms/announcements");
      return response.data.data.announcements;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch announcements";
      return rejectWithValue(message);
    }
  }
);

export const createAnnouncement = createAsyncThunk(
  "cms/createAnnouncement",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/cms/announcements", payload);
      toast.success("Announcement published!");
      return response.data.data.announcement;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to create announcement";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateAnnouncement = createAsyncThunk(
  "cms/updateAnnouncement",
  async ({ id, ...payload }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/admin/cms/announcements/${id}`, payload);
      toast.success("Announcement updated!");
      return response.data.data.announcement;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to update announcement";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteAnnouncement = createAsyncThunk(
  "cms/deleteAnnouncement",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/admin/cms/announcements/${id}`);
      toast.success("Announcement deleted!");
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to delete announcement";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// ---------------- MEDIA LIBRARY THUNKS ----------------
export const fetchMedia = createAsyncThunk(
  "cms/fetchMedia",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/cms/media");
      return response.data.data.media;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to fetch media library";
      return rejectWithValue(message);
    }
  }
);

export const uploadMedia = createAsyncThunk(
  "cms/uploadMedia",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post("/admin/cms/media", payload);
      toast.success("Media file added to library!");
      return response.data.data.media;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to upload media";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteMedia = createAsyncThunk(
  "cms/deleteMedia",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/admin/cms/media/${id}`);
      toast.success("Media file removed!");
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to delete media";
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  pages: [],
  faqs: [],
  blogs: [],
  announcements: [],
  media: [],
  loading: false,
  updating: false,
  error: null,
};

const cmsSlice = createSlice({
  name: "cms",
  initialState,
  reducers: {
    resetCmsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Pages
      .addCase(fetchPages.pending, (state) => { state.loading = true; })
      .addCase(fetchPages.fulfilled, (state, action) => {
        state.loading = false;
        state.pages = action.payload;
      })
      .addCase(fetchPages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createPage.fulfilled, (state, action) => {
        state.pages.unshift(action.payload);
      })
      .addCase(updatePage.fulfilled, (state, action) => {
        const index = state.pages.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) state.pages[index] = action.payload;
      })
      .addCase(deletePage.fulfilled, (state, action) => {
        state.pages = state.pages.filter((p) => p._id !== action.payload);
      })

      // FAQs
      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.faqs = action.payload;
      })
      .addCase(createFaq.fulfilled, (state, action) => {
        state.faqs.push(action.payload);
      })
      .addCase(updateFaq.fulfilled, (state, action) => {
        const index = state.faqs.findIndex((f) => f._id === action.payload._id);
        if (index !== -1) state.faqs[index] = action.payload;
      })
      .addCase(deleteFaq.fulfilled, (state, action) => {
        state.faqs = state.faqs.filter((f) => f._id !== action.payload);
      })

      // Blogs
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.blogs = action.payload;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.blogs.unshift(action.payload);
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        const index = state.blogs.findIndex((b) => b._id === action.payload._id);
        if (index !== -1) state.blogs[index] = action.payload;
      })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.filter((b) => b._id !== action.payload);
      })

      // Announcements
      .addCase(fetchAnnouncements.fulfilled, (state, action) => {
        state.announcements = action.payload;
      })
      .addCase(createAnnouncement.fulfilled, (state, action) => {
        state.announcements.unshift(action.payload);
      })
      .addCase(updateAnnouncement.fulfilled, (state, action) => {
        const index = state.announcements.findIndex((a) => a._id === action.payload._id);
        if (index !== -1) state.announcements[index] = action.payload;
      })
      .addCase(deleteAnnouncement.fulfilled, (state, action) => {
        state.announcements = state.announcements.filter((a) => a._id !== action.payload);
      })

      // Media
      .addCase(fetchMedia.fulfilled, (state, action) => {
        state.media = action.payload;
      })
      .addCase(uploadMedia.fulfilled, (state, action) => {
        state.media.unshift(action.payload);
      })
      .addCase(deleteMedia.fulfilled, (state, action) => {
        state.media = state.media.filter((m) => m._id !== action.payload);
      });
  },
});

export const { resetCmsError } = cmsSlice.actions;
export default cmsSlice.reducer;
