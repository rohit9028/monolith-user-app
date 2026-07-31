import { FiMapPin } from "react-icons/fi";
import Input from "../../ui/Input";

const StoreAddressCard = ({ register, errors }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiMapPin className="text-ink" /> Physical Store & Registered Office Address
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Official store headquarters address printed on customer tax invoices and order dispatches.
        </p>
      </div>

      <div className="space-y-4">
        {/* Full Address */}
        <div>
          <label className="label-caps block mb-1.5">Full Physical Address</label>
          <textarea
            rows={2}
            placeholder="Building, Street, Area, Landmark..."
            {...register("fullAddress")}
            className="input-field resize-none"
          />
        </div>

        {/* Row 1: City, State, Pincode */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="City"
            placeholder="e.g. New Delhi"
            {...register("city")}
            error={errors.city?.message}
          />
          <Input
            label="State"
            placeholder="e.g. Delhi"
            {...register("state")}
            error={errors.state?.message}
          />
          <Input
            label="Pincode"
            placeholder="e.g. 110001"
            {...register("pincode")}
            error={errors.pincode?.message}
          />
        </div>

        {/* Row 2: Country & Google Maps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Country"
            placeholder="e.g. India"
            {...register("country")}
            error={errors.country?.message}
          />
          <Input
            label="Google Maps Location Link"
            placeholder="https://maps.google.com/?q=..."
            {...register("googleMapsLink")}
            error={errors.googleMapsLink?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default StoreAddressCard;
