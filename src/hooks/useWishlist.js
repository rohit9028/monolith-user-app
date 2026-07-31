import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchWishlist,
  addToWishlistAsync,
  removeFromWishlistAsync,
  clearWishlistAsync,
  toggleWishlistLocal,
  selectWishlistItems,
  selectWishlistIds,
  selectIsWishlisted,
  selectWishlistLoading,
} from "../redux/slices/wishlistSlice";
const selectIsLoggedIn = (state) => state.auth.isAuthenticated;

export const useWishlist = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const items = useSelector(selectWishlistItems);
  const productIds = useSelector(selectWishlistIds);
  const loading = useSelector(selectWishlistLoading);

  const loadWishlist = useCallback(() => {
    if (isLoggedIn) dispatch(fetchWishlist());
  }, [dispatch, isLoggedIn]);

  const toggle = useCallback(
    (product) => {
      if (isLoggedIn) {
        const isInList = productIds.includes(product._id) || items.some((i) => i._id === product._id);
        if (isInList) dispatch(removeFromWishlistAsync(product._id));
        else dispatch(addToWishlistAsync(product._id));
      } else {
        dispatch(toggleWishlistLocal(product));
      }
    },
    [dispatch, isLoggedIn, productIds, items]
  );

  const add = useCallback(
    (productId) => {
      if (isLoggedIn) dispatch(addToWishlistAsync(productId));
    },
    [dispatch, isLoggedIn]
  );

  const remove = useCallback(
    (productId) => {
      if (isLoggedIn) dispatch(removeFromWishlistAsync(productId));
    },
    [dispatch, isLoggedIn]
  );

  const clear = useCallback(() => {
    if (isLoggedIn) dispatch(clearWishlistAsync());
  }, [dispatch, isLoggedIn]);

  const isWishlisted = useCallback(
    (productId) => productIds.includes(productId) || items.some((i) => i._id === productId),
    [productIds, items]
  );

  return {
    items,
    productIds,
    loading,
    loadWishlist,
    toggle,
    add,
    remove,
    clear,
    isWishlisted,
  };
};
