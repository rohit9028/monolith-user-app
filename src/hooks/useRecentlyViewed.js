import { useCallback, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../constants";

const MAX_ITEMS = 8;

export const useRecentlyViewed = () => {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.RECENTLY_VIEWED);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const addItem = useCallback((product) => {
    setItems((prev) => {
      const filtered = prev.filter((p) => p._id !== product._id);
      const updated = [product, ...filtered].slice(0, MAX_ITEMS);
      localStorage.setItem(LOCAL_STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { items, addItem };
};
