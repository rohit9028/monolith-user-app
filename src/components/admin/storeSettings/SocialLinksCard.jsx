import { FiShare2 } from "react-icons/fi";
import Input from "../../ui/Input";

const SocialLinksCard = ({ register, errors }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiShare2 className="text-ink" /> Social Media Channels & Links
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Connect your social profiles to display in your storefront footer and contact pages.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Facebook Page URL"
          placeholder="https://facebook.com/..."
          {...register("facebook")}
          error={errors.facebook?.message}
        />

        <Input
          label="Instagram Handle URL"
          placeholder="https://instagram.com/..."
          {...register("instagram")}
          error={errors.instagram?.message}
        />

        <Input
          label="X (Twitter) Profile URL"
          placeholder="https://x.com/..."
          {...register("twitter")}
          error={errors.twitter?.message}
        />

        <Input
          label="LinkedIn Company URL"
          placeholder="https://linkedin.com/company/..."
          {...register("linkedIn")}
          error={errors.linkedIn?.message}
        />

        <Input
          label="YouTube Channel URL"
          placeholder="https://youtube.com/@..."
          {...register("youTube")}
          error={errors.youTube?.message}
        />

        <Input
          label="Telegram Channel Link"
          placeholder="https://t.me/..."
          {...register("telegram")}
          error={errors.telegram?.message}
        />
      </div>
    </div>
  );
};

export default SocialLinksCard;
