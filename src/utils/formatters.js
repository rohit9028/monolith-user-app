import { CURRENCY } from "../constants";

export const formatCurrency = (amount = 0, currencyOverride = null) => {
  const value = Number(amount) || 0;
  const userCurrency = currencyOverride || localStorage.getItem("user_currency") || "INR";

  const configs = {
    INR: { locale: "en-IN", currency: "INR" },
    USD: { locale: "en-US", currency: "USD" },
    EUR: { locale: "de-DE", currency: "EUR" },
    GBP: { locale: "en-GB", currency: "GBP" },
  };

  const config = configs[userCurrency] || configs.INR;

  try {
    return new Intl.NumberFormat(config.locale, {
      style: "currency",
      currency: config.currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch (e) {
    return `₹${value.toLocaleString("en-IN")}`;
  }
};

export const formatDate = (date, options = {}) => {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...options,
  }).format(new Date(date));
};

export const getImageUrl = (image, fallback = "/placeholder-product.svg") => {
  if (!image) return fallback;
  if (typeof image === "string") return image;
  return image.url || fallback;
};

export const calcDiscountPercent = (price, discountPrice) => {
  if (!discountPrice || discountPrice <= 0 || discountPrice >= price) return 0;
  return Math.round(((price - discountPrice) / price) * 100);
};

export const truncate = (text = "", max = 80) =>
  text.length > max ? `${text.slice(0, max).trim()}…` : text;

export const classNames = (...classes) => classes.filter(Boolean).join(" ");
