import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  FiDollarSign,
  FiTrendingUp,
  FiPieChart,
  FiRefreshCw,
  FiCreditCard,
  FiLock,
} from "react-icons/fi";
import SEO from "../../components/common/SEO";
import { fetchSellerEarnings, selectSellerEarnings } from "../../redux/slices/sellerSlice";
import { formatCurrency } from "../../utils/formatters";

const SellerEarningsPage = () => {
  const dispatch = useDispatch();
  const earnings = useSelector(selectSellerEarnings);
  const loading = useSelector((s) => s.seller.earningsLoading);

  useEffect(() => {
    dispatch(fetchSellerEarnings());
  }, [dispatch]);

  const grossRevenue = earnings?.grossRevenue ?? 0;
  const totalCommission = earnings?.totalCommission ?? 0;
  const totalRefunds = earnings?.totalRefunds ?? 0;
  const netEarnings = earnings?.netEarnings ?? 0;

  return (
    <>
      <SEO title="Earnings Breakdown — Seller Portal | E-Shop" description="View financial earnings and platform commission" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Financial Earnings & Breakdown
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              All financial snapshots calculated at order placement time.
            </p>
          </div>
          <button
            onClick={() => dispatch(fetchSellerEarnings())}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <FiRefreshCw size={13} />
            Refresh Financials
          </button>
        </div>

        {/* Balance cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className="p-5 rounded-2xl space-y-2"
            style={{
              background: "rgba(52,211,153,0.08)",
              border: "1px solid rgba(52,211,153,0.25)",
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#34d399" }}>
              Available Balance
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(earnings?.availableBalance ?? 0)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Eligible for instant payout request
            </p>
          </div>

          <div
            className="p-5 rounded-2xl space-y-2"
            style={{
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#f59e0b" }}>
              Pending Balance
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(earnings?.pendingBalance ?? 0)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Payout requests under admin review
            </p>
          </div>

          <div
            className="p-5 rounded-2xl space-y-2"
            style={{
              background: "rgba(139,92,246,0.08)",
              border: "1px solid rgba(139,92,246,0.25)",
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "#a78bfa" }}>
              Total Paid Out
            </span>
            <div className="text-3xl font-black" style={{ color: "#f1f5f9" }}>
              {formatCurrency(earnings?.paidBalance ?? 0)}
            </div>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              Lifetime completed bank transfers
            </p>
          </div>
        </div>

        {/* Calculation breakdown statement */}
        <div
          className="p-6 rounded-3xl space-y-5"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex items-center justify-between pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 className="text-base font-bold flex items-center gap-2" style={{ color: "#f1f5f9" }}>
              <FiPieChart size={16} style={{ color: "#a78bfa" }} />
              Net Earnings Statement
            </h2>
            <span className="text-xs flex items-center gap-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              <FiLock size={11} /> Server-Validated Snapshots
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2">
              <span style={{ color: "rgba(255,255,255,0.6)" }}>Gross Marketplace Sales</span>
              <span className="font-bold" style={{ color: "#f1f5f9" }}>
                {formatCurrency(grossRevenue)}
              </span>
            </div>

            <div className="flex justify-between py-2">
              <span style={{ color: "#ef4444" }}>Platform Commission Fees</span>
              <span className="font-bold" style={{ color: "#ef4444" }}>
                -{formatCurrency(totalCommission)}
              </span>
            </div>

            {totalRefunds > 0 && (
              <div className="flex justify-between py-2">
                <span style={{ color: "#ef4444" }}>Refunds & Returns</span>
                <span className="font-bold" style={{ color: "#ef4444" }}>
                  -{formatCurrency(totalRefunds)}
                </span>
              </div>
            )}

            <div
              className="flex justify-between py-4 text-base font-black pt-4"
              style={{ borderTop: "2px border-dashed rgba(255,255,255,0.1)" }}
            >
              <span style={{ color: "#f1f5f9" }}>Net Seller Earnings</span>
              <span style={{ color: "#34d399" }}>
                {formatCurrency(netEarnings)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerEarningsPage;
