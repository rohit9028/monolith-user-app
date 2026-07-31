import { useRef } from "react";
import { FiImage, FiUploadCloud, FiTrash2 } from "react-icons/fi";
import Loader from "../../ui/Loader";

const BrandingCard = ({
  logo,
  banner,
  favicon,
  onUploadLogo,
  onUploadBanner,
  onUploadFavicon,
  onDeleteLogo,
  onDeleteBanner,
  onDeleteFavicon,
  uploadingLogo,
  uploadingBanner,
  uploadingFavicon,
  register,
  watch,
}) => {
  const logoInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const faviconInputRef = useRef(null);

  const watchedLogoUrl = watch ? watch("logoUrl") : "";
  const watchedBannerUrl = watch ? watch("bannerUrl") : "";
  const watchedFaviconUrl = watch ? watch("faviconUrl") : "";

  const displayLogoUrl = watchedLogoUrl || logo?.url;
  const displayBannerUrl = watchedBannerUrl || banner?.url;
  const displayFaviconUrl = watchedFaviconUrl || favicon?.url;

  const handleFileChange = (e, uploadFn) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    uploadFn(formData);
    e.target.value = "";
  };

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-6 font-sans">
      <div className="border-b border-line pb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiImage className="text-ink" /> Branding Assets & Images
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Manage your store logo, header banner, and browser tab favicon via file upload or direct image URL.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. Store Logo */}
        <div className="p-4 bg-paper border border-line space-y-3 flex flex-col justify-between">
          <div>
            <label className="label-caps block mb-2">Store Logo</label>
            <div className="w-full h-32 bg-white border border-line flex items-center justify-center overflow-hidden relative group">
              {displayLogoUrl ? (
                <img src={displayLogoUrl} alt="Store Logo" className="max-h-full max-w-full object-contain p-2" />
              ) : (
                <div className="text-center p-4">
                  <FiImage size={28} className="mx-auto text-muted mb-1" />
                  <span className="text-[11px] text-muted block">No Logo Uploaded</span>
                </div>
              )}

              {uploadingLogo && (
                <div className="absolute inset-0 bg-ink/70 flex items-center justify-center">
                  <Loader size="sm" />
                </div>
              )}
            </div>
            {register && (
              <div className="mt-3">
                <label className="text-[11px] font-medium text-muted block mb-1">Direct Logo Image URL</label>
                <input
                  type="url"
                  placeholder="https://example.com/logo.png"
                  {...register("logoUrl")}
                  className="w-full px-3 py-1.5 text-xs border border-line rounded bg-white text-ink focus:outline-none focus:border-purple-500"
                />
              </div>
            )}
            <p className="text-[10px] text-muted mt-1.5">Recommended: 200x60px PNG or WEBP with transparent background.</p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              disabled={uploadingLogo}
              className="flex-1 btn-primary text-xs py-2"
            >
              <FiUploadCloud size={14} /> Upload Logo
            </button>
            {displayLogoUrl && (
              <button
                type="button"
                onClick={onDeleteLogo}
                className="p-2 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                title="Remove Logo"
              >
                <FiTrash2 size={14} />
              </button>
            )}
          </div>
          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileChange(e, onUploadLogo)}
          />
        </div>

        {/* 2. Store Banner */}
        <div className="p-4 bg-paper border border-line space-y-3 flex flex-col justify-between">
          <div>
            <label className="label-caps block mb-2">Header Banner</label>
            <div className="w-full h-32 bg-white border border-line flex items-center justify-center overflow-hidden relative group">
              {displayBannerUrl ? (
                <img src={displayBannerUrl} alt="Store Banner" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center p-4">
                  <FiImage size={28} className="mx-auto text-muted mb-1" />
                  <span className="text-[11px] text-muted block">No Banner Uploaded</span>
                </div>
              )}

              {uploadingBanner && (
                <div className="absolute inset-0 bg-ink/70 flex items-center justify-center">
                  <Loader size="sm" />
                </div>
              )}
            </div>
            {register && (
              <div className="mt-3">
                <label className="text-[11px] font-medium text-muted block mb-1">Direct Banner Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  {...register("bannerUrl")}
                  className="w-full px-3 py-1.5 text-xs border border-line rounded bg-white text-ink focus:outline-none focus:border-purple-500"
                />
              </div>
            )}
            <p className="text-[10px] text-muted mt-1.5">Recommended: 1200x400px JPG or WEBP high-res image.</p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              disabled={uploadingBanner}
              className="flex-1 btn-primary text-xs py-2"
            >
              <FiUploadCloud size={14} /> Upload Banner
            </button>
            {displayBannerUrl && (
              <button
                type="button"
                onClick={onDeleteBanner}
                className="p-2 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                title="Remove Banner"
              >
                <FiTrash2 size={14} />
              </button>
            )}
          </div>
          <input
            ref={bannerInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileChange(e, onUploadBanner)}
          />
        </div>

        {/* 3. Store Favicon */}
        <div className="p-4 bg-paper border border-line space-y-3 flex flex-col justify-between">
          <div>
            <label className="label-caps block mb-2">Browser Favicon</label>
            <div className="w-full h-32 bg-white border border-line flex items-center justify-center overflow-hidden relative group">
              {displayFaviconUrl ? (
                <img src={displayFaviconUrl} alt="Store Favicon" className="w-12 h-12 object-contain" />
              ) : (
                <div className="text-center p-4">
                  <FiImage size={28} className="mx-auto text-muted mb-1" />
                  <span className="text-[11px] text-muted block">No Favicon Uploaded</span>
                </div>
              )}

              {uploadingFavicon && (
                <div className="absolute inset-0 bg-ink/70 flex items-center justify-center">
                  <Loader size="sm" />
                </div>
              )}
            </div>
            {register && (
              <div className="mt-3">
                <label className="text-[11px] font-medium text-muted block mb-1">Direct Favicon Image URL</label>
                <input
                  type="url"
                  placeholder="https://example.com/favicon.png"
                  {...register("faviconUrl")}
                  className="w-full px-3 py-1.5 text-xs border border-line rounded bg-white text-ink focus:outline-none focus:border-purple-500"
                />
              </div>
            )}
            <p className="text-[10px] text-muted mt-1.5">Recommended: 32x32px or 64x64px square PNG/ICO icon.</p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => faviconInputRef.current?.click()}
              disabled={uploadingFavicon}
              className="flex-1 btn-primary text-xs py-2"
            >
              <FiUploadCloud size={14} /> Upload Favicon
            </button>
            {favicon?.url && (
              <button
                type="button"
                onClick={onDeleteFavicon}
                className="p-2 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                title="Remove Favicon"
              >
                <FiTrash2 size={14} />
              </button>
            )}
          </div>
          <input
            ref={faviconInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileChange(e, onUploadFavicon)}
          />
        </div>
      </div>
    </div>
  );
};

export default BrandingCard;
