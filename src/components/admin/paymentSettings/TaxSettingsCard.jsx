import { FiPercent } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const TaxSettingsCard = ({ register, errors, watch, setValue }) => {
  const enableGST = watch("enableGST", true);
  const taxPricingType = watch("taxPricingType", "inclusive");

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiPercent className="text-ink" /> Goods & Services Tax (GST) Settings
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Configure automated GST calculations (CGST, SGST, IGST) and tax display model.
          </p>
        </div>

        {/* Tax Pricing Model Toggle */}
        <div className="flex items-center gap-2 p-1 bg-paper border border-line">
          <button
            type="button"
            onClick={() => setValue("taxPricingType", "inclusive", { shouldDirty: true })}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all border ${
              taxPricingType === "inclusive" ? "bg-ink text-white border-ink shadow-sm" : "text-muted border-transparent"
            }`}
          >
            Tax Inclusive Pricing
          </button>
          <button
            type="button"
            onClick={() => setValue("taxPricingType", "exclusive", { shouldDirty: true })}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all border ${
              taxPricingType === "exclusive" ? "bg-ink text-white border-ink shadow-sm" : "text-muted border-transparent"
            }`}
          >
            Tax Exclusive Pricing
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Enable Automated GST Calculation"
          description="Calculate CGST, SGST, and IGST on invoices based on buyer location"
          checked={enableGST}
          onChange={(val) => setValue("enableGST", val, { shouldDirty: true })}
        />

        {enableGST && (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 bg-paper border border-line">
            <Input
              label="Standard GST Rate (%)"
              type="number"
              placeholder="e.g. 18"
              {...register("gstPercentage")}
              error={errors.gstPercentage?.message}
            />

            <Input
              label="CGST Rate (%)"
              type="number"
              placeholder="e.g. 9"
              {...register("cgstPercentage")}
              error={errors.cgstPercentage?.message}
            />

            <Input
              label="SGST Rate (%)"
              type="number"
              placeholder="e.g. 9"
              {...register("sgstPercentage")}
              error={errors.sgstPercentage?.message}
            />

            <Input
              label="IGST Rate (%)"
              type="number"
              placeholder="e.g. 18"
              {...register("igstPercentage")}
              error={errors.igstPercentage?.message}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TaxSettingsCard;
