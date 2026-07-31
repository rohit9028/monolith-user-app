export const ProductCardSkeleton = () => (
  <div className="flex flex-col gap-3">
    <div className="skeleton aspect-[3/4] w-full" style={{ borderRadius: "16px" }} />
    <div className="skeleton h-3 w-1/2" />
    <div className="skeleton h-4 w-3/4" />
    <div className="skeleton h-4 w-1/4" />
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export const ProductDetailsSkeleton = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
    <div className="space-y-4">
      <div className="skeleton aspect-square w-full" style={{ borderRadius: "16px" }} />
      <div className="flex gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-20 w-20" style={{ borderRadius: "10px" }} />
        ))}
      </div>
    </div>
    <div className="space-y-4">
      <div className="skeleton h-4 w-1/4" />
      <div className="skeleton h-8 w-3/4" />
      <div className="skeleton h-5 w-1/3" />
      <div className="skeleton h-24 w-full" style={{ borderRadius: "10px" }} />
      <div className="skeleton h-12 w-full" style={{ borderRadius: "10px" }} />
      <div className="skeleton h-12 w-2/3" style={{ borderRadius: "10px" }} />
    </div>
  </div>
);

export const HomeSkeleton = () => (
  <div className="space-y-16">
    <div className="skeleton h-[70vh] w-full" />
    <div className="container-app">
      <ProductGridSkeleton count={4} />
    </div>
  </div>
);

export const ReviewSkeleton = () => (
  <div className="p-4 space-y-3" style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px" }}>
    <div className="flex justify-between items-center">
      <div className="flex gap-2 items-center">
        <div className="skeleton h-8 w-8 rounded-full" />
        <div className="space-y-1">
          <div className="skeleton h-3 w-20" />
          <div className="skeleton h-2 w-16" />
        </div>
      </div>
      <div className="skeleton h-3 w-16" />
    </div>
    <div className="skeleton h-4 w-1/3" />
    <div className="skeleton h-12 w-full" style={{ borderRadius: "8px" }} />
  </div>
);

export const OrderSkeleton = () => (
  <div className="p-4 space-y-4" style={{ border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px" }}>
    <div className="flex justify-between">
      <div className="skeleton h-4 w-24" />
      <div className="skeleton h-4 w-16" />
    </div>
    <div className="flex gap-4">
      <div className="skeleton h-16 w-16" style={{ borderRadius: "10px" }} />
      <div className="space-y-2 flex-1">
        <div className="skeleton h-3 w-1/2" />
        <div className="skeleton h-2.5 w-1/4" />
      </div>
    </div>
  </div>
);
