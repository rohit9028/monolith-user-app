import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { io } from "socket.io-client";
import {
  addNotification,
  markSingleReadOptimistic,
  markAllReadOptimistic,
  deleteNotificationOptimistic,
} from "../redux/slices/notificationSlice";
import toast from "react-hot-toast";

let socketInstance = null;
let socketToken = null;

const createSocket = (token) => {
  const socketUrl = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace("/api", "")
    : "http://localhost:5000";

  const socket = io(socketUrl, {
    auth: { token },
    transports: ["websocket"],
  });

  socket.on("connect", () => {
    console.log("🔌 Live WebSocket channel established.");
  });

  socket.on("disconnect", () => {
    console.log("🔌 WebSocket channel disconnected.");
  });

  socket.on("notification:new", (notification) => {
    console.log("⚡ Received real-time notification:", notification);
  });

  socket.on("notification:read", (data) => {
    console.log("⚡ Received notification status update:", data);
  });

  socket.on("notification:readAll", () => {
    console.log("⚡ Received notification bulk read event");
  });

  socket.on("notification:delete", (data) => {
    console.log("⚡ Received notification delete event:", data);
  });

  return socket;
};

export const useSocket = (token, handlers = {}) => {
  const dispatch = useDispatch();
  const handlersRef = useRef(handlers);
  const listenerRefs = useRef({});

  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    if (!token) return;

    if (!socketInstance || socketToken !== token) {
      if (socketInstance) {
        socketInstance.disconnect();
      }
      socketInstance = createSocket(token);
      socketToken = token;

      socketInstance.on("notification:new", (notification) => {
        dispatch(addNotification(notification));
        toast(notification.title, {
          icon: "🔔",
          duration: 4000,
        });
      });

      socketInstance.on("notification:read", (data) => {
        dispatch(markSingleReadOptimistic(data));
      });

      socketInstance.on("notification:readAll", () => {
        dispatch(markAllReadOptimistic());
      });

      socketInstance.on("notification:delete", (data) => {
        dispatch(deleteNotificationOptimistic(data));
      });
    }

    const socket = socketInstance;

    Object.entries(handlersRef.current).forEach(([event, handler]) => {
      if (typeof handler !== "function") return;
      const listener = (...args) => {
        const currentHandler = handlersRef.current[event];
        if (typeof currentHandler === "function") {
          currentHandler(...args);
        }
      };
      listenerRefs.current[event] = listener;
      socket.on(event, listener);
    });

    return () => {
      Object.entries(listenerRefs.current).forEach(([event, listener]) => {
        socket.off(event, listener);
      });
      listenerRefs.current = {};
    };
  }, [token, dispatch]);

  return socketInstance;
};

export default useSocket;
