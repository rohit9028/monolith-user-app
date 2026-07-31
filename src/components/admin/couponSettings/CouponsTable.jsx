import { useState } from "react";
import { FiTag, FiPlus, FiEdit2, FiTrash2, FiSearch, FiToggleLeft, FiToggleRight } from "react-icons/fi";

const CouponsTable = ({ coupons = [], onAddCoupon, onEditCoupon, onDeleteCoupon, onToggleStatus }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCoupons = coupons.filter(
    (c) =>
      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.description && c.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiTag className="text-ink" /> Discount Coupons & Promo Codes
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Manage promotional coupon codes, expiry dates, usage limits, and redemption statistics.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddCoupon}
          className="btn-primary text-xs py-2 px-4 shrink-0"
        >
          <FiPlus size={14} /> Create Coupon Code
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
        <input
          type="text"
          placeholder="Search by coupon code or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-9 py-2 text-xs"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-line">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-paper border-b border-line text-ink font-bold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4">Coupon Code</th>
              <th className="py-3 px-4">Discount</th>
              <th className="py-3 px-4">Min Order</th>
              <th className="py-3 px-4">Usage (Used / Limit)</th>
              <th className="py-3 px-4">Total Discount</th>
              <th className="py-3 px-4">Expiry Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredCoupons.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-muted">
                  No coupon codes found.
                </td>
              </tr>
            ) : (
              filteredCoupons.map((c) => {
                const isExpired = new Date(c.expiryDate) < new Date();
                return (
                  <tr key={c._id} className="hover:bg-paper/60 transition-colors">
                    <td className="py-3 px-4 font-bold font-mono text-ink">
                      <span className="bg-paper border border-line px-2 py-1 text-ink">{c.code}</span>
                      {c.firstOrderOnly && (
                        <span className="ml-1 text-[9px] bg-sky-50 text-sky-700 border border-sky-200 px-1 py-0.5 uppercase">First Order</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-bold text-ink">
                      {c.discountType === "percentage"
                        ? `${c.discountValue}% OFF`
                        : c.discountType === "flat"
                        ? `₹${c.discountValue} Flat`
                        : c.discountType === "free_shipping"
                        ? "Free Shipping"
                        : c.discountType === "bogo"
                        ? "BOGO Deal"
                        : `₹${c.discountValue} Cashback`}
                    </td>
                    <td className="py-3 px-4 text-ink font-mono">₹{c.minimumPurchase || 0}</td>
                    <td className="py-3 px-4 text-ink font-mono">
                      {c.usageCount || 0} / {c.usageLimit ? c.usageLimit : "∞"}
                    </td>
                    <td className="py-3 px-4 text-ink font-mono font-bold">₹{(c.totalDiscountGiven || 0).toLocaleString()}</td>
                    <td className="py-3 px-4 font-mono text-muted">
                      {new Date(c.expiryDate).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(c._id)}
                        className="inline-flex items-center gap-1 focus:outline-none"
                      >
                        {c.active && !isExpired ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 text-[10px] font-bold uppercase">
                            <FiToggleRight size={14} /> Active
                          </span>
                        ) : isExpired ? (
                          <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 border border-rose-300 px-2 py-0.5 text-[10px] font-bold uppercase">
                            Expired
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-slate-600 bg-slate-100 border border-slate-300 px-2 py-0.5 text-[10px] font-bold uppercase">
                            <FiToggleLeft size={14} /> Disabled
                          </span>
                        )}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEditCoupon(c)}
                          className="p-1.5 border border-line hover:border-ink transition-colors text-ink"
                          title="Edit Coupon"
                        >
                          <FiEdit2 size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCoupon(c._id)}
                          className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Coupon"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CouponsTable;
