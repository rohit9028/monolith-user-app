import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiTag, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import CouponAnalyticsHeader from "../../components/admin/couponSettings/CouponAnalyticsHeader";
import CouponsTable from "../../components/admin/couponSettings/CouponsTable";
import CouponModal from "../../components/admin/couponSettings/CouponModal";
import OffersGrid from "../../components/admin/couponSettings/OffersGrid";
import OfferModal from "../../components/admin/couponSettings/OfferModal";
import ReferralLoyaltyCard from "../../components/admin/couponSettings/ReferralLoyaltyCard";
import StackingRulesCard from "../../components/admin/couponSettings/StackingRulesCard";
import {
  fetchCoupons,
  createCouponAsync,
  updateCouponAsync,
  deleteCouponAsync,
  toggleCouponStatusAsync,
  fetchOffers,
  createOfferAsync,
  updateOfferAsync,
  deleteOfferAsync,
  fetchRewardSettings,
  updateRewardSettingsAsync,
  selectCoupons,
  selectOffers,
  selectRewardSettings,
  selectCouponAnalytics,
  selectCouponSettingsLoading,
  selectCouponSettingsUpdating,
} from "../../redux/slices/couponSettingsSlice";

const AdminCouponSettingsPage = () => {
  const dispatch = useDispatch();
  const coupons = useSelector(selectCoupons);
  const offers = useSelector(selectOffers);
  const rewardSettings = useSelector(selectRewardSettings);
  const analytics = useSelector(selectCouponAnalytics);
  const loading = useSelector(selectCouponSettingsLoading);
  const updating = useSelector(selectCouponSettingsUpdating);

  // Modals state
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [couponSaving, setCouponSaving] = useState(false);

  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [offerSaving, setOfferSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchCoupons());
    dispatch(fetchOffers());
    dispatch(fetchRewardSettings());
  }, [dispatch]);

  useEffect(() => {
    if (rewardSettings) {
      reset({
        enableReferralProgram: rewardSettings.enableReferralProgram ?? true,
        referrerRewardAmount: rewardSettings.referrerRewardAmount ?? 100,
        referredUserDiscount: rewardSettings.referredUserDiscount ?? 100,
        referralValidityDays: rewardSettings.referralValidityDays ?? 30,
        rewardPointsMultiplier: rewardSettings.rewardPointsMultiplier ?? 1,
        doubleRewardCampaign: rewardSettings.doubleRewardCampaign ?? false,
        birthdayDiscountPercentage: rewardSettings.birthdayDiscountPercentage ?? 15,
        anniversaryDiscountPercentage: rewardSettings.anniversaryDiscountPercentage ?? 20,
        allowMultipleCoupons: rewardSettings.allowMultipleCoupons ?? false,
        preventCouponStacking: rewardSettings.preventCouponStacking ?? true,
        autoApplyBestCoupon: rewardSettings.autoApplyBestCoupon ?? true,
      });
    }
  }, [rewardSettings, reset]);

  const onSubmit = async (data) => {
    await dispatch(updateRewardSettingsAsync(data));
  };

  // Coupon Actions
  const handleAddCoupon = () => {
    setSelectedCoupon(null);
    setIsCouponModalOpen(true);
  };

  const handleEditCoupon = (coupon) => {
    setSelectedCoupon(coupon);
    setIsCouponModalOpen(true);
  };

  const handleDeleteCoupon = (id) => {
    if (window.confirm("Are you sure you want to delete this coupon code?")) {
      dispatch(deleteCouponAsync(id));
    }
  };

  const handleToggleCouponStatus = (id) => {
    dispatch(toggleCouponStatusAsync(id));
  };

  const handleCouponModalSubmit = async (data) => {
    setCouponSaving(true);
    if (selectedCoupon) {
      await dispatch(updateCouponAsync({ id: selectedCoupon._id, couponData: data }));
    } else {
      await dispatch(createCouponAsync(data));
    }
    setCouponSaving(false);
    setIsCouponModalOpen(false);
  };

  // Offer Actions
  const handleAddOffer = () => {
    setSelectedOffer(null);
    setIsOfferModalOpen(true);
  };

  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);
    setIsOfferModalOpen(true);
  };

  const handleDeleteOffer = (id) => {
    if (window.confirm("Are you sure you want to delete this offer campaign?")) {
      dispatch(deleteOfferAsync(id));
    }
  };

  const handleOfferModalSubmit = async (data) => {
    setOfferSaving(true);
    if (selectedOffer) {
      await dispatch(updateOfferAsync({ id: selectedOffer._id, offerData: data }));
    } else {
      await dispatch(createOfferAsync(data));
    }
    setOfferSaving(false);
    setIsOfferModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Coupons & Offers Settings — Admin Dashboard" description="Manage discount coupons, flash sales, referral rewards, and coupon stacking rules." />

      {/* Top Admin Settings Navigation Tabs */}
      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiTag className="text-ink" /> Admin Coupons & Offers Settings
          </h1>
          <p className="text-muted text-sm mt-1">
            Manage promotional coupon codes, Flash Sale campaigns, Referral bonuses, Loyalty points, and Stacking rules.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving Settings..." : "Save Reward Settings"}</span>
        </button>
      </div>

      {/* Analytics Summary */}
      <CouponAnalyticsHeader analytics={analytics} />

      {loading && !coupons ? (
        <div className="space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-paper border border-line animate-pulse" />
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          {/* Section 1: Coupons Table CRUD */}
          <CouponsTable
            coupons={coupons}
            onAddCoupon={handleAddCoupon}
            onEditCoupon={handleEditCoupon}
            onDeleteCoupon={handleDeleteCoupon}
            onToggleStatus={handleToggleCouponStatus}
          />

          {/* Section 2: Promotional Offer Campaigns */}
          <OffersGrid
            offers={offers}
            onAddOffer={handleAddOffer}
            onEditOffer={handleEditOffer}
            onDeleteOffer={handleDeleteOffer}
          />

          {/* Section 3: Referral & Loyalty Rewards */}
          <ReferralLoyaltyCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 4: Stacking Rules & Auto-Apply */}
          <StackingRulesCard watch={watch} setValue={setValue} />

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => {
                dispatch(fetchCoupons());
                dispatch(fetchOffers());
                dispatch(fetchRewardSettings());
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
              <span>{updating ? "Saving Settings..." : "Save Reward & Stacking Settings"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Coupon Modal */}
      <CouponModal
        isOpen={isCouponModalOpen}
        onClose={() => setIsCouponModalOpen(false)}
        onSubmit={handleCouponModalSubmit}
        coupon={selectedCoupon}
        loading={couponSaving}
      />

      {/* Offer Campaign Modal */}
      <OfferModal
        isOpen={isOfferModalOpen}
        onClose={() => setIsOfferModalOpen(false)}
        onSubmit={handleOfferModalSubmit}
        offer={selectedOffer}
        loading={offerSaving}
      />
    </div>
  );
};

export default AdminCouponSettingsPage;
