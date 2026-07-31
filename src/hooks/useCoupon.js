import { useCallback, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  validateCouponAsync,
  clearCouponState,
  selectCoupon,
  selectCouponLoading,
  selectCouponValid,
} from "../redux/slices/couponSlice";
import { applyCouponCode as applyCartCoupon, removeCouponCode as removeCartCoupon } from "../redux/slices/cartSlice";

export const useCoupon = () => {
  const dispatch = useDispatch();
  const coupon = useSelector(selectCoupon);
  const loading = useSelector(selectCouponLoading);
  const isValid = useSelector(selectCouponValid);

  const [inputCode, setInputCode] = useState("");

  const validate = useCallback(
    (code, cartSubtotal) => {
      if (!code) return;
      dispatch(validateCouponAsync({ code, cartSubtotal }));
    },
    [dispatch]
  );

  const apply = useCallback(
    (code) => dispatch(applyCartCoupon(code)),
    [dispatch]
  );

  const remove = useCallback(() => {
    dispatch(removeCartCoupon());
    dispatch(clearCouponState());
    setInputCode("");
  }, [dispatch]);

  const clear = useCallback(() => {
    dispatch(clearCouponState());
    setInputCode("");
  }, [dispatch]);

  return {
    coupon,
    loading,
    isValid,
    inputCode,
    setInputCode,
    validate,
    apply,
    remove,
    clear,
  };
};
