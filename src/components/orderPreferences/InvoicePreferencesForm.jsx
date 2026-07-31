import NotificationToggle from "../notification/NotificationToggle";

const InvoicePreferencesForm = ({ invoice, onChange }) => {
  const handleToggle = (field, value) => {
    onChange({
      ...invoice,
      [field]: value,
    });
  };

  const handleTextChange = (field, value) => {
    onChange({
      ...invoice,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <NotificationToggle
          label="Email Order Invoices"
          description="Send automated PDF invoice to registered email address"
          checked={invoice?.emailInvoice ?? true}
          onChange={(val) => handleToggle("emailInvoice",val)}
        />
        <NotificationToggle
          label="Auto Download Invoice"
          description="Automatically download invoice PDF upon order completion"
          checked={invoice?.autoDownload ?? false}
          onChange={(val) => handleToggle("autoDownload", val)}
        />
      </div>

      <div className="p-4 bg-paper border border-line space-y-4">
        <NotificationToggle
          label="GST Invoice for Business Users (B2B Input Tax Credit)"
          description="Include company GSTIN on all tax invoices"
          checked={invoice?.gstInvoice ?? false}
          onChange={(val) => handleToggle("gstInvoice", val)}
        />

        {invoice?.gstInvoice && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-line">
            <div>
              <label className="label-caps block mb-1.5">
                Registered Company Name *
              </label>
              <input
                type="text"
                placeholder="e.g. Acme Corp Pvt Ltd"
                value={invoice?.companyName || ""}
                onChange={(e) => handleTextChange("companyName", e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="label-caps block mb-1.5">
                GSTIN Number (15 Characters) *
              </label>
              <input
                type="text"
                placeholder="e.g. 22AAAAA0000A1Z5"
                maxLength={15}
                value={invoice?.gstNumber || ""}
                onChange={(e) => handleTextChange("gstNumber", e.target.value.toUpperCase())}
                className="input-field font-mono uppercase"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvoicePreferencesForm;
