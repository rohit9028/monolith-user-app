import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiTruck, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import ShippingMethodsCard from "../../components/admin/shippingSettings/ShippingMethodsCard";
import ShippingChargesCard from "../../components/admin/shippingSettings/ShippingChargesCard";
import DeliveryZonesTable from "../../components/admin/shippingSettings/DeliveryZonesTable";
import DeliveryZoneModal from "../../components/admin/shippingSettings/DeliveryZoneModal";
import ShippingPartnersCard from "../../components/admin/shippingSettings/ShippingPartnersCard";
import ShippingRulesCard from "../../components/admin/shippingSettings/ShippingRulesCard";
import EstimatedDeliveryCard from "../../components/admin/shippingSettings/EstimatedDeliveryCard";
import ReturnShippingCard from "../../components/admin/shippingSettings/ReturnShippingCard";
import TrackingSettingsCard from "../../components/admin/shippingSettings/TrackingSettingsCard";
import {
  fetchShippingSettings,
  updateShippingSettingsAsync,
  fetchDeliveryZones,
  createDeliveryZoneAsync,
  updateDeliveryZoneAsync,
  deleteDeliveryZoneAsync,
  selectShippingSettings,
  selectDeliveryZones,
  selectShippingSettingsLoading,
  selectShippingSettingsUpdating,
} from "../../redux/slices/shippingSettingsSlice";

const AdminShippingSettingsPage = () => {
  const dispatch = useDispatch();
  const settings = useSelector(selectShippingSettings);
  const deliveryZones = useSelector(selectDeliveryZones);
  const loading = useSelector(selectShippingSettingsLoading);
  const updating = useSelector(selectShippingSettingsUpdating);

  const [isZoneModalOpen, setIsZoneModalOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);
  const [zoneSaving, setZoneSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchShippingSettings());
    dispatch(fetchDeliveryZones());
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      reset({
        enableStandard: settings.enableStandard ?? true,
        enableExpress: settings.enableExpress ?? true,
        enableSameDay: settings.enableSameDay ?? false,
        enableNextDay: settings.enableNextDay ?? true,
        enableStorePickup: settings.enableStorePickup ?? false,
        flatRate: settings.flatRate ?? 99,
        expressRate: settings.expressRate ?? 199,
        enableFreeShipping: settings.enableFreeShipping ?? true,
        freeShippingMinAmount: settings.freeShippingMinAmount ?? 999,
        enableWeightBasedShipping: settings.enableWeightBasedShipping ?? false,
        weightBasedRatePerKg: settings.weightBasedRatePerKg ?? 40,
        weightBasedThresholdKg: settings.weightBasedThresholdKg ?? 2,
        activePartner: settings.activePartner || "shiprocket",
        shiprocketApiKey: settings.shiprocketApiKey || "",
        delhiveryApiKey: settings.delhiveryApiKey || "",
        minOrderAmount: settings.minOrderAmount ?? 0,
        maxPackageWeightKg: settings.maxPackageWeightKg ?? 25,
        maxPackageDimensions: settings.maxPackageDimensions || "60cm x 40cm x 40cm",
        codPincodeRestricted: settings.codPincodeRestricted ?? false,
        defaultDeliveryDays: settings.defaultDeliveryDays || "3-5 Business Days",
        enableWeekendDelivery: settings.enableWeekendDelivery ?? true,
        workingDaysPerWeek: settings.workingDaysPerWeek ?? 6,
        enableReturnPickup: settings.enableReturnPickup ?? true,
        returnShippingCharge: settings.returnShippingCharge ?? 0,
        returnWindowDays: settings.returnWindowDays ?? 7,
        allowExchange: settings.allowExchange ?? true,
        enableTracking: settings.enableTracking ?? true,
        trackingUrlTemplate: settings.trackingUrlTemplate || "https://track.shiprocket.in/:id",
        enableTrackingNotifications: settings.enableTrackingNotifications ?? true,
        autoSyncOrderStatus: settings.autoSyncOrderStatus ?? true,
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data) => {
    await dispatch(updateShippingSettingsAsync(data));
  };

  // Delivery Zone Modal Actions
  const handleAddZone = () => {
    setSelectedZone(null);
    setIsZoneModalOpen(true);
  };

  const handleEditZone = (zone) => {
    setSelectedZone(zone);
    setIsZoneModalOpen(true);
  };

  const handleDeleteZone = (id) => {
    if (window.confirm("Are you sure you want to delete this delivery zone?")) {
      dispatch(deleteDeliveryZoneAsync(id));
    }
  };

  const handleZoneModalSubmit = async (data) => {
    setZoneSaving(true);
    if (selectedZone) {
      await dispatch(updateDeliveryZoneAsync({ id: selectedZone._id, zoneData: data }));
    } else {
      await dispatch(createDeliveryZoneAsync(data));
    }
    setZoneSaving(false);
    setIsZoneModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Shipping Settings — Admin Dashboard" description="Configure delivery methods, shipping fees, regional zones, courier partners, and tracking." />

      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiTruck className="text-ink" /> Admin Shipping & Logistics Settings
          </h1>
          <p className="text-muted text-sm mt-1">
            Configure delivery charges, regional serviceability zones, courier partners, SLAs, and reverse return policies.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving Settings..." : "Save All Shipping Settings"}</span>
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
          {/* Section 1: Shipping Methods */}
          <ShippingMethodsCard watch={watch} setValue={setValue} />

          {/* Section 2: Shipping Charges & Free Shipping */}
          <ShippingChargesCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 3: Delivery Zones & Pincode CRUD Table */}
          <DeliveryZonesTable
            zones={deliveryZones}
            onAddZone={handleAddZone}
            onEditZone={handleEditZone}
            onDeleteZone={handleDeleteZone}
          />

          {/* Section 4: Integrated Courier Partners */}
          <ShippingPartnersCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 5: Package Rules & Limits */}
          <ShippingRulesCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 6: Delivery Timelines SLA */}
          <EstimatedDeliveryCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 7: Reverse Returns Policy */}
          <ReturnShippingCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 8: Live AWB Tracking */}
          <TrackingSettingsCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => {
                dispatch(fetchShippingSettings());
                dispatch(fetchDeliveryZones());
              }}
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
              <span>{updating ? "Saving Settings..." : "Save All Shipping Settings"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Delivery Zone Add/Edit Popup Modal */}
      <DeliveryZoneModal
        isOpen={isZoneModalOpen}
        onClose={() => setIsZoneModalOpen(false)}
        onSubmit={handleZoneModalSubmit}
        zone={selectedZone}
        loading={zoneSaving}
      />
    </div>
  );
};

export default AdminShippingSettingsPage;
