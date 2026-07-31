import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import productReducer from "./slices/productSlice";
import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";
import addressReducer from "./slices/addressSlice";
import couponReducer from "./slices/couponSlice";
import uiReducer from "./slices/uiSlice";
import checkoutReducer from "./slices/checkoutSlice";
import paymentReducer from "./slices/paymentSlice";
import orderReducer from "./slices/orderSlice";
import dashboardReducer from "./slices/dashboardSlice";
import customerReducer from "./slices/customerSlice";
import reportReducer from "./slices/reportSlice";
import notificationReducer from "./slices/notificationSlice";
import reviewReducer from "./slices/reviewSlice";
import profileReducer from "./slices/profileSlice";
import securityReducer from "./slices/securitySlice";
import paymentMethodsReducer from "./slices/paymentMethodSlice";
import preferencesReducer from "./slices/preferencesSlice";
import privacyReducer from "./slices/privacySlice";
import orderPreferencesReducer from "./slices/orderPreferenceSlice";
import rewardsReducer from "./slices/rewardsSlice";
import storeSettingsReducer from "./slices/storeSettingsSlice";
import paymentSettingsReducer from "./slices/paymentSettingsSlice";
import shippingSettingsReducer from "./slices/shippingSettingsSlice";
import emailSettingsReducer from "./slices/emailSettingsSlice";
import inventorySettingsReducer from "./slices/inventorySettingsSlice";
import couponSettingsReducer from "./slices/couponSettingsSlice";
import userManagementReducer from "./slices/userManagementSlice";
import systemSettingsReducer from "./slices/systemSettingsSlice";
import cmsReducer from "./slices/cmsSlice";
import bannerReducer from "./slices/bannerSlice";
import flashSaleReducer from "./slices/flashSaleSlice";
import recommendationReducer from "./slices/recommendationSlice";
import searchReducer from "./slices/searchSlice";
import walletReducer from "./slices/walletSlice";
import giftCardReducer from "./slices/giftCardSlice";
import trackingReducer from "./slices/trackingSlice";
import returnReducer from "./slices/returnSlice";
import sellerReducer from "./slices/sellerSlice";
import analyticsReducer from "./slices/analyticsSlice";
import superAdminReducer from "./slices/superAdminSlice";
import roleReducer from "./slices/roleSlice";
import auditLogReducer from "./slices/auditLogSlice";
import systemLogReducer from "./slices/systemLogSlice";
import integrationReducer from "./slices/integrationSlice";
import featureFlagReducer from "./slices/featureFlagSlice";
import backupReducer from "./slices/backupSlice";
import compareReducer from "./slices/compareSlice";
import bundleReducer from "./slices/bundleSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    security: securityReducer,
    paymentMethods: paymentMethodsReducer,
    preferences: preferencesReducer,
    privacy: privacyReducer,
    orderPreferences: orderPreferencesReducer,
    rewards: rewardsReducer,
    storeSettings: storeSettingsReducer,
    paymentSettings: paymentSettingsReducer,
    shippingSettings: shippingSettingsReducer,
    emailSettings: emailSettingsReducer,
    inventorySettings: inventorySettingsReducer,
    couponSettings: couponSettingsReducer,
    userManagement: userManagementReducer,
    systemSettings: systemSettingsReducer,
    cms: cmsReducer,
    banners: bannerReducer,
    flashSale: flashSaleReducer,
    recommendations: recommendationReducer,
    search: searchReducer,
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    address: addressReducer,
    coupon: couponReducer,
    ui: uiReducer,
    // Week 5
    checkout: checkoutReducer,
    payment: paymentReducer,
    order: orderReducer,
    // Week 6
    dashboard: dashboardReducer,
    customer: customerReducer,
    report: reportReducer,
    notification: notificationReducer,
    // Week 7
    review: reviewReducer,
    // Module 3, 4, 5
    wallet: walletReducer,
    giftCard: giftCardReducer,
    tracking: trackingReducer,
    return: returnReducer,
    seller: sellerReducer,
    analytics: analyticsReducer,
    // Super Admin Settings
    superAdmin: superAdminReducer,
    roles: roleReducer,
    auditLog: auditLogReducer,
    systemLog: systemLogReducer,
    integrations: integrationReducer,
    featureFlags: featureFlagReducer,
    backups: backupReducer,
    compare: compareReducer,
    bundle: bundleReducer,
  },
});


export default store;

