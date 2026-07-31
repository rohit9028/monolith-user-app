import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import router from "./routes/router";
import OfflinePage from "./pages/error/OfflinePage";
import { applyThemeToDOM } from "./redux/slices/uiSlice";
import { fetchStoreSettings, selectStoreSettings } from "./redux/slices/storeSettingsSlice";

function App() {
  const dispatch = useDispatch();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const theme = useSelector((state) => state.ui.theme);
  const settings = useSelector(selectStoreSettings);

  // Dispatch initial store settings fetch on mount
  useEffect(() => {
    dispatch(fetchStoreSettings());
  }, [dispatch]);

  // Real-time dynamic Favicon update (Supports PNG, SVG, ICO, WebP & Cloudinary URLs)
  useEffect(() => {
    const faviconUrl = settings?.favicon?.url;
    if (faviconUrl && faviconUrl.trim()) {
      const cleanUrl = faviconUrl.trim();
      const cacheBustUrl = `${cleanUrl}${cleanUrl.includes("?") ? "&" : "?"}v=${Date.now()}`;

      // Remove existing icon nodes
      const existingIcons = document.querySelectorAll("link[rel*='icon']");
      existingIcons.forEach((node) => node.remove());

      // Create new universal icon link
      const linkIcon = document.createElement("link");
      linkIcon.rel = "icon";
      linkIcon.href = cacheBustUrl;

      // Infer mime-type if possible
      if (cleanUrl.endsWith(".svg")) linkIcon.type = "image/svg+xml";
      else if (cleanUrl.endsWith(".png")) linkIcon.type = "image/png";
      else if (cleanUrl.endsWith(".webp")) linkIcon.type = "image/webp";

      document.head.appendChild(linkIcon);

      const linkShortcut = document.createElement("link");
      linkShortcut.rel = "shortcut icon";
      linkShortcut.href = cacheBustUrl;
      document.head.appendChild(linkShortcut);
    } else {
      const existingIcons = document.querySelectorAll("link[rel*='icon']");
      if (existingIcons.length > 0) {
        existingIcons.forEach((node) => {
          node.href = "/favicon.svg";
        });
      }
    }
  }, [settings?.favicon?.url]);

  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOnline) {
    return <OfflinePage />;
  }

  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: theme === "dark" ? "rgba(18, 18, 42, 0.95)" : "#ffffff",
            backdropFilter: "blur(20px)",
            color: theme === "dark" ? "#e2e8f0" : "#0f172a",
            fontSize: "14px",
            borderRadius: "12px",
            border: theme === "dark" ? "1px solid rgba(139, 92, 246, 0.25)" : "1px solid #e2e8f0",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          },
          success: {
            iconTheme: { primary: "#8b5cf6", secondary: "#ffffff" },
          },
          error: {
            iconTheme: { primary: "#f87171", secondary: "#ffffff" },
          },
        }}
      />
    </>
  );
}

export default App;
