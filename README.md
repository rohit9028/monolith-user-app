# Monolith — Week 3 Frontend

Production-style React storefront built for Week 3, wired to the Week 1–2
Express/MongoDB backend in `../server`.

## Stack

React 19 (Vite) · React Router v7 · Redux Toolkit · Axios · Tailwind CSS v4 ·
React Hook Form · React Hot Toast · React Icons · Framer Motion · Swiper ·
React Helmet Async

## Getting Started

```bash
cd client
npm install
cp .env.example .env   # point VITE_API_BASE_URL at your running backend
npm run dev
```

The app expects the Week 1–2 backend running at `http://localhost:5000/api`
by default (see `.env`). Start it with:

```bash
cd ../server
npm install
npm run dev
```

## Folder Structure

```
src/
  assets/        static images
  components/
    ui/          Button, Input, Modal, Drawer, Dropdown, Badge, Loader,
                  Skeletons, Pagination, Rating, Breadcrumb, SearchBox, FilterPanel
    product/      ProductCard, ImageGallery, QuickViewModal, ReviewsSection, ProductRow
    common/       SEO, EmptyState, ApiError, PageTransition
  layout/         Navbar, Footer, AnnouncementBar, CartDrawer,
                  PublicLayout, ProtectedLayout, AdminLayout, AdminSidebar
  pages/          HomePage, ProductListPage, ProductDetailsPage, CartPage,
                  WishlistPage, CheckoutPage, ProfilePage, OrdersPage,
                  NotFoundPage, ServerErrorPage, auth/, admin/, home/ (sections)
  redux/          store.js + slices: authSlice, productSlice, cartSlice,
                  wishlistSlice, uiSlice
  hooks/          useAuth, useProducts, useWishlist, useCart, usePagination,
                  useDebounce, useRecentlyViewed, useClickOutside
  services/       api.js (axios instance + interceptors), auth.service.js,
                  product.service.js
  routes/         router.jsx, ProtectedRoute, AdminRoute, GuestRoute
  utils/          formatters.js, validators.js
  constants/      index.js
```

## What's wired to the real backend

- `GET /products`, `GET /products/:id`, `GET /products/featured`,
  `GET /products/best-selling`, `GET /categories`, `GET /brands`
- `POST /auth/login`, `POST /auth/register`, `POST /auth/logout`,
  `GET /auth/profile`, `PUT /auth/update-profile`
- `GET /products/dashboard/stats` (admin dashboard cards)

Cart and Wishlist are client-side (localStorage) since the backend doesn't
expose cart/order endpoints yet — swap `redux/slices/cartSlice.js` for
API calls once those routes exist. The Checkout page simulates order
placement for the same reason; `pages/OrdersPage.jsx` has a comment marking
exactly where to wire `GET /orders` in.

## Notes

- JWT is stored in `localStorage` and attached via an Axios request
  interceptor; a response interceptor is scaffolded for silent refresh via
  `POST /auth/refresh-token` (add that route server-side to activate it —
  right now it fails gracefully and logs the user out on a 401).
- Theming/design tokens live in `src/index.css` (`@theme` block) — swap
  `--color-accent` etc. to reskin instantly.
