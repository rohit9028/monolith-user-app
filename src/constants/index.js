export const APP_NAME = "MONOLITH";
export const APP_TAGLINE = "Objects that outlast the trend cycle.";

export const CURRENCY = {
  code: "USD",
  symbol: "$",
  locale: "en-US",
};

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_low_high", label: "Price: Low to High" },
  { value: "price_high_low", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "best_selling", label: "Best Selling" },
  { value: "alphabetical", label: "Alphabetical" },
];

export const PRODUCTS_PER_PAGE = 12;

export const RATING_OPTIONS = [4, 3, 2, 1];

export const NAV_LINKS = [
  { label: "Shop", to: "/products" },
  { label: "New Arrivals", to: "/products?sort=newest" },
  { label: "Flash Sale", to: "/flash-sale" },
  { label: "Compare", to: "/compare" },
];

export const FOOTER_LINKS = {
  Shop: [
    { label: "All Products", to: "/products" },
    { label: "New Arrivals", to: "/products?sort=newest" },
    { label: "Best Sellers", to: "/products?sort=best_selling" },
  ],
  Support: [
    { label: "Contact Us", to: "/contact" },
    { label: "Shipping & Returns", to: "/shipping-returns" },
    { label: "FAQs", to: "/faqs" },
  ],
  Company: [
    { label: "About", to: "/about" },
    { label: "Blogs", to: "/blogs" },
    { label: "Careers", to: "/careers" },
    { label: "Press", to: "/press" },
  ],
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: "monolith_token",
  USER: "monolith_user",
  CART: "monolith_cart",
  WISHLIST: "monolith_wishlist",
  RECENT_SEARCHES: "monolith_recent_searches",
  RECENTLY_VIEWED: "monolith_recently_viewed",
  THEME: "monolith_theme",
};
