import api from "./api";

export const getAddresses = () => api.get("/addresses");
export const getAddressById = (id) => api.get(`/addresses/${id}`);
export const addAddress = (data) => api.post("/addresses", data);
export const updateAddress = (id, data) => api.put(`/addresses/${id}`, data);
export const deleteAddress = (id) => api.delete(`/addresses/${id}`);
export const setDefault = (id) => api.put(`/addresses/default/${id}`);

export default {
  getAddresses,
  getAddressById,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefault,
};
