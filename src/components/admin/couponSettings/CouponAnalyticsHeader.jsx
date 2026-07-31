import { FiTag, FiCheckCircle, FiClock, FiTrendingUp, FiShoppingBag, FiDollarSign } from "react-icons/fi";

const CouponAnalyticsHeader = ({ analytics }) => {
  if (!analytics) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 font-sans">
      <div className="bg-white border border-line p-4 space-y-1 shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted flex items-center gap-1">
          <FiTag size={12} /> Total Coupons
        </span>
        <p className="text-2xl font-bold font-display text-ink">{analytics.totalCoupons || 0}</p>
      </div>

      <div className="bg-white border border-line p-4 space-y-1 shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1">
          <FiCheckCircle size={12} /> Active Coupons
        </span>
        <p className="text-2xl font-bold font-display text-emerald-700">{analytics.activeCoupons || 0}</p>
      </div>

      <div className="bg-white border border-line p-4 space-y-1 shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1">
          <FiClock size={12} /> Expired Coupons
        </span>
        <p className="text-2xl font-bold font-display text-rose-700">{analytics.expiredCoupons || 0}</p>
      </div>

      <div className="bg-white border border-line p-4 space-y-1 shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted flex items-center gap-1">
          <FiShoppingBag size={12} /> Total Usage Count
        </span>
        <p className="text-2xl font-bold font-display text-ink">{analytics.totalUsageCount || 0}</p>
      </div>

      <div className="bg-white border border-line p-4 space-y-1 shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted flex items-center gap-1">
          <FiDollarSign size={12} /> Total Discount Given
        </span>
        <p className="text-2xl font-bold font-display text-ink">₹{(analytics.totalDiscountGiven || 0).toLocaleString()}</p>
      </div>

      <div className="bg-white border border-line p-4 space-y-1 shadow-sm">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted flex items-center gap-1">
          <FiTrendingUp size={12} /> Coupon Revenue
        </span>
        <p className="text-2xl font-bold font-display text-ink">₹{(analytics.totalRevenueGenerated || 0).toLocaleString()}</p>
      </div>
    </div>
  );
};

export default CouponAnalyticsHeader;
