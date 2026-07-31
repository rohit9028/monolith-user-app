import { FiFileText } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const InvoiceSettingsCard = ({ register, errors, watch, setValue }) => {
  const autoGenerateInvoice = watch("autoGenerateInvoice", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiFileText className="text-ink" /> Automated Invoice & Billing Settings
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure PDF tax invoice generation, custom numbering formats, and seller GSTIN info.
        </p>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Auto Generate Invoices Upon Order Confirmation"
          description="Instantly generate downloadable PDF invoices when payment succeeds"
          checked={autoGenerateInvoice}
          onChange={(val) => setValue("autoGenerateInvoice", val, { shouldDirty: true })}
        />

        {/* Row 1: Invoice Prefixes & Formats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Invoice Serial Prefix *"
            placeholder="e.g. INV-"
            {...register("invoicePrefix", { required: "Invoice prefix is required" })}
            error={errors.invoicePrefix?.message}
          />

          <Input
            label="Invoice Numbering Format Pattern"
            placeholder="e.g. INV-YYYY-XXXX"
            {...register("invoiceNumberFormat")}
            error={errors.invoiceNumberFormat?.message}
          />
        </div>

        {/* Row 2: Company GSTIN & PAN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Company GSTIN Number (Printed on Invoices)"
            placeholder="e.g. 22AAAAA0000A1Z5"
            maxLength={15}
            {...register("companyGstNumber")}
            error={errors.companyGstNumber?.message}
          />

          <Input
            label="Company PAN Number"
            placeholder="e.g. ABCDE1234F"
            maxLength={10}
            {...register("companyPanNumber")}
            error={errors.companyPanNumber?.message}
          />
        </div>

        {/* Invoice Footer Message */}
        <div>
          <label className="label-caps block mb-1.5">Invoice Footer Message / Legal Notes</label>
          <textarea
            rows={2}
            placeholder="Thank you for shopping with Monolith! This is a computer-generated invoice."
            {...register("invoiceFooterMessage")}
            className="input-field resize-none"
          />
        </div>
      </div>
    </div>
  );
};

export default InvoiceSettingsCard;
