import { memo } from "react";

// ─── Cart Item Skeleton ────────────────────────────────────────────────
export const CartItemSkeleton = memo(() => (
  <div className="flex gap-4 py-6 border-b border-white/10 animate-pulse">
    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white/10 shrink-0" />
    <div className="flex-1 space-y-3">
      <div className="h-3 bg-white/10 rounded w-20" />
      <div className="h-4 bg-white/10 rounded w-3/4" />
      <div className="h-3 bg-white/10 rounded w-1/2" />
      <div className="h-4 bg-white/10 rounded w-24" />
      <div className="flex gap-3 pt-2">
        <div className="h-9 bg-white/10 rounded-lg w-28" />
        <div className="h-9 bg-white/10 rounded-lg w-20" />
      </div>
    </div>
  </div>
));

// ─── Cart Page Skeleton ────────────────────────────────────────────────
export const CartPageSkeleton = memo(() => (
  <div className="animate-pulse">
    <div className="h-7 bg-white/10 rounded w-48 mb-8" />
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
      <div>
        {[1, 2, 3].map((i) => <CartItemSkeleton key={i} />)}
      </div>
      <div className="bg-white/5 rounded-2xl p-6 h-80 space-y-4">
        <div className="h-5 bg-white/10 rounded w-40" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex justify-between">
            <div className="h-3 bg-white/10 rounded w-24" />
            <div className="h-3 bg-white/10 rounded w-16" />
          </div>
        ))}
        <div className="h-12 bg-white/10 rounded-xl mt-4" />
      </div>
    </div>
  </div>
));

// ─── Wishlist Card Skeleton ────────────────────────────────────────────
export const WishlistCardSkeleton = memo(() => (
  <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden animate-pulse">
    <div className="aspect-square bg-white/10" />
    <div className="p-4 space-y-3">
      <div className="h-2.5 bg-white/10 rounded w-16" />
      <div className="h-4 bg-white/10 rounded w-full" />
      <div className="h-3 bg-white/10 rounded w-3/4" />
      <div className="h-5 bg-white/10 rounded w-20" />
      <div className="h-10 bg-white/10 rounded-xl" />
    </div>
  </div>
));

// ─── Address Card Skeleton ─────────────────────────────────────────────
export const AddressCardSkeleton = memo(() => (
  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 animate-pulse space-y-3">
    <div className="flex justify-between">
      <div className="h-5 bg-white/10 rounded-full w-20" />
      <div className="h-5 bg-white/10 rounded-full w-16" />
    </div>
    <div className="h-4 bg-white/10 rounded w-40" />
    <div className="h-3 bg-white/10 rounded w-24" />
    <div className="h-3 bg-white/10 rounded w-full" />
    <div className="h-3 bg-white/10 rounded w-3/4" />
    <div className="h-3 bg-white/10 rounded w-1/2" />
    <div className="flex gap-2 mt-4">
      <div className="h-8 bg-white/10 rounded-lg flex-1" />
      <div className="h-8 bg-white/10 rounded-lg w-16" />
      <div className="h-8 bg-white/10 rounded-lg w-16" />
    </div>
  </div>
));

// ─── Generic Loader ────────────────────────────────────────────────────
export const SpinnerLoader = memo(({ size = 24, className = "" }) => (
  <div
    className={`animate-spin rounded-full border-2 border-white/20 border-t-purple-500 ${className}`}
    style={{ width: size, height: size }}
  />
));

CartItemSkeleton.displayName = "CartItemSkeleton";
CartPageSkeleton.displayName = "CartPageSkeleton";
WishlistCardSkeleton.displayName = "WishlistCardSkeleton";
AddressCardSkeleton.displayName = "AddressCardSkeleton";
SpinnerLoader.displayName = "SpinnerLoader";
