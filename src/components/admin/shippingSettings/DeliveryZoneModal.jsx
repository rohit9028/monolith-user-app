import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiMapPin, FiSave } from "react-icons/fi";
import Input from "../../ui/Input";

const DeliveryZoneModal = ({ isOpen, onClose, onSubmit, zone = null, loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isOpen) {
      if (zone) {
        reset({
          zoneName: zone.zoneName || "",
          country: zone.country || "India",
          state: zone.state || "All States",
          city: zone.city || "All Cities",
          pincodes: Array.isArray(zone.pincodes) ? zone.pincodes.join(", ") : zone.pincodes || "",
          shippingFee: zone.shippingFee ?? 0,
          estimatedDeliveryDays: zone.estimatedDeliveryDays || "2-4 Days",
          isActive: zone.isActive ?? true,
        });
      } else {
        reset({
          zoneName: "",
          country: "India",
          state: "All States",
          city: "All Cities",
          pincodes: "",
          shippingFee: 0,
          estimatedDeliveryDays: "2-4 Days",
          isActive: true,
        });
      }
    }
  }, [isOpen, zone, reset]);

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
            <FiMapPin className="text-ink" /> {zone ? "Edit Delivery Zone" : "Add Delivery Zone"}
          </h2>
          <p className="text-xs text-muted mt-1">
            Define geographical serviceability regions, custom shipping fees, and SLA days.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <Input
            label="Zone Name *"
            placeholder="e.g. Metro Express Zone"
            {...register("zoneName", { required: "Zone name is required" })}
            error={errors.zoneName?.message}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Country"
              placeholder="e.g. India"
              {...register("country")}
            />
            <Input
              label="State(s)"
              placeholder="e.g. Delhi, Maharashtra"
              {...register("state")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="City / Region"
              placeholder="e.g. Delhi, Mumbai"
              {...register("city")}
            />
            <Input
              label="Zone Shipping Fee (₹)"
              type="number"
              placeholder="e.g. 49"
              {...register("shippingFee")}
            />
          </div>

          <Input
            label="Estimated Delivery SLA"
            placeholder="e.g. 1-2 Business Days"
            {...register("estimatedDeliveryDays")}
          />

          <div>
            <label className="label-caps block mb-1.5">Serviceable Pincodes (Comma Separated)</label>
            <textarea
              rows={3}
              placeholder="e.g. 110001, 400001, 560001 (Leave empty for all pincodes in state)"
              {...register("pincodes")}
              className="input-field resize-none font-mono text-xs"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1 select-none">
            <input
              type="checkbox"
              {...register("isActive")}
              className="w-4 h-4 accent-black"
            />
            <span className="text-xs font-semibold text-ink">Enable & Activate Delivery Zone</span>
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
              <span>{loading ? "Saving Zone..." : "Save Delivery Zone"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeliveryZoneModal;
