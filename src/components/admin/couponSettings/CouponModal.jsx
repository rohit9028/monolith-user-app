import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiTag, FiSave, FiRefreshCw } from "react-icons/fi";
import Input from "../../ui/Input";

const CouponModal = ({ isOpen, onClose, onSubmit, coupon = null, loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isOpen) {
      if (coupon) {
        reset({
          code: coupon.code || "",
          description: coupon.description || "",
          discountType: coupon.discountType || "percentage",
          discountValue: coupon.discountValue ?? 10,
          minimumPurchase: coupon.minimumPurchase ?? 0,
          maximumDiscount: coupon.maximumDiscount ?? "",
          startDate: coupon.startDate ? new Date(coupon.startDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
          expiryDate: coupon.expiryDate ? new Date(coupon.expiryDate).toISOString().split("T")[0] : "",
          usageLimit: coupon.usageLimit ?? "",
          perUserLimit: coupon.perUserLimit ?? 1,
          firstOrderOnly: coupon.firstOrderOnly ?? false,
          newUsersOnly: coupon.newUsersOnly ?? false,
          premiumOnly: coupon.premiumOnly ?? false,
          active: coupon.active ?? true,
        });
      } else {
        const nextMonth = new Date();
        nextMonth.setDate(nextMonth.getDate() + 30);
        reset({
          code: "",
          description: "",
          discountType: "percentage",
          discountValue: 15,
          minimumPurchase: 499,
          maximumDiscount: 500,
          startDate: new Date().toISOString().split("T")[0],
          expiryDate: nextMonth.toISOString().split("T")[0],
          usageLimit: 500,
          perUserLimit: 1,
          firstOrderOnly: false,
          newUsersOnly: false,
          premiumOnly: false,
          active: true,
        });
      }
    }
  }, [isOpen, coupon, reset]);

  if (!isOpen) return null;

  const generateRandomCode = () => {
    const prefixes = ["SAVE", "FLASH", "MEGA", "PROMO", "SPECIAL"];
    const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const randomNumber = Math.floor(100 + Math.random() * 900);
    setValue("code", `${randomPrefix}${randomNumber}`, { shouldDirty: true });
  };

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-white border border-ink max-w-2xl w-full p-6 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
        >
          <FiX size={18} />
        </button>

        <div>
          <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2 tracking-tight">
            <FiTag className="text-ink" /> {coupon ? "Edit Coupon Code" : "Create New Coupon Code"}
          </h2>
          <p className="text-xs text-muted mt-1">
            Set discount value, minimum order rules, expiry dates, and usage limits.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 relative">
              <Input
                label="Coupon Code *"
                placeholder="e.g. SAVE20 or WELCOME50"
                {...register("code", { required: "Coupon code is required" })}
                error={errors.code?.message}
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={generateRandomCode}
                className="btn-outline text-xs py-3 px-3 w-full flex items-center justify-center gap-1.5"
              >
                <FiRefreshCw size={13} /> Auto Generate
              </button>
            </div>
          </div>

          <div>
            <label className="label-caps block mb-1.5">Description / Promotional Headline</label>
            <input
              type="text"
              placeholder="e.g. Get 20% OFF on all orders above ₹999"
              {...register("description")}
              className="input-field"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="label-caps block mb-1.5">Discount Type</label>
              <select {...register("discountType")} className="input-field">
                <option value="percentage">Percentage OFF (%)</option>
                <option value="flat">Flat Amount (₹)</option>
                <option value="free_shipping">Free Shipping</option>
                <option value="bogo">Buy One Get One (BOGO)</option>
                <option value="cashback">Cashback Offer</option>
              </select>
            </div>

            <Input
              label="Discount Value *"
              type="number"
              placeholder="e.g. 20 for 20%"
              {...register("discountValue", { required: "Discount value is required" })}
              error={errors.discountValue?.message}
            />

            <Input
              label="Min Order Amount (₹)"
              type="number"
              placeholder="e.g. 499"
              {...register("minimumPurchase")}
              error={errors.minimumPurchase?.message}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              label="Max Discount Cap (₹)"
              type="number"
              placeholder="e.g. 500 (optional)"
              {...register("maximumDiscount")}
            />

            <Input
              label="Total Usage Limit"
              type="number"
              placeholder="e.g. 500 (optional)"
              {...register("usageLimit")}
            />

            <Input
              label="Per User Usage Limit"
              type="number"
              placeholder="e.g. 1"
              {...register("perUserLimit")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Start Date *"
              type="date"
              {...register("startDate", { required: "Start date is required" })}
            />

            <Input
              label="Expiry Date *"
              type="date"
              {...register("expiryDate", { required: "Expiry date is required" })}
              error={errors.expiryDate?.message}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("firstOrderOnly")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-ink">First Order Only</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("newUsersOnly")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-ink">New Users Only</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("active")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-ink">Active Coupon</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-line">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline text-xs py-2 px-4"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-xs py-2 px-5"
            >
              <FiSave size={14} />
              <span>{loading ? "Saving..." : "Save Coupon"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CouponModal;
