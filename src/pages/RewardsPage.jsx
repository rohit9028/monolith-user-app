import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiAward } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import WalletCard from "../components/rewards/WalletCard";
import LoyaltyTierCard from "../components/rewards/LoyaltyTierCard";
import MembershipCard from "../components/rewards/MembershipCard";
import GiftCardRedeemForm from "../components/rewards/GiftCardRedeemForm";
import ReferralCard from "../components/rewards/ReferralCard";
import {
  fetchRewardsOverview,
  fetchWalletHistory,
  redeemGiftCardAsync,
  upgradeMembershipAsync,
  renewMembershipAsync,
  cancelMembershipAsync,
  fetchReferrals,
  selectUserRewards,
  selectRewardBenefits,
  selectWalletHistory,
  selectReferralData,
  selectRewardsLoading,
  selectRedeemLoading,
} from "../redux/slices/rewardsSlice";

const RewardsPage = () => {
  const dispatch = useDispatch();
  const rewards = useSelector(selectUserRewards);
  const benefits = useSelector(selectRewardBenefits);
  const walletHistory = useSelector(selectWalletHistory);
  const referrals = useSelector(selectReferralData);
  const loading = useSelector(selectRewardsLoading);
  const redeemLoading = useSelector(selectRedeemLoading);

  useEffect(() => {
    dispatch(fetchRewardsOverview());
    dispatch(fetchWalletHistory());
    dispatch(fetchReferrals());
  }, [dispatch]);

  const handleRedeemGiftCard = (code) => {
    dispatch(redeemGiftCardAsync(code));
  };

  const handleUpgradeMembership = (plan) => {
    dispatch(upgradeMembershipAsync(plan));
  };

  const handleRenewMembership = () => {
    dispatch(renewMembershipAsync());
  };

  const handleCancelMembership = () => {
    dispatch(cancelMembershipAsync());
  };

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto font-sans">
      <SEO
        title="Rewards & Membership — Monolith"
        description="Manage your wallet balance, reward points, Prime membership, and referral bonuses."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Rewards & Membership", to: "/rewards" },
        ]}
      />

      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center gap-3">
            <FiAward className="text-pink-500" /> Rewards, Wallet & Membership
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Track your wallet balance, reward points, VIP tier status, gift cards, and referral earnings.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-44 bg-[#121326] border border-white/10 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Section 1: Wallet & Points Summary */}
          <WalletCard
            walletBalance={rewards?.walletBalance || 0}
            rewardPoints={rewards?.rewardPoints || 0}
            transactions={walletHistory}
          />

          {/* Section 2: Loyalty Tier Progress */}
          <LoyaltyTierCard
            tier={rewards?.loyaltyTier || "Bronze"}
            points={rewards?.tierPoints || 0}
            benefits={benefits}
          />

          {/* Section 3: Prime Membership Management */}
          <MembershipCard
            membership={rewards?.membership}
            onUpgrade={handleUpgradeMembership}
            onRenew={handleRenewMembership}
            onCancel={handleCancelMembership}
          />

          {/* Section 4: Gift Card Redemption */}
          <GiftCardRedeemForm
            onRedeem={handleRedeemGiftCard}
            loading={redeemLoading}
          />

          {/* Section 5: Referral & Earn Program */}
          <ReferralCard referralData={referrals} />
        </div>
      )}
    </div>
  );
};

export default RewardsPage;
