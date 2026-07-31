import { useCallback, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchAddresses,
  addAddressAsync,
  updateAddressAsync,
  deleteAddressAsync,
  setDefaultAddressAsync,
  selectAddress,
  selectAddresses,
  selectDefaultAddress,
  selectSelectedAddress,
  selectAddressLoading,
  selectAddressActionLoading,
} from "../redux/slices/addressSlice";

export const useAddress = (autoLoad = false) => {
  const dispatch = useDispatch();

  const addresses = useSelector(selectAddresses);
  const defaultAddress = useSelector(selectDefaultAddress);
  const selectedAddress = useSelector(selectSelectedAddress);
  const loading = useSelector(selectAddressLoading);
  const actionLoading = useSelector(selectAddressActionLoading);

  useEffect(() => {
    if (autoLoad && addresses.length === 0) {
      dispatch(fetchAddresses());
    }
  }, [autoLoad, dispatch, addresses.length]);

  const load = useCallback(() => dispatch(fetchAddresses()), [dispatch]);

  const add = useCallback(
    (data) => dispatch(addAddressAsync(data)).unwrap(),
    [dispatch]
  );

  const update = useCallback(
    (id, data) => dispatch(updateAddressAsync({ id, data })).unwrap(),
    [dispatch]
  );

  const remove = useCallback(
    (id) => dispatch(deleteAddressAsync(id)).unwrap(),
    [dispatch]
  );

  const setDefault = useCallback(
    (id) => dispatch(setDefaultAddressAsync(id)),
    [dispatch]
  );

  const select = useCallback(
    (id) => dispatch(selectAddress(id)),
    [dispatch]
  );

  return {
    addresses,
    defaultAddress,
    selectedAddress,
    loading,
    actionLoading,
    load,
    add,
    update,
    remove,
    setDefault,
    select,
  };
};
