import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchProducts, setFilters, setPage } from "../redux/slices/productSlice";

export const useProducts = (autoFetch = true) => {
  const dispatch = useDispatch();
  const { items, pagination, filters, status, error, viewMode } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (autoFetch) dispatch(fetchProducts(filters));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, JSON.stringify(filters), autoFetch]);

  return {
    products: items,
    pagination,
    filters,
    isLoading: status === "loading",
    error,
    viewMode,
    updateFilters: (payload) => dispatch(setFilters(payload)),
    goToPage: (page) => dispatch(setPage(page)),
  };
};
