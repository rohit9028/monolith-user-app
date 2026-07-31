import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createGiftCardOrderAsync,
  verifyGiftCardPurchaseAsync,
  checkGiftCardBalance,
  claimGiftCardToWallet,
} from "../redux/slices/giftCardSlice";
import toast from "react-hot-toast";
import { Gift, CheckCircle, Search, Sparkles } from "lucide-react";
import { useRazorpay } from "../hooks/useRazorpay";
import { useAuth } from "../hooks/useAuth";

const GiftCardPage = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { openCheckout } = useRazorpay();
  const { activeCardDetails, loading: reduxLoading } = useSelector((state) => state.giftCard);

  const [amount, setAmount] = useState(1000);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("Happy Shopping!");
  const [checkCode, setCheckCode] = useState("");
  const [purchasedCard, setPurchasedCard] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePurchase = async (e) => {
    e.preventDefault();
    if (!recipientName || !recipientEmail) {
      return toast.error("Please fill recipient name and email");
    }

    setIsProcessing(true);
    const giftCardData = {
      amount,
      recipientName,
      recipientEmail,
      message,
      design: "festive",
    };

    try {
      // Step 1: Create Razorpay order on backend
      const orderRes = await dispatch(createGiftCardOrderAsync(giftCardData)).unwrap();

      if (!orderRes || !orderRes.key) {
        toast.error("Payment gateway not configured");
        setIsProcessing(false);
        return;
      }

      // Step 2: Launch Official Razorpay Checkout Modal
      openCheckout({
        key: orderRes.key,
        amount: orderRes.amount,
        currency: orderRes.currency || "INR",
        orderId: orderRes.razorpayOrderId,
        name: "MONOLITH",
        description: `Digital Gift Card — ₹${amount}`,
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.phone || "",
        },
        theme: { color: "#f59e0b" },
        onSuccess: async (response) => {
          try {
            // Step 3: Verify payment & issue gift card
            const verifyRes = await dispatch(
              verifyGiftCardPurchaseAsync({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                ...giftCardData,
              })
            ).unwrap();

            toast.success("Payment successful! Gift Card issued 🎉");
            setPurchasedCard(verifyRes.giftCard);
          } catch (err) {
            toast.error(typeof err === "string" ? err : err?.message || "Gift Card issuance failed");
          } finally {
            setIsProcessing(false);
          }
        },
        onFailure: (error) => {
          toast.error(error?.description || "Payment failed. Please try again.");
          setIsProcessing(false);
        },
        onDismiss: () => {
          toast("Payment cancelled", { icon: "⚠️" });
          setIsProcessing(false);
        },
      });
    } catch (err) {
      toast.error(typeof err === "string" ? err : err?.message || "Failed to initiate gift card order");
      setIsProcessing(false);
    }
  };

  const handleCheck = (e) => {
    e.preventDefault();
    if (checkCode) {
      dispatch(checkGiftCardBalance(checkCode));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 space-y-10">
      <div className="max-w-6xl mx-auto space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Gift className="w-8 h-8 text-amber-400" /> Digital Gift Cards
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Send instant e-gift cards with custom messages and valid for 1 year.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Purchase Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Send a Gift Card
            </h2>

            {purchasedCard ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl p-6 text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-xl font-bold text-white">Gift Card Purchased!</h3>
                <p className="text-slate-300 text-sm">
                  Card code: <span className="font-mono text-emerald-400 font-bold">{purchasedCard.code}</span>
                </p>
                <p className="text-xs text-slate-400">Recipient email: {purchasedCard.recipientEmail}</p>
                <button
                  onClick={() => setPurchasedCard(null)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg"
                >
                  Send Another Gift Card
                </button>
              </div>
            ) : (
              <form onSubmit={handlePurchase} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Select Amount (₹)</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[500, 1000, 2000, 5000].map((val) => (
                      <button
                        type="button"
                        key={val}
                        onClick={() => setAmount(val)}
                        className={`py-2 text-sm font-bold rounded-lg border ${
                          amount === val ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
                        }`}
                      >
                        ₹{val}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Recipient Name</label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Friend's Name"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Recipient Email</label>
                  <input
                    type="email"
                    required
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="friend@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Personalized Message</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isProcessing || reduxLoading}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-sm transition disabled:opacity-50"
                >
                  {isProcessing || reduxLoading ? "Opening Razorpay..." : `Purchase Gift Card (₹${amount})`}
                </button>
              </form>
            )}
          </div>

          {/* Balance Checker & Preview */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-amber-600/30 to-purple-900/40 border border-amber-500/30 rounded-2xl p-8 text-slate-100 space-y-4 shadow-xl">
              <div className="text-xs uppercase tracking-widest text-amber-400 font-bold">Preview Gift Card</div>
              <div className="text-3xl font-extrabold text-white">E-Shop Digital Voucher</div>
              <div className="text-4xl font-bold text-amber-300">₹{amount}</div>
              <div className="text-sm text-slate-300 italic">"{message}"</div>
              <div className="text-xs text-slate-400 pt-4 border-t border-slate-800">To: {recipientName || "Recipient Name"}</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Search className="w-5 h-5 text-indigo-400" /> Check Gift Card Balance
              </h2>
              <form onSubmit={handleCheck} className="flex gap-3">
                <input
                  type="text"
                  value={checkCode}
                  onChange={(e) => setCheckCode(e.target.value)}
                  placeholder="Enter Code (e.g. GC-XXXX-XXXX)"
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none"
                />
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg text-sm">
                  Check
                </button>
              </form>

              {activeCardDetails && (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-3 text-sm">
                  <div className="text-emerald-400 font-bold">Active Gift Card Voucher</div>
                  <div>Code: <span className="font-mono text-white">{activeCardDetails.code}</span></div>
                  <div>Available Balance: <span className="font-bold text-white">₹{activeCardDetails.balance}</span></div>
                  {activeCardDetails.balance > 0 && (
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await dispatch(claimGiftCardToWallet(activeCardDetails.code));
                        if (claimGiftCardToWallet.fulfilled.match(res)) {
                          toast.success(res.payload.message || "Claimed to wallet!");
                          dispatch(checkGiftCardBalance(activeCardDetails.code));
                          const { fetchWalletSummary, fetchWalletTransactions } = await import("../redux/slices/walletSlice");
                          dispatch(fetchWalletSummary());
                          dispatch(fetchWalletTransactions({ page: 1, limit: 20 }));
                        } else {
                          toast.error(res.payload || "Failed to claim");
                        }
                      }}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs transition shadow-lg shadow-emerald-600/20"
                    >
                      Claim & Add ₹{activeCardDetails.balance} to Wallet
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftCardPage;
