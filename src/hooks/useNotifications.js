import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  deleteNotificationAsync,
  clearAllNotificationsAsync,
  selectNotifications,
  selectUnreadNotificationsCount,
  selectNotificationPagination,
  selectNotificationLoading,
} from "../redux/slices/notificationSlice";

export const useNotifications = () => {
  const dispatch = useDispatch();

  const notifications = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadNotificationsCount);
  const pagination = useSelector(selectNotificationPagination);
  const loading = useSelector(selectNotificationLoading);

  const getNotifications = useCallback(
    (params = {}) => {
      return dispatch(fetchNotifications(params));
    },
    [dispatch]
  );

  const markRead = useCallback(
    (id) => {
      return dispatch(markNotificationRead(id));
    },
    [dispatch]
  );

  const markAllRead = useCallback(() => {
    return dispatch(markAllNotificationsRead());
  }, [dispatch]);

  const deleteNotification = useCallback(
    (id) => {
      return dispatch(deleteNotificationAsync(id));
    },
    [dispatch]
  );

  const clearAll = useCallback(() => {
    return dispatch(clearAllNotificationsAsync());
  }, [dispatch]);

  return {
    notifications,
    unreadCount,
    pagination,
    loading,
    getNotifications,
    markRead,
    markAllRead,
    deleteNotification,
    clearAll,
  };
};

export default useNotifications;
