import { FiGlobe } from "react-icons/fi";
import Input from "../../ui/Input";

const SEOSettingsCard = ({ register, errors }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiGlobe className="text-ink" /> Search Engine Optimization (SEO)
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure search engine indexing, default meta tags, and Open Graph social previews.
        </p>
      </div>

      <div className="space-y-4">
        <Input
          label="Default Meta Title"
          placeholder="e.g. Monolith — Luxury Footwear & Apparel"
          {...register("metaTitle")}
          error={errors.metaTitle?.message}
        />

        <div>
          <label className="label-caps block mb-1.5">Default Meta Description</label>
          <textarea
            rows={3}
            placeholder="Meta description shown in Google search result snippets..."
            {...register("metaDescription")}
            className="input-field resize-none"
          />
        </div>

        <Input
          label="Meta Keywords (Comma Separated)"
          placeholder="e.g. fashion, footwear, luxury, watches, apparel"
          {...register("metaKeywords")}
          error={errors.metaKeywords?.message}
        />

        <Input
          label="Canonical Store URL"
          placeholder="e.g. https://monolith-store.com"
          {...register("canonicalUrl")}
          error={errors.canonicalUrl?.message}
        />
      </div>
    </div>
  );
};

export default SEOSettingsCard;
