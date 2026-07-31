import { FiBox } from "react-icons/fi";
import Input from "../../ui/Input";

const PARTNERS = [
  { id: "shiprocket", label: "Shiprocket API Integrator", desc: "Automated multi-courier dispatch & NDR management" },
  { id: "delhivery", label: "Delhivery Direct Logistics", desc: "Enterprise surface & express logistics" },
  { id: "bluedart", label: "Blue Dart Express", desc: "Premium air express logistics" },
  { id: "dtdc", label: "DTDC Courier & Cargo", desc: "Pan-India retail & B2B courier network" },
  { id: "ekart", label: "Ekart Logistics", desc: "E-Commerce last mile fulfillment" },
  { id: "xpressbees", label: "XpressBees Express", desc: "Nationwide doorstep delivery network" },
  { id: "custom", label: "Custom In-House Logistics", desc: "Self-managed delivery team" },
];

const ShippingPartnersCard = ({ register, errors, watch, setValue }) => {
  const activePartner = watch("activePartner", "shiprocket");

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiBox className="text-ink" /> Integrated Courier & Logistics Partners
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Select primary fulfillment partner and configure API integration keys.
        </p>
      </div>

      <div className="space-y-4">
        {/* Partner Selection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PARTNERS.map((partner) => {
            const isSelected = activePartner === partner.id;
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => setValue("activePartner", partner.id, { shouldDirty: true })}
                className={`p-3.5 border text-left transition-all ${
                  isSelected
                    ? "bg-ink text-white border-ink shadow-md"
                    : "bg-paper border-line text-ink hover:border-ink/40"
                }`}
              >
                <span className="text-xs font-bold block font-display">{partner.label}</span>
                <span className={`text-[10px] block mt-1 ${isSelected ? "text-slate-300" : "text-muted"}`}>
                  {partner.desc}
                </span>
              </button>
            );
          })}
        </div>

        {/* API Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Input
            label="Shiprocket API Token / Credentials"
            placeholder="e.g. sr_api_key_..."
            {...register("shiprocketApiKey")}
            error={errors.shiprocketApiKey?.message}
          />

          <Input
            label="Delhivery Merchant API Token"
            placeholder="e.g. delhivery_token_..."
            {...register("delhiveryApiKey")}
            error={errors.delhiveryApiKey?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default ShippingPartnersCard;
