import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiSliders, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import BrandingCard from "../../components/admin/storeSettings/BrandingCard";
import StoreInfoCard from "../../components/admin/storeSettings/StoreInfoCard";
import BusinessDetailsCard from "../../components/admin/storeSettings/BusinessDetailsCard";
import StoreAddressCard from "../../components/admin/storeSettings/StoreAddressCard";
import BusinessHoursCard from "../../components/admin/storeSettings/BusinessHoursCard";
import SocialLinksCard from "../../components/admin/storeSettings/SocialLinksCard";
import SEOSettingsCard from "../../components/admin/storeSettings/SEOSettingsCard";
import MaintenanceModeCard from "../../components/admin/storeSettings/MaintenanceModeCard";
import {
  fetchStoreSettings,
  updateStoreSettingsAsync,
  uploadLogoAsync,
  uploadBannerAsync,
  uploadFaviconAsync,
  deleteLogoAsync,
  deleteBannerAsync,
  deleteFaviconAsync,
  selectStoreSettings,
  selectStoreSettingsLoading,
  selectStoreSettingsUpdating,
  selectUploadingLogo,
  selectUploadingBanner,
  selectUploadingFavicon,
} from "../../redux/slices/storeSettingsSlice";

const AdminStoreSettingsPage = () => {
  const dispatch = useDispatch();
  const settings = useSelector(selectStoreSettings);
  const loading = useSelector(selectStoreSettingsLoading);
  const updating = useSelector(selectStoreSettingsUpdating);
  const uploadingLogo = useSelector(selectUploadingLogo);
  const uploadingBanner = useSelector(selectUploadingBanner);
  const uploadingFavicon = useSelector(selectUploadingFavicon);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm();

  useEffect(() => {
    dispatch(fetchStoreSettings());
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      reset({
        storeName: settings.storeName || "",
        storeTagline: settings.storeTagline || "",
        storeDescription: settings.storeDescription || "",
        businessEmail: settings.businessEmail || "",
        supportEmail: settings.supportEmail || "",
        contactNumber: settings.contactNumber || "",
        whatsappNumber: settings.whatsappNumber || "",
        websiteUrl: settings.websiteUrl || "",
        businessName: settings.businessName || "",
        ownerName: settings.ownerName || "",
        gstNumber: settings.gstNumber || "",
        panNumber: settings.panNumber || "",
        businessRegistrationNumber: settings.businessRegistrationNumber || "",
        businessType: settings.businessType || "Private Limited",
        establishedYear: settings.establishedYear || 2024,
        country: settings.country || "India",
        state: settings.state || "",
        city: settings.city || "",
        pincode: settings.pincode || "",
        fullAddress: settings.fullAddress || "",
        googleMapsLink: settings.googleMapsLink || "",
        openingTime: settings.openingTime || "09:00 AM",
        closingTime: settings.closingTime || "09:00 PM",
        weeklyHolidays: settings.weeklyHolidays || ["Sunday"],
        storeStatus: settings.storeStatus || "open",
        facebook: settings.facebook || "",
        instagram: settings.instagram || "",
        twitter: settings.twitter || "",
        linkedIn: settings.linkedIn || "",
        youTube: settings.youTube || "",
        telegram: settings.telegram || "",
        metaTitle: settings.metaTitle || "",
        metaDescription: settings.metaDescription || "",
        metaKeywords: Array.isArray(settings.metaKeywords) ? settings.metaKeywords.join(", ") : settings.metaKeywords || "",
        canonicalUrl: settings.canonicalUrl || "",
        logoUrl: settings.logo?.url?.startsWith("data:") ? "" : settings.logo?.url || "",
        bannerUrl: settings.banner?.url?.startsWith("data:") ? "" : settings.banner?.url || "",
        faviconUrl: settings.favicon?.url?.startsWith("data:") ? "" : settings.favicon?.url || "",
        isMaintenanceMode: settings.isMaintenanceMode ?? false,
        maintenanceMessage: settings.maintenanceMessage || "",
        estimatedReopenTime: settings.estimatedReopenTime || "",
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data) => {
    // Process metaKeywords into array if string
    const processedData = {
      ...data,
      metaKeywords: typeof data.metaKeywords === "string"
        ? data.metaKeywords.split(",").map((k) => k.trim()).filter(Boolean)
        : data.metaKeywords,
    };
    await dispatch(updateStoreSettingsAsync(processedData));
  };

  const handleUploadLogo = (formData) => dispatch(uploadLogoAsync(formData));
  const handleUploadBanner = (formData) => dispatch(uploadBannerAsync(formData));
  const handleUploadFavicon = (formData) => dispatch(uploadFaviconAsync(formData));

  const handleDeleteLogo = () => dispatch(deleteLogoAsync());
  const handleDeleteBanner = () => dispatch(deleteBannerAsync());
  const handleDeleteFavicon = () => dispatch(deleteFaviconAsync());

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Store Settings — Admin Dashboard" description="Manage overall store information, business details, branding assets, and maintenance mode." />

      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiSliders className="text-ink" /> Admin Store Settings
          </h1>
          <p className="text-muted text-sm mt-1">
            Configure store metadata, business registration, branding assets, SEO, and operational hours.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving Store Settings..." : "Save All Settings"}</span>
        </button>
      </div>

      {loading && !settings ? (
        <div className="space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-paper border border-line animate-pulse" />
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          {/* Section 1: Branding Assets & Images */}
          <BrandingCard
            logo={settings?.logo}
            banner={settings?.banner}
            favicon={settings?.favicon}
            onUploadLogo={handleUploadLogo}
            onUploadBanner={handleUploadBanner}
            onUploadFavicon={handleUploadFavicon}
            onDeleteLogo={handleDeleteLogo}
            onDeleteBanner={handleDeleteBanner}
            onDeleteFavicon={handleDeleteFavicon}
            uploadingLogo={uploadingLogo}
            uploadingBanner={uploadingBanner}
            uploadingFavicon={uploadingFavicon}
            register={register}
            watch={watch}
          />

          {/* Section 2: Store Information */}
          <StoreInfoCard register={register} errors={errors} />

          {/* Section 3: Business & Legal Details */}
          <BusinessDetailsCard register={register} errors={errors} />

          {/* Section 4: Store Address */}
          <StoreAddressCard register={register} errors={errors} />

          {/* Section 5: Business Hours */}
          <BusinessHoursCard
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
          />

          {/* Section 6: Social Links */}
          <SocialLinksCard register={register} errors={errors} />

          {/* Section 7: SEO Settings */}
          <SEOSettingsCard register={register} errors={errors} />

          {/* Section 8: Maintenance Mode */}
          <MaintenanceModeCard
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
          />

          {/* Bottom Save Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => dispatch(fetchStoreSettings())}
              className="btn-outline text-xs py-3 px-6"
            >
              <FiRefreshCcw size={14} /> Reload Original
            </button>
            <button
              type="submit"
              disabled={updating}
              className="btn-primary text-xs py-3 px-8"
            >
              {updating ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updating ? "Saving Store Settings..." : "Save Store Settings"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AdminStoreSettingsPage;
