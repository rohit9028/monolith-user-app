import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiHome, FiSave } from "react-icons/fi";
import Input from "../../ui/Input";

const WarehouseModal = ({ isOpen, onClose, onSubmit, warehouse = null, loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isOpen) {
      if (warehouse) {
        reset({
          warehouseName: warehouse.warehouseName || "",
          warehouseCode: warehouse.warehouseCode || "",
          address: warehouse.address || "",
          city: warehouse.city || "New Delhi",
          state: warehouse.state || "Delhi",
          pincode: warehouse.pincode || "110001",
          contactPhone: warehouse.contactPhone || "",
          priority: warehouse.priority ?? 1,
          isDefault: warehouse.isDefault ?? false,
          isActive: warehouse.isActive ?? true,
        });
      } else {
        reset({
          warehouseName: "",
          warehouseCode: "",
          address: "",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110001",
          contactPhone: "+91 9876543210",
          priority: 1,
          isDefault: false,
          isActive: true,
        });
      }
    }
  }, [isOpen, warehouse, reset]);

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
            <FiHome className="text-ink" /> {warehouse ? "Edit Fulfillment Warehouse" : "Add Fulfillment Warehouse"}
          </h2>
          <p className="text-xs text-muted mt-1">
            Configure warehouse location, allocation priority, and contact info.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <Input
                label="Warehouse Name *"
                placeholder="e.g. Central Fulfillment Hub"
                {...register("warehouseName", { required: "Warehouse name is required" })}
                error={errors.warehouseName?.message}
              />
            </div>

            <Input
              label="Code (SKU Tag) *"
              placeholder="e.g. WH-DEL-01"
              {...register("warehouseCode", { required: "Code is required" })}
              error={errors.warehouseCode?.message}
            />
          </div>

          <div>
            <label className="label-caps block mb-1.5">Full Physical Address *</label>
            <textarea
              rows={2}
              placeholder="Building, Plot, Industrial Area..."
              {...register("address", { required: "Address is required" })}
              className="input-field resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              label="City"
              placeholder="e.g. New Delhi"
              {...register("city")}
            />
            <Input
              label="State"
              placeholder="e.g. Delhi"
              {...register("state")}
            />
            <Input
              label="Pincode"
              placeholder="e.g. 110001"
              {...register("pincode")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Contact Phone"
              placeholder="e.g. +91 9876543210"
              {...register("contactPhone")}
            />
            <Input
              label="Fulfillment Priority (1 = Highest)"
              type="number"
              min={1}
              placeholder="e.g. 1"
              {...register("priority")}
            />
          </div>

          <div className="flex items-center gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("isDefault")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-ink">Set as Default Primary Warehouse</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("isActive")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-ink">Active</span>
            </label>
          </div>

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
              <span>{loading ? "Saving..." : "Save Warehouse"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WarehouseModal;
