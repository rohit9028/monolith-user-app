import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { FiPlus, FiEdit2, FiToggleLeft, FiToggleRight, FiTrash2, FiUsers, FiTag, FiX, FiLoader } from "react-icons/fi";
import { formatDate, formatCurrency } from "../../utils/formatters";
import * as couponService from "../../services/coupon.service";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";

const AdminCouponsPage = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [usageModal, setUsageModal] = useState(null);
  const [usageData, setUsageData] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchCoupons = useCallback(async () => {
    try {
      setLoading(true);
      const res = await couponService.getAllCoupons();
      setCoupons(res.data.data.coupons || []);
    } catch (err) {
      toast.error("Failed to load coupons");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCoupons(); }, [fetchCoupons]);

  const handleDisable = async (id) => {
    try {
      await couponService.disableCoupon(id);
      toast.success("Coupon disabled");
      fetchCoupons();
    } catch { toast.error("Failed to disable coupon"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this coupon permanently?")) return;
    try {
      await couponService.deleteCoupon(id);
      toast.success("Coupon deleted");
      fetchCoupons();
    } catch { toast.error("Failed to delete coupon"); }
  };

  const handleViewUsage = async (id) => {
    try {
      const res = await couponService.getCouponUsage(id);
      setUsageData(res.data.data);
      setUsageModal(id);
    } catch { toast.error("Failed to load usage data"); }
  };

  return (
    <div>
      <SEO title="Coupon Management — Admin" />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Coupon Management</h1>
          <p className="text-white/40 text-sm mt-1">{coupons.length} total coupons</p>
        </div>
        <button
          id="create-coupon-btn"
          onClick={() => { setEditingCoupon(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white text-sm font-semibold"
        >
          <FiPlus size={16} />
          Create Coupon
        </button>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-white/40">Loading coupons…</div>
        ) : coupons.length === 0 ? (
          <div className="p-12 text-center">
            <FiTag size={40} className="mx-auto text-white/20 mb-3" />
            <p className="text-white/40">No coupons yet. Create your first coupon!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-white/10">
                <tr className="text-left">
                  {["Code", "Type", "Value", "Min. Order", "Expiry", "Usage", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-xs font-semibold text-white/50 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {coupons.map((coupon) => {
                  const isExpired = new Date(coupon.expiryDate) < new Date();
                  return (
                    <tr key={coupon._id} className="hover:bg-white/5 transition-colors">
                      <td className="px-5 py-4">
                        <code className="font-bold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded">
                          {coupon.code}
                        </code>
                        {coupon.description && (
                          <p className="text-xs text-white/40 mt-0.5 truncate max-w-[140px]">{coupon.description}</p>
                        )}
                      </td>
                      <td className="px-5 py-4 capitalize text-white/70">{coupon.discountType}</td>
                      <td className="px-5 py-4 font-semibold text-white">
                        {coupon.discountType === "flat"
                          ? formatCurrency(coupon.discountValue)
                          : `${coupon.discountValue}%`}
                        {coupon.maximumDiscount && (
                          <span className="text-xs text-white/40 block">Max {formatCurrency(coupon.maximumDiscount)}</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-white/70">
                        {coupon.minimumPurchase > 0 ? formatCurrency(coupon.minimumPurchase) : "—"}
                      </td>
                      <td className={`px-5 py-4 ${isExpired ? "text-red-400" : "text-white/70"}`}>
                        {formatDate(coupon.expiryDate)}
                        {isExpired && <span className="block text-xs text-red-400">Expired</span>}
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => handleViewUsage(coupon._id)}
                          className="flex items-center gap-1 text-white/60 hover:text-purple-300 transition-colors"
                        >
                          <FiUsers size={12} />
                          {coupon.usageCount}{coupon.usageLimit ? `/${coupon.usageLimit}` : ""}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`
                          text-xs font-semibold px-2.5 py-1 rounded-full
                          ${coupon.active && !isExpired
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-white/10 text-white/40 border border-white/10"
                          }
                        `}>
                          {!coupon.active ? "Disabled" : isExpired ? "Expired" : "Active"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setEditingCoupon(coupon); setIsModalOpen(true); }}
                            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all"
                            title="Edit"
                          >
                            <FiEdit2 size={13} />
                          </button>
                          {coupon.active && (
                            <button
                              onClick={() => handleDisable(coupon._id)}
                              className="p-1.5 rounded-lg text-white/50 hover:text-amber-400 hover:bg-amber-500/10 transition-all"
                              title="Disable"
                            >
                              <FiToggleLeft size={15} />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(coupon._id)}
                            className="p-1.5 rounded-lg text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all"
                            title="Delete"
                          >
                            <FiTrash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <CouponFormModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingCoupon(null); }}
        initialData={editingCoupon}
        onSuccess={fetchCoupons}
      />

      {/* Usage Modal */}
      {usageModal && usageData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setUsageModal(null)} />
          <div className="relative w-full max-w-lg bg-zinc-900 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-white">Usage: <code className="text-purple-300">{usageData.code}</code></h2>
              <button onClick={() => setUsageModal(null)} className="text-white/50 hover:text-white">
                <FiX size={18} />
              </button>
            </div>
            <div className="text-sm text-white/60 mb-4">
              Used {usageData.usageCount} times
              {usageData.usageLimit && ` (limit: ${usageData.usageLimit})`}
            </div>
            <div className="max-h-60 overflow-y-auto space-y-2">
              {usageData.usedBy?.map((u, i) => (
                <div key={i} className="flex justify-between text-sm bg-white/5 rounded-lg px-3 py-2">
                  <span className="text-white">{u.user?.name || u.user?.email || "Unknown"}</span>
                  <span className="text-white/40">{formatDate(u.usedAt)}</span>
                </div>
              ))}
              {usageData.usedBy?.length === 0 && (
                <p className="text-center text-white/40 py-4">No usage yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Coupon Form Modal ─────────────────────────────────────────────────
const CouponFormModal = ({ isOpen, onClose, initialData, onSuccess }) => {
  const isEditing = Boolean(initialData?._id);
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const discountType = watch("discountType", "flat");

  useEffect(() => {
    if (isOpen) {
      reset(initialData || {
        code: "", description: "", discountType: "flat", discountValue: "",
        minimumPurchase: 0, maximumDiscount: "", expiryDate: "", usageLimit: "",
        singleUsePerUser: false, active: true,
      });
    }
  }, [isOpen, initialData, reset]);

  if (!isOpen) return null;

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (isEditing) {
        await couponService.updateCoupon(initialData._id, data);
        toast.success("Coupon updated");
      } else {
        await couponService.createCoupon(data);
        toast.success("Coupon created");
      }
      onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to save coupon");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (err) => `w-full px-4 py-2.5 rounded-xl bg-white/5 border text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${err ? "border-red-500/60" : "border-white/20"}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 sticky top-0 bg-zinc-900 z-10">
          <h2 className="font-bold text-white text-lg">{isEditing ? "Edit Coupon" : "Create Coupon"}</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white/70"><FiX size={16} /></button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-white/60 mb-1 block">Code *</label>
            <input {...register("code", { required: "Code is required" })} placeholder="SAVE20" className={inputClass(errors.code)} style={{ textTransform: "uppercase" }} disabled={isEditing} />
            {errors.code && <p className="text-xs text-red-400 mt-1">{errors.code.message}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-white/60 mb-1 block">Description</label>
            <input {...register("description")} placeholder="20% off on orders above ₹999" className={inputClass(false)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-white/60 mb-1 block">Discount Type *</label>
              <select {...register("discountType", { required: true })} className={inputClass(false) + " appearance-none"}>
                <option value="flat" className="bg-zinc-800">Flat (₹)</option>
                <option value="percentage" className="bg-zinc-800">Percentage (%)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-white/60 mb-1 block">Discount Value *</label>
              <input type="number" step="0.01" min="0" {...register("discountValue", { required: true, min: 0.01 })} placeholder={discountType === "flat" ? "₹50" : "10"} className={inputClass(errors.discountValue)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-white/60 mb-1 block">Min. Purchase (₹)</label>
              <input type="number" min="0" {...register("minimumPurchase")} placeholder="999" className={inputClass(false)} />
            </div>
            {discountType === "percentage" && (
              <div>
                <label className="text-xs font-semibold text-white/60 mb-1 block">Max Discount (₹)</label>
                <input type="number" min="0" {...register("maximumDiscount")} placeholder="500" className={inputClass(false)} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-white/60 mb-1 block">Expiry Date *</label>
              <input type="date" {...register("expiryDate", { required: true })} className={inputClass(errors.expiryDate)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/60 mb-1 block">Usage Limit</label>
              <input type="number" min="1" {...register("usageLimit")} placeholder="Unlimited" className={inputClass(false)} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register("singleUsePerUser")} className="accent-purple-500" />
              <span className="text-sm text-white/70">Single use per user</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register("active")} defaultChecked className="accent-purple-500" />
              <span className="text-sm text-white/70">Active</span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-white/20 text-white/70 hover:text-white text-sm font-semibold">Cancel</button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <><FiLoader className="animate-spin" size={16} />Saving…</> : isEditing ? "Update Coupon" : "Create Coupon"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminCouponsPage;
