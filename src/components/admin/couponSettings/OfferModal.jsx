import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiZap, FiSave } from "react-icons/fi";
import Input from "../../ui/Input";

const OfferModal = ({ isOpen, onClose, onSubmit, offer = null, loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isOpen) {
      if (offer) {
        reset({
          title: offer.title || "",
          subtitle: offer.subtitle || "",
          offerType: offer.offerType || "FLASH_SALE",
          discountPercentage: offer.discountPercentage ?? 50,
          bannerUrl: offer.bannerUrl || "",
          startDate: offer.startDate ? new Date(offer.startDate).toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
          endDate: offer.endDate ? new Date(offer.endDate).toISOString().split("T")[0] : "",
          isActive: offer.isActive ?? true,
        });
      } else {
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        reset({
          title: "",
          subtitle: "",
          offerType: "FLASH_SALE",
          discountPercentage: 50,
          bannerUrl: "",
          startDate: new Date().toISOString().split("T")[0],
          endDate: nextWeek.toISOString().split("T")[0],
          isActive: true,
        });
      }
    }
  }, [isOpen, offer, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-white border border-ink max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
        >
          <FiX size={18} />
        </button>

        <div>
          <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2 tracking-tight">
            <FiZap className="text-ink" /> {offer ? "Edit Promotional Offer" : "Create Promotional Offer Campaign"}
          </h2>
          <p className="text-xs text-muted mt-1">
            Configure flash sales, festival campaigns, and limited-time offer banners.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <Input
            label="Offer Campaign Title *"
            placeholder="e.g. Mega Midnight Flash Sale"
            {...register("title", { required: "Offer title is required" })}
            error={errors.title?.message}
          />

          <Input
            label="Subtitle / Headline"
            placeholder="e.g. Up to 70% OFF on Top Electronics"
            {...register("subtitle")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label-caps block mb-1.5">Offer Category</label>
              <select {...register("offerType")} className="input-field">
                <option value="FLASH_SALE">Flash Sale</option>
                <option value="FESTIVAL_SALE">Festival Sale</option>
                <option value="WEEKEND_SALE">Weekend Sale</option>
                <option value="HAPPY_HOUR">Happy Hour</option>
                <option value="DAILY_DEAL">Daily Deal</option>
                <option value="LIMITED_TIME">Limited Time</option>
              </select>
            </div>

            <Input
              label="Discount Percentage (%) *"
              type="number"
              min={1}
              max={100}
              placeholder="e.g. 50"
              {...register("discountPercentage", { required: "Discount percentage is required" })}
              error={errors.discountPercentage?.message}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Start Date"
              type="date"
              {...register("startDate")}
            />

            <Input
              label="End Date *"
              type="date"
              {...register("endDate", { required: "End date is required" })}
              error={errors.endDate?.message}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1 select-none">
            <input
              type="checkbox"
              {...register("isActive")}
              className="w-4 h-4 accent-black"
            />
            <span className="text-xs font-semibold text-ink">Active Offer Campaign</span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-line">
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
              <span>{loading ? "Saving..." : "Save Offer"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OfferModal;
