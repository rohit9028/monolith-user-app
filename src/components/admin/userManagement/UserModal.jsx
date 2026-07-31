import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiUser, FiSave } from "react-icons/fi";
import Input from "../../ui/Input";

const UserModal = ({ isOpen, onClose, onSubmit, user = null, roles = [], loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isOpen && user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        role: user.role || "customer",
        isBlocked: user.isBlocked ?? false,
        isDeactivated: user.isDeactivated ?? false,
      });
    }
  }, [isOpen, user, reset]);

  if (!isOpen || !user) return null;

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
            <FiUser className="text-ink" /> Edit Account & Assign Role: {user.name}
          </h2>
          <p className="text-xs text-muted mt-1">
            Update account contact information, assign RBAC system roles, or suspend access.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <Input
            label="Full Name *"
            placeholder="e.g. Rohit Singh"
            {...register("name", { required: "Name is required" })}
            error={errors.name?.message}
          />

          <Input
            label="Email Address *"
            type="email"
            placeholder="e.g. rohit@monolith.com"
            {...register("email", { required: "Email is required" })}
            error={errors.email?.message}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Contact Phone"
              placeholder="e.g. +91 9876543210"
              {...register("phone")}
            />

            <div>
              <label className="label-caps block mb-1.5">Assigned System Role *</label>
              <select {...register("role")} className="input-field">
                <option value="superadmin">Super Admin</option>
                <option value="admin">Admin</option>
                <option value="manager">Store Manager</option>
                <option value="inventory_manager">Inventory Manager</option>
                <option value="order_manager">Order Manager</option>
                <option value="support">Customer Support</option>
                <option value="marketing">Marketing Manager</option>
                <option value="customer">Customer</option>
                {roles
                  .filter((r) => !r.isSystemRole)
                  .map((r) => (
                    <option key={r.roleKey} value={r.roleKey}>
                      {r.roleName} (Custom)
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("isBlocked")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-rose-700">Block Account Access</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                {...register("isDeactivated")}
                className="w-4 h-4 accent-black"
              />
              <span className="text-xs font-semibold text-amber-700">Deactivate / Suspend</span>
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
              <span>{loading ? "Saving..." : "Save User Changes"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
