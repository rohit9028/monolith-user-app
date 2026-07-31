import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiShield, FiSave } from "react-icons/fi";
import Input from "../../ui/Input";

const RoleModal = ({ isOpen, onClose, onSubmit, role = null, loading = false }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (isOpen) {
      if (role) {
        reset({
          roleName: role.roleName || "",
          roleKey: role.roleKey || "",
          description: role.description || "",
        });
      } else {
        reset({
          roleName: "",
          roleKey: "",
          description: "",
        });
      }
    }
  }, [isOpen, role, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-white border border-ink max-w-md w-full p-6 space-y-5 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
        >
          <FiX size={18} />
        </button>

        <div>
          <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2 tracking-tight">
            <FiShield className="text-ink" /> {role ? "Edit Custom Role" : "Create Custom Role"}
          </h2>
          <p className="text-xs text-muted mt-1">
            Define role title, identifier key, and access privileges.
          </p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <Input
            label="Role Display Name *"
            placeholder="e.g. Inventory Manager"
            {...register("roleName", { required: "Role name is required" })}
            error={errors.roleName?.message}
          />

          <Input
            label="Role Identifier Key *"
            placeholder="e.g. inventory_manager"
            disabled={role?.isSystemRole}
            {...register("roleKey", { required: "Role key is required" })}
            error={errors.roleKey?.message}
          />

          <div>
            <label className="label-caps block mb-1.5">Description & Scope</label>
            <textarea
              rows={3}
              placeholder="Describe what members with this role can do..."
              {...register("description")}
              className="input-field resize-none"
            />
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
              <span>{loading ? "Saving..." : "Save Role"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoleModal;
