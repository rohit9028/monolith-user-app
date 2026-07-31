import api from "./api";

export const getCart = () => api.get("/cart");
export const addToCart = (data) => api.post("/cart/add", data);
export const updateCartItem = (data) => api.put("/cart/update", data);
export const removeCartItem = (itemId) => api.delete(`/cart/remove/${itemId}`);
export const clearCart = () => api.delete("/cart/clear");
export const saveForLater = (itemId) => api.post(`/cart/save-later/${itemId}`);
export const moveToCart = (itemId) => api.post(`/cart/move-to-cart/${itemId}`);
export const updateShipping = (method) => api.patch("/cart/shipping", { method });
export const applyCoupon = (code) => api.post("/cart/apply-coupon", { code });
export const removeCoupon = () => api.delete("/cart/remove-coupon");
export const validateInventory = () => api.post("/inventory/validate");
