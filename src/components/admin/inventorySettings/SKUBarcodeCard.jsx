import { FiMaximize } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const SKUBarcodeCard = ({ register, errors, watch, setValue }) => {
  const autoGenerateSKU = watch("autoGenerateSKU", true);
  const validateSKUUniqueness = watch("validateSKUUniqueness", true);
  const barcodeFormat = watch("barcodeFormat", "CODE128");
  const autoGenerateBarcode = watch("autoGenerateBarcode", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiMaximize className="text-ink" /> Stock Keeping Unit (SKU) & Barcode Rules
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure automated SKU generation rules, unique validation, and barcode formats.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NotificationToggle
            label="Auto Generate SKU on Product Creation"
            description="Automatically generate SKU using prefix and category codes"
            checked={autoGenerateSKU}
            onChange={(val) => setValue("autoGenerateSKU", val, { shouldDirty: true })}
          />

          <NotificationToggle
            label="Validate Strict SKU Uniqueness"
            description="Block duplicate SKU codes across variant combinations"
            checked={validateSKUUniqueness}
            onChange={(val) => setValue("validateSKUUniqueness", val, { shouldDirty: true })}
          />
        </div>

        {autoGenerateSKU && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-paper border border-line">
            <Input
              label="Custom SKU Prefix *"
              placeholder="e.g. SKU-"
              {...register("skuPrefix", { required: "SKU prefix is required" })}
              error={errors.skuPrefix?.message}
            />

            <Input
              label="SKU Pattern Format Template"
              placeholder="e.g. SKU-CAT-XXXX"
              {...register("skuFormat")}
              error={errors.skuFormat?.message}
            />
          </div>
        )}

        {/* Barcode Format Selection */}
        <div className="pt-2 border-t border-line space-y-3">
          <NotificationToggle
            label="Auto Generate Product Barcodes"
            description="Create scannable product barcodes upon inventory publish"
            checked={autoGenerateBarcode}
            onChange={(val) => setValue("autoGenerateBarcode", val, { shouldDirty: true })}
          />

          <div>
            <label className="label-caps block mb-2">Barcode Encoding Format</label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "CODE128", label: "CODE 128 (Standard 1D)" },
                { id: "EAN13", label: "EAN-13 Retail" },
                { id: "UPC", label: "UPC Universal" },
                { id: "QR_CODE", label: "QR Code (2D)" },
              ].map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setValue("barcodeFormat", fmt.id, { shouldDirty: true })}
                  className={`px-4 py-2 border text-xs font-bold uppercase tracking-wider transition-all ${
                    barcodeFormat === fmt.id
                      ? "bg-ink text-white border-ink shadow-sm"
                      : "bg-paper border-line text-ink hover:border-ink/40"
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SKUBarcodeCard;
