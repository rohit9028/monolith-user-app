import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiLoader } from "react-icons/fi";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir", "Ladakh",
];

const AddressModal = ({ isOpen, onClose, onSubmit, initialData = null, loading = false }) => {
  const isEditing = Boolean(initialData?._id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: "India",
      postalCode: "",
      landmark: "",
      addressType: "home",
      isDefault: false,
    },
  });

  // Populate form when editing
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        reset(initialData);
      } else {
        reset({
          fullName: "", phone: "", addressLine1: "", addressLine2: "",
          city: "", state: "", country: "India", postalCode: "",
          landmark: "", addressType: "home", isDefault: false,
        });
      }
    }
  }, [isOpen, initialData, reset]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white border border-ink shadow-2xl max-h-[90vh] overflow-y-auto z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line sticky top-0 bg-white z-10">
          <h2 className="font-bold font-display text-ink text-lg tracking-tight">
            {isEditing ? "Edit Address" : "Add New Address"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center border border-line text-muted hover:text-ink hover:border-ink transition-colors"
          >
            <FiX size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          {/* Address Type */}
          <div>
            <label className="label-caps block mb-2">Address Type</label>
            <div className="flex gap-4">
              {["home", "office", "other"].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value={type}
                    {...register("addressType")}
                    className="accent-black w-4 h-4"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-ink">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-caps block mb-1.5">Full Name *</label>
              <input
                id="addr-fullname"
                {...register("fullName", { required: "Full name is required", minLength: { value: 2, message: "Min 2 chars" } })}
                placeholder="John Doe"
                className="input-field"
              />
              {errors.fullName && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.fullName.message}</p>}
            </div>
            <div>
              <label className="label-caps block mb-1.5">Phone Number *</label>
              <input
                id="addr-phone"
                {...register("phone", {
                  required: "Phone is required",
                  pattern: { value: /^[0-9]{10}$/, message: "Enter valid 10-digit number" },
                })}
                placeholder="9876543210"
                maxLength={10}
                className="input-field"
              />
              {errors.phone && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          {/* Address Line 1 */}
          <div>
            <label className="label-caps block mb-1.5">Address Line 1 *</label>
            <input
              id="addr-line1"
              {...register("addressLine1", { required: "Address is required" })}
              placeholder="House/Flat No., Building Name, Street"
              className="input-field"
            />
            {errors.addressLine1 && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.addressLine1.message}</p>}
          </div>

          {/* Address Line 2 */}
          <div>
            <label className="label-caps block mb-1.5">Address Line 2 (Optional)</label>
            <input
              id="addr-line2"
              {...register("addressLine2")}
              placeholder="Area, Colony, Locality"
              className="input-field"
            />
          </div>

          {/* Landmark */}
          <div>
            <label className="label-caps block mb-1.5">Landmark (Optional)</label>
            <input
              id="addr-landmark"
              {...register("landmark")}
              placeholder="Near Bus Stand, Opposite School…"
              className="input-field"
            />
          </div>

          {/* City + State */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-caps block mb-1.5">City *</label>
              <input
                id="addr-city"
                {...register("city", { required: "City is required" })}
                placeholder="Mumbai"
                className="input-field"
              />
              {errors.city && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.city.message}</p>}
            </div>
            <div>
              <label className="label-caps block mb-1.5">State *</label>
              <select
                id="addr-state"
                {...register("state", { required: "State is required" })}
                className="input-field"
              >
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.state && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.state.message}</p>}
            </div>
          </div>

          {/* Postal + Country */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-caps block mb-1.5">Postal Code *</label>
              <input
                id="addr-postal"
                {...register("postalCode", {
                  required: "Postal code is required",
                  pattern: { value: /^[0-9]{6}$/, message: "Enter valid 6-digit pincode" },
                })}
                placeholder="400001"
                maxLength={6}
                className="input-field"
              />
              {errors.postalCode && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.postalCode.message}</p>}
            </div>
            <div>
              <label className="label-caps block mb-1.5">Country</label>
              <input
                {...register("country")}
                defaultValue="India"
                readOnly
                className="input-field opacity-60 cursor-not-allowed bg-paper"
              />
            </div>
          </div>

          {/* Set Default */}
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              {...register("isDefault")}
              className="w-4 h-4 accent-black"
            />
            <span className="text-xs font-semibold text-ink">Set as default address</span>
          </label>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-outline text-xs py-3"
            >
              Cancel
            </button>
            <button
              id="addr-submit-btn"
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary text-xs py-3"
            >
              {loading ? (
                <><FiLoader className="animate-spin" size={16} /> Saving…</>
              ) : (
                isEditing ? "Update Address" : "Save Address"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressModal;
