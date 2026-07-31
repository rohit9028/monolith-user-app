import api from "./api";

export const productService = {
  getAll: (params) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params || {}).filter(([_, val]) => val !== "" && val !== null && val !== undefined)
    );
    return api.get("/products", { params: cleanParams }).then((r) => r.data);
  },
  getOne: (idOrSlug) => api.get(`/products/${idOrSlug}`).then((r) => r.data),
  getFeatured: () => api.get("/products/featured").then((r) => r.data),
  getBestSelling: () => api.get("/products/best-selling").then((r) => r.data),
};

export const categoryService = {
  getAll: () => api.get("/categories").then((r) => r.data),
  getOne: (id) => api.get(`/categories/${id}`).then((r) => r.data),
};

export const brandService = {
  getAll: () => api.get("/brands").then((r) => r.data),
  getOne: (id) => api.get(`/brands/${id}`).then((r) => r.data),
};
