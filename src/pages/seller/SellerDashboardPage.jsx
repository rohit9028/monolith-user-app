import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSellerMetrics, fetchSellerProducts, requestSellerPayout, registerSeller } from "../../redux/slices/sellerSlice";
import { Store, DollarSign, Package, TrendingUp, CheckCircle2, AlertCircle, Send } from "lucide-react";

const SellerDashboardPage = () => {
  const dispatch = useDispatch();
  const { metrics, products, loading } = useSelector((state) => state.seller);

  const [payoutAmount, setPayoutAmount] = useState("");
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [showRegForm, setShowRegForm] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [gstNumber, setGstNumber] = useState("");

  useEffect(() => {
    dispatch(fetchSellerMetrics());
    dispatch(fetchSellerProducts());
  }, [dispatch]);

  const handleRegister = async (e) => {
    e.preventDefault();
    await dispatch(registerSeller({ businessName, phone, taxInfo: { gstNumber } }));
    dispatch(fetchSellerMetrics());
  };

  const handlePayoutSubmit = async (e) => {
    e.preventDefault();
    if (payoutAmount) {
      await dispatch(requestSellerPayout(Number(payoutAmount)));
      setShowPayoutModal(false);
      setPayoutAmount("");
      dispatch(fetchSellerMetrics());
    }
  };

  if (!metrics && !loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6">
          <Store className="w-16 h-16 text-indigo-400 mx-auto" />
          <h1 className="text-2xl font-bold text-white">Become an E-Shop Vendor</h1>
          <p className="text-slate-400 text-sm">Register your business, list products, track orders, and request payouts.</p>

          {showRegForm ? (
            <form onSubmit={handleRegister} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Business / Brand Name</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Acme Traders"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Contact Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">GST / Tax ID Number</label>
                <input
                  type="text"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="22AAAAA0000A1Z5"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none"
                />
              </div>
              <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-sm">
                Submit Vendor Application
              </button>
            </form>
          ) : (
            <button onClick={() => setShowRegForm(true)} className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-sm">
              Apply Now
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Store className="w-8 h-8 text-indigo-400" /> Vendor Marketplace Dashboard
            </h1>
            <p className="text-slate-400 text-sm mt-1">Manage your catalog, sales earnings, and payouts.</p>
          </div>
          <button
            onClick={() => setShowPayoutModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition"
          >
            <Send className="w-4 h-4" /> Request Payout
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="text-slate-400 text-xs font-semibold uppercase">Available Payout Balance</div>
            <div className="text-3xl font-bold text-emerald-400 mt-2">₹{metrics?.availableBalance || 0}</div>
            <div className="text-xs text-slate-500 mt-1">Ready for transfer</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="text-slate-400 text-xs font-semibold uppercase">Total Sales Revenue</div>
            <div className="text-3xl font-bold text-white mt-2">₹{metrics?.totalRevenue || 0}</div>
            <div className="text-xs text-slate-500 mt-1">Net seller earnings</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="text-slate-400 text-xs font-semibold uppercase">Vendor Products</div>
            <div className="text-3xl font-bold text-indigo-400 mt-2">{metrics?.totalProducts || 0}</div>
            <div className="text-xs text-slate-500 mt-1">Listed in catalog</div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <div className="text-slate-400 text-xs font-semibold uppercase">Total Orders</div>
            <div className="text-3xl font-bold text-amber-400 mt-2">{metrics?.totalOrders || 0}</div>
            <div className="text-xs text-slate-500 mt-1">Items sold: {metrics?.totalItemsSold || 0}</div>
          </div>
        </div>

        {/* Products Scoped to Seller */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-400" /> Vendor Catalog Products
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Product Name</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-slate-500">No vendor products listed yet.</td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p._id} className="hover:bg-slate-800/40">
                      <td className="py-4 px-4 font-semibold text-white">{p.name}</td>
                      <td className="py-4 px-4 text-emerald-400 font-bold">₹{p.price}</td>
                      <td className="py-4 px-4">{p.stock} units</td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 text-xs rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payout Request Modal */}
      {showPayoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4">
            <h3 className="text-xl font-bold text-white">Request Payout</h3>
            <p className="text-xs text-slate-400">Available Payout Balance: ₹{metrics?.availableBalance || 0}</p>
            <form onSubmit={handlePayoutSubmit} className="space-y-4">
              <input
                type="number"
                required
                max={metrics?.availableBalance || 0}
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(e.target.value)}
                placeholder="Enter Payout Amount (₹)"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPayoutModal(false)}
                  className="flex-1 py-2 text-slate-400 hover:text-white border border-slate-800 rounded-lg text-sm"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-sm">
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboardPage;
