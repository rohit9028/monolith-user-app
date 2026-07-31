import { FiShoppingBag } from "react-icons/fi";
import Input from "../../ui/Input";

const StoreInfoCard = ({ register, errors }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiShoppingBag className="text-ink" /> General Store Information
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Public storefront brand identity, contact emails, and customer support channels.
        </p>
      </div>

      <div className="space-y-4">
        {/* Row 1: Store Name & Tagline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Store Name *"
            placeholder="e.g. Monolith E-Store"
            {...register("storeName", { required: "Store name is required" })}
            error={errors.storeName?.message}
          />
          <Input
            label="Store Tagline"
            placeholder="e.g. Objects that outlast the trend cycle."
            {...register("storeTagline")}
            error={errors.storeTagline?.message}
          />
        </div>

        {/* Store Description */}
        <div>
          <label className="label-caps block mb-1.5">Store Description</label>
          <textarea
            rows={3}
            placeholder="Brief public description of your e-commerce storefront..."
            {...register("storeDescription")}
            className="input-field resize-none"
          />
        </div>

        {/* Row 2: Emails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Business Email *"
            placeholder="e.g. business@monolith.com"
            type="email"
            {...register("businessEmail", { required: "Business email is required" })}
            error={errors.businessEmail?.message}
          />
          <Input
            label="Customer Support Email *"
            placeholder="e.g. support@monolith.com"
            type="email"
            {...register("supportEmail", { required: "Support email is required" })}
            error={errors.supportEmail?.message}
          />
        </div>

        {/* Row 3: Phones & Website */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Contact Number *"
            placeholder="e.g. +91 9876543210"
            {...register("contactNumber", { required: "Contact number is required" })}
            error={errors.contactNumber?.message}
          />
          <Input
            label="WhatsApp Business Number"
            placeholder="e.g. +91 9876543210"
            {...register("whatsappNumber")}
            error={errors.whatsappNumber?.message}
          />
          <Input
            label="Official Website URL"
            placeholder="e.g. https://monolith-store.com"
            {...register("websiteUrl")}
            error={errors.websiteUrl?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default StoreInfoCard;
