import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiCreditCard, FiSmartphone, FiShield, FiLock } from "react-icons/fi";
import Loader from "../ui/Loader";

const CARD_BRANDS = ["Visa", "MasterCard", "RuPay", "Amex", "Discover"];

const PaymentMethodModal = ({ isOpen, onClose, onSubmit, loading = false }) => {
  const [methodType, setMethodType] = useState("card");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      cardHolderName: "",
      cardNumber: "",
      expiryMonth: "12",
      expiryYear: "2028",
      cardBrand: "Visa",
      upiId: "",
      isDefault: false,
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        cardHolderName: "",
        cardNumber: "",
        expiryMonth: "12",
        expiryYear: "2028",
        cardBrand: "Visa",
        upiId: "",
        isDefault: false,
      });
      setMethodType("card");
    }
  }, [isOpen, reset]);

  if (!isOpen) return null;

  const handleFormSubmit = (data) => {
    onSubmit({
      ...data,
      type: methodType,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-white border border-ink max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
        >
          <FiX size={18} />
        </button>

        {/* Modal Header */}
        <div>
          <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2 tracking-tight">
            <FiCreditCard className="text-ink" /> Add Payment Method
          </h2>
          <p className="text-xs text-muted mt-1">
            Save a payment method for 1-click checkout. Tokenized and SSL encrypted.
          </p>
        </div>

        {/* Payment Method Type Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-paper border border-line">
          <button
            type="button"
            onClick={() => setMethodType("card")}
            className={`flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
              methodType === "card"
                ? "bg-ink text-white border-ink shadow-sm"
                : "text-ink border-transparent hover:bg-white"
            }`}
          >
            <FiCreditCard size={14} /> Credit / Debit Card
          </button>
          <button
            type="button"
            onClick={() => setMethodType("upi")}
            className={`flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider transition-all border ${
              methodType === "upi"
                ? "bg-ink text-white border-ink shadow-sm"
                : "text-ink border-transparent hover:bg-white"
            }`}
          >
            <FiSmartphone size={14} /> UPI VPA ID
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {methodType === "card" ? (
            <>
              <div>
                <label className="label-caps block mb-1.5">
                  Cardholder Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  {...register("cardHolderName", {
                    required: methodType === "card" ? "Cardholder name is required" : false,
                  })}
                  className="input-field"
                />
                {errors.cardHolderName && (
                  <p className="text-xs text-rose-600 font-semibold mt-1">{errors.cardHolderName.message}</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="label-caps block mb-1.5">
                    Card Number (Last 4 Digits Only) *
                  </label>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="4242 or 16-digit card #"
                    {...register("cardNumber", {
                      required: methodType === "card" ? "Card number is required" : false,
                    })}
                    className="input-field font-mono"
                  />
                </div>

                <div>
                  <label className="label-caps block mb-1.5">
                    Card Network
                  </label>
                  <select
                    {...register("cardBrand")}
                    className="input-field"
                  >
                    {CARD_BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-caps block mb-1.5">
                    Expiry Month
                  </label>
                  <select
                    {...register("expiryMonth")}
                    className="input-field"
                  >
                    {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label-caps block mb-1.5">
                    Expiry Year
                  </label>
                  <select
                    {...register("expiryYear")}
                    className="input-field"
                  >
                    {["2026", "2027", "2028", "2029", "2030", "2031", "2032"].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="label-caps block mb-1.5">
                UPI Virtual Payment Address (VPA ID) *
              </label>
              <input
                type="text"
                placeholder="e.g. john@okicici, mobile@upi"
                {...register("upiId", {
                  required: methodType === "upi" ? "UPI ID is required" : false,
                  pattern: {
                    value: /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/,
                    message: "Please enter a valid UPI VPA ID (e.g. user@upi)",
                  },
                })}
                className="input-field font-mono"
              />
              {errors.upiId && <p className="text-xs text-rose-600 font-semibold mt-1">{errors.upiId.message}</p>}
            </div>
          )}

          {/* PCI Compliance Note */}
          <div className="p-3 bg-paper border border-line flex items-center gap-2 text-xs text-ink">
            <FiLock size={14} className="shrink-0" />
            <span>PCI-DSS Compliant: We never store your full card number or CVV.</span>
          </div>

          {/* Set Default Checkbox */}
          <label className="flex items-center gap-2.5 cursor-pointer pt-1 select-none">
            <input
              type="checkbox"
              {...register("isDefault")}
              className="w-4 h-4 accent-black"
            />
            <span className="text-xs font-semibold text-ink">Set as default payment method</span>
          </label>

          {/* Submit Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-line">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline text-xs py-2 px-4"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-xs py-2 px-5"
            >
              {loading ? <Loader size="sm" /> : <FiShield size={14} />}
              <span>{loading ? "Saving Method..." : "Save Payment Method"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentMethodModal;
