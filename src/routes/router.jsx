import { createBrowserRouter } from "react-router-dom";

import PublicLayout from "../layout/PublicLayout";
import ProtectedLayout from "../layout/ProtectedLayout";
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

import HomePage from "../pages/HomePage";
import ProductListPage from "../pages/ProductListPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CartPage from "../pages/CartPage";
import WishlistPage from "../pages/WishlistPage";
import AddressPage from "../pages/AddressPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import CheckoutPage from "../pages/CheckoutPage";
import ProfilePage from "../pages/ProfilePage";
import AccountPage from "../pages/AccountPage";
import SecurityPage from "../pages/SecurityPage";
import PaymentMethodsPage from "../pages/PaymentMethodsPage";
import OrdersPage from "../pages/OrdersPage";
import OrderDetailPage from "../pages/OrderDetailPage";
import OrderConfirmationPage from "../pages/OrderConfirmationPage";
import NotificationsPage from "../pages/NotificationsPage";
import PreferencesPage from "../pages/PreferencesPage";
import PrivacyPage from "../pages/PrivacyPage";
import OrderPreferencesPage from "../pages/OrderPreferencesPage";
import RewardsPage from "../pages/RewardsPage";
import NotFoundPage from "../pages/error/NotFoundPage";
import ServerErrorPage from "../pages/error/ServerErrorPage";
import WalletPage from "../pages/WalletPage";
import GiftCardPage from "../pages/GiftCardPage";
import OrderTrackingPage from "../pages/OrderTrackingPage";
import ReturnPortalPage from "../pages/ReturnPortalPage";

import ContactUsPage from "../pages/ContactUsPage";
import ShippingReturnsPage from "../pages/ShippingReturnsPage";
import FaqsPage from "../pages/FaqsPage";
import AboutPage from "../pages/AboutPage";
import CareersPage from "../pages/CareersPage";
import PressPage from "../pages/PressPage";
import BlogListPage from "../pages/BlogListPage";
import BlogDetailsPage from "../pages/BlogDetailsPage";
import FlashSalePage from "../pages/FlashSalePage";
import ComparePage from "../pages/ComparePage";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    errorElement: <ServerErrorPage />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/products", element: <ProductListPage /> },
      { path: "/products/:id", element: <ProductDetailsPage /> },
      { path: "/wishlist", element: <WishlistPage /> },
      { path: "/cart", element: <CartPage /> },
      { path: "/contact", element: <ContactUsPage /> },
      { path: "/shipping-returns", element: <ShippingReturnsPage /> },
      { path: "/faqs", element: <FaqsPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/careers", element: <CareersPage /> },
      { path: "/press", element: <PressPage /> },
      { path: "/blogs", element: <BlogListPage /> },
      { path: "/blogs/:slug", element: <BlogDetailsPage /> },
      { path: "/flash-sale", element: <FlashSalePage /> },
      { path: "/compare", element: <ComparePage /> },
      {
        element: <GuestRoute />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
          { path: "/forgot-password", element: <ForgotPasswordPage /> },
          { path: "/reset-password/:token", element: <ResetPasswordPage /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          { path: "/checkout", element: <CheckoutPage /> },
          { path: "/account", element: <AccountPage /> },
          { path: "/profile", element: <ProfilePage /> },
          { path: "/security", element: <SecurityPage /> },
          { path: "/payment-methods", element: <PaymentMethodsPage /> },
          { path: "/orders", element: <OrdersPage /> },
          { path: "/orders/:id", element: <OrderDetailPage /> },
          { path: "/order-confirmation/:id", element: <OrderConfirmationPage /> },
          { path: "/addresses", element: <AddressPage /> },
          { path: "/notifications", element: <NotificationsPage /> },
          { path: "/preferences", element: <PreferencesPage /> },
          { path: "/privacy", element: <PrivacyPage /> },
          { path: "/order-preferences", element: <OrderPreferencesPage /> },
          { path: "/rewards", element: <RewardsPage /> },
          { path: "/wallet", element: <WalletPage /> },
          { path: "/gift-cards", element: <GiftCardPage /> },
          { path: "/tracking/:orderId", element: <OrderTrackingPage /> },
          { path: "/returns-portal", element: <ReturnPortalPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;

