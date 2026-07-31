import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSelector as useAppSelector } from "react-redux";
import {
  fetchCart,
  addItemToCart,
  updateItemQuantity,
  removeItem,
  clearCartAsync,
  saveItemForLater,
  moveItemToCart,
  changeShipping,
  applyCouponCode,
  removeCouponCode,
  validateInventory,
  addToLocalCart,
  removeFromLocalCart,
  updateLocalQty,
  clearLocalCart,
  selectCart,
  selectCartItems,
  selectSavedForLater,
  selectCartCount,
  selectCartTotal,
  selectCartLoading,
  selectCartActionLoading,
  selectShippingOptions,
} from "../redux/slices/cartSlice";
const selectIsLoggedIn = (state) => state.auth.isAuthenticated;

export const useCart = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const cart = useSelector(selectCart);
  const items = useSelector(selectCartItems);
  const savedForLater = useSelector(selectSavedForLater);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const loading = useSelector(selectCartLoading);
  const actionLoading = useSelector(selectCartActionLoading);
  const shippingOptions = useSelector(selectShippingOptions);

  const loadCart = useCallback(() => {
    if (isLoggedIn) dispatch(fetchCart());
  }, [dispatch, isLoggedIn]);

  const add = useCallback(
    async (item) => {
      if (isLoggedIn) {
        return await dispatch(addItemToCart(item)).unwrap();
      } else {
        dispatch(addToLocalCart(item));
        return item;
      }
    },
    [dispatch, isLoggedIn]
  );

  const remove = useCallback(
    (itemId) => {
      if (isLoggedIn) dispatch(removeItem(itemId));
      else dispatch(removeFromLocalCart(itemId));
    },
    [dispatch, isLoggedIn]
  );

  const setQuantity = useCallback(
    (itemId, quantity) => {
      if (isLoggedIn) dispatch(updateItemQuantity({ itemId, quantity }));
      else dispatch(updateLocalQty(itemId, quantity));
    },
    [dispatch, isLoggedIn]
  );

  const empty = useCallback(() => {
    if (isLoggedIn) dispatch(clearCartAsync());
    else dispatch(clearLocalCart());
  }, [dispatch, isLoggedIn]);

  const saveLater = useCallback((itemId) => dispatch(saveItemForLater(itemId)), [dispatch]);
  const moveToBag = useCallback((itemId) => dispatch(moveItemToCart(itemId)), [dispatch]);
  const setShipping = useCallback((method) => dispatch(changeShipping(method)), [dispatch]);
  const applyCoupon = useCallback((code) => dispatch(applyCouponCode(code)), [dispatch]);
  const removeCoupon = useCallback(() => dispatch(removeCouponCode()), [dispatch]);
  const validateStock = useCallback(() => dispatch(validateInventory()), [dispatch]);

  return {
    cart,
    items,
    savedForLater,
    count,
    total,
    loading,
    actionLoading,
    shippingOptions,
    subtotal: cart?.subtotal || 0,
    discount: cart?.discount || 0,
    couponDiscount: cart?.couponDiscount || 0,
    shippingCharge: cart?.shippingCharge || 0,
    tax: cart?.tax || 0,
    shippingMethod: cart?.shippingMethod || "standard",
    coupon: cart?.coupon || null,
    estimatedDelivery: cart?.estimatedDelivery || null,
    loadCart,
    add,
    remove,
    setQuantity,
    empty,
    saveLater,
    moveToBag,
    setShipping,
    applyCoupon,
    removeCoupon,
    validateStock,
  };
};
