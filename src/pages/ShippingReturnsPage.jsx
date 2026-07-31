import { FiTruck, FiRefreshCw, FiShield, FiHelpCircle } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";

const ShippingReturnsPage = () => {
  return (
    <div className="container-app py-8 space-y-10 max-w-4xl mx-auto">
      <SEO title="Shipping & Returns — MONOLITH" description="Learn about our 7-day hassle free returns and nationwide shipping rates." />
      <Breadcrumb items={[{ label: "Support" }, { label: "Shipping & Returns" }]} />

      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold font-display">Shipping & Returns Policy</h1>
        <p className="text-muted text-sm sm:text-base max-w-xl mx-auto">
          Fast nationwide delivery, transparent shipping costs, and a simple 7-day return policy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-paper border border-line p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-500/10 text-blue-600 rounded-lg flex items-center justify-center">
              <FiTruck size={22} />
            </div>
            <h2 className="text-lg font-bold font-display">Nationwide Shipping Rates</h2>
          </div>

          <ul className="space-y-3 text-sm text-muted">
            <li className="flex justify-between pb-2 border-b border-line">
              <span className="font-semibold text-ink">Standard Delivery (3-5 Days)</span>
              <span className="font-mono text-emerald-600 font-bold">FREE over ₹999 (else ₹49)</span>
            </li>
            <li className="flex justify-between pb-2 border-b border-line">
              <span className="font-semibold text-ink">Express Shipping (1-2 Days)</span>
              <span className="font-mono text-ink font-bold">₹149</span>
            </li>
            <li className="flex justify-between pb-2 border-b border-line">
              <span className="font-semibold text-ink">Overnight Express (24 Hours)</span>
              <span className="font-mono text-ink font-bold">₹299</span>
            </li>
          </ul>
        </div>

        <div className="bg-paper border border-line p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center">
              <FiRefreshCw size={22} />
            </div>
            <h2 className="text-lg font-bold font-display">7-Day Easy Returns</h2>
          </div>

          <ul className="space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>7-day return window from the date of order delivery.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>Instant credit to your Monolith E-Wallet balance upon return approval.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>Free doorstep pickup for defective or damaged items.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-paper border border-line p-6 sm:p-8 rounded-xl space-y-4">
        <h2 className="text-xl font-bold font-display flex items-center gap-2">
          <FiShield className="text-accent" /> Return Process Steps
        </h2>
        <ol className="space-y-3 text-sm text-muted list-decimal list-inside leading-relaxed">
          <li>Go to <strong>My Orders</strong> in your account settings.</li>
          <li>Select the delivered order you wish to return and click <strong>Request Return / Refund</strong>.</li>
          <li>Choose your return reason and upload an optional image of the item.</li>
          <li>Our courier partner will pick up the package within 24-48 hours.</li>
          <li>Upon quality verification, refund is immediately credited to your E-Wallet or original payment method!</li>
        </ol>
      </div>
    </div>
  );
};

export default ShippingReturnsPage;
