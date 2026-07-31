import { FiBriefcase } from "react-icons/fi";
import Input from "../../ui/Input";

const BusinessDetailsCard = ({ register, errors }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiBriefcase className="text-ink" /> Business & Legal Registration Details
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Company legal registration, GSTIN, PAN, and business structure info for invoices and tax returns.
        </p>
      </div>

      <div className="space-y-4">
        {/* Row 1: Business Name & Owner Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Registered Business Name"
            placeholder="e.g. Monolith Retail Private Limited"
            {...register("businessName")}
            error={errors.businessName?.message}
          />
          <Input
            label="Business Owner / Director Name"
            placeholder="e.g. Admin Owner"
            {...register("ownerName")}
            error={errors.ownerName?.message}
          />
        </div>

        {/* Row 2: Tax Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="GSTIN Number (15 Chars)"
            placeholder="e.g. 22AAAAA0000A1Z5"
            maxLength={15}
            {...register("gstNumber")}
            error={errors.gstNumber?.message}
          />
          <Input
            label="PAN Number (10 Chars)"
            placeholder="e.g. ABCDE1234F"
            maxLength={10}
            {...register("panNumber")}
            error={errors.panNumber?.message}
          />
          <Input
            label="CIN / Business Registration No."
            placeholder="e.g. U74999DL2024PTC123456"
            {...register("businessRegistrationNumber")}
            error={errors.businessRegistrationNumber?.message}
          />
        </div>

        {/* Row 3: Entity Type & Established Year */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-caps block mb-1.5">Business Entity Type</label>
            <select {...register("businessType")} className="input-field">
              <option value="Private Limited">Private Limited</option>
              <option value="Partnership">Partnership</option>
              <option value="Sole Proprietorship">Sole Proprietorship</option>
              <option value="LLP">Limited Liability Partnership (LLP)</option>
              <option value="Other">Other Entity</option>
            </select>
          </div>

          <Input
            label="Established Year"
            type="number"
            placeholder="e.g. 2024"
            {...register("establishedYear")}
            error={errors.establishedYear?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessDetailsCard;
