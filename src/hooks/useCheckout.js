import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchCheckoutSummary,
  validateCheckout,
  applyCouponToCheckout,
  fetchShippingRates,
  setStep,
  nextStep,
  prevStep,
  setShippingMethod,
  setPaymentMethod,
  setCouponCode,
  clearCouponResult,
  resetCheckout,
  selectCheckoutStep,
  selectCheckoutSummary,
  selectShippingRates,
  selectSelectedShipping,
  selectPaymentMethod,
  selectCheckoutLoading,
  selectCheckoutValidating,
  selectCheckoutError,
  selectCouponCode,
  selectCouponResult,
} from "../redux/slices/checkoutSlice";

export const useCheckout = () => {
  const dispatch = useDispatch();

  const step = useSelector(selectCheckoutStep);
  const summary = useSelector(selectCheckoutSummary);
  const shippingRates = useSelector(selectShippingRates);
  const selectedShipping = useSelector(selectSelectedShipping);
  const paymentMethod = useSelector(selectPaymentMethod);
  const loading = useSelector(selectCheckoutLoading);
  const validating = useSelector(selectCheckoutValidating);
  const error = useSelector(selectCheckoutError);
  const couponCode = useSelector(selectCouponCode);
  const couponResult = useSelector(selectCouponResult);

  const loadSummary = useCallback(
    (params) => dispatch(fetchCheckoutSummary(params)).unwrap(),
    [dispatch]
  );

  const validate = useCallback(
    (data) => dispatch(validateCheckout(data)).unwrap(),
    [dispatch]
  );

  const applyCoupon = useCallback(
    (data) => dispatch(applyCouponToCheckout(data)).unwrap(),
    [dispatch]
  );

  const loadShippingRates = useCallback(
    () => dispatch(fetchShippingRates()).unwrap(),
    [dispatch]
  );

  return {
    step,
    summary,
    shippingRates,
    selectedShipping,
    paymentMethod,
    loading,
    validating,
    error,
    couponCode,
    couponResult,
    loadSummary,
    validate,
    applyCoupon,
    loadShippingRates,
    goToStep: (s) => dispatch(setStep(s)),
    goNext: () => dispatch(nextStep()),
    goBack: () => dispatch(prevStep()),
    changeShipping: (m) => dispatch(setShippingMethod(m)),
    changePayment: (m) => dispatch(setPaymentMethod(m)),
    updateCouponCode: (c) => dispatch(setCouponCode(c)),
    removeCoupon: () => dispatch(clearCouponResult()),
    reset: () => dispatch(resetCheckout()),
  };
};
