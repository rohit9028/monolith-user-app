import { useState, useRef, useCallback, useEffect } from "react";
import { FiTag, FiX, FiCheck, FiLoader, FiChevronDown, FiChevronUp, FiPercent, FiGift } from "react-icons/fi";
import { useCart } from "../../hooks/useCart";
import { useDebounce } from "../../hooks/useDebounce";
import { validateCoupon, getAvailableCoupons } from "../../services/coupon.service";

const CouponBox = ({ subtotal = 0 }) => {
  const { cart, applyCoupon, removeCoupon, actionLoading } = useCart();
  const activeCoupon = cart?.coupon?.code;

  const [code, setCode] = useState("");
  const [validationState, setValidationState] = useState(null); // null | "validating" | "valid" | "invalid"
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(null);
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  const debouncedCode = useDebounce(code, 600);

  // Fetch available promo coupons from backend on mount
  useEffect(() => {
    const fetchAvailable = async () => {
      try {
        const res = await getAvailableCoupons();
        const fetched = res.data?.data?.coupons || [];
        setAvailableCoupons(fetched);
        if (fetched.length > 0) {
          setIsDropdownOpen(true);
        }
      } catch (err) {
        // silent fallback
      }
    };
    fetchAvailable();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auto-validate after user stops typing
  useEffect(() => {
    if (!debouncedCode || debouncedCode.length < 3) {
      setValidationState(null);
      setPreview(null);
      return;
    }
    if (activeCoupon) return; // already applied

    const validate = async () => {
      setValidationState("validating");
      try {
        const res = await validateCoupon(debouncedCode.toUpperCase(), subtotal);
        const data = res.data.data;
        setValidationState("valid");
        setMessage(`✓ ${data.description || "Valid coupon"} — saves ₹${data.discountAmount}`);
        setPreview(data);
      } catch (err) {
        setValidationState("invalid");
        setMessage(err.message || "Invalid coupon");
        setPreview(null);
      }
    };
    validate();
  }, [debouncedCode, subtotal, activeCoupon]);

  const handleApply = useCallback(async (customCode) => {
    const applyCode = customCode || code;
    if (!applyCode) return;
    await applyCoupon(applyCode.toUpperCase());
    setCode("");
    setValidationState(null);
    setPreview(null);
    setIsDropdownOpen(false);
  }, [code, applyCoupon]);

  const handleSelectFromDropdown = (couponCode) => {
    setCode(couponCode);
    setIsDropdownOpen(false);
    handleApply(couponCode);
  };

  const handleRemove = useCallback(() => {
    removeCoupon();
    setCode("");
    setValidationState(null);
    setPreview(null);
    setMessage("");
  }, [removeCoupon]);

  // Already applied
  if (activeCoupon) {
    return (
      <div className="border border-emerald-500/30 bg-emerald-500/10 rounded-xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FiTag className="text-emerald-400" size={16} />
          <div>
            <p className="text-sm font-semibold text-emerald-400">
              Coupon <code className="bg-emerald-500/20 px-1.5 rounded text-emerald-300">{activeCoupon}</code> applied
            </p>
            <p className="text-xs text-emerald-300/70">Discount reflected in summary</p>
          </div>
        </div>
        <button
          onClick={handleRemove}
          className="text-white/50 hover:text-red-400 transition-colors ml-3"
          aria-label="Remove coupon"
        >
          <FiX size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 relative" ref={dropdownRef}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-white/70 flex items-center gap-2">
          <FiTag size={14} />
          Apply Coupon Code
        </label>

        {availableCoupons.length > 0 && (
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 transition-colors"
          >
            <span>View Coupons ({availableCoupons.length})</span>
            {isDropdownOpen ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
          </button>
        )}
      </div>

      <div className="flex gap-2 relative">
        <input
          ref={inputRef}
          id="coupon-input"
          type="text"
          value={code}
          onFocus={() => availableCoupons.length > 0 && setIsDropdownOpen(true)}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && validationState === "valid" && handleApply()}
          placeholder="Click or enter code (e.g. WELCOME50)"
          maxLength={20}
          className={`
            flex-1 px-4 py-2.5 rounded-xl text-sm font-mono font-semibold tracking-wider
            bg-white/5 border text-white placeholder:text-white/30
            focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all
            ${validationState === "valid" ? "border-emerald-500/50 bg-emerald-500/5" : ""}
            ${validationState === "invalid" ? "border-red-500/50 bg-red-500/5" : ""}
            ${!validationState ? "border-white/20" : ""}
          `}
        />
        <button
          id="coupon-apply-btn"
          onClick={() => handleApply()}
          disabled={!code || actionLoading}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
        >
          Apply
        </button>
      </div>

      {/* Validation feedback */}
      {validationState === "validating" && (
        <p className="text-xs text-white/50 flex items-center gap-1 animate-pulse">
          <FiLoader size={11} className="animate-spin" /> Checking coupon…
        </p>
      )}
      {validationState === "valid" && (
        <p className="text-xs text-emerald-400 flex items-center gap-1">
          <FiCheck size={11} /> {message}
        </p>
      )}
      {validationState === "invalid" && (
        <p className="text-xs text-red-400 flex items-center gap-1">
          <FiX size={11} /> {message}
        </p>
      )}

      {/* Interactive Dropdown Menu of Active Coupons */}
      {isDropdownOpen && availableCoupons.length > 0 && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-[#1a1926] border border-purple-500/30 rounded-xl shadow-2xl overflow-hidden divide-y divide-white/10 animate-fadeIn">
          <div className="px-4 py-2.5 bg-purple-950/60 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <FiGift size={13} /> Active Store Coupons — Select to Apply
            </span>
            <button
              type="button"
              onClick={() => setIsDropdownOpen(false)}
              className="text-white/50 hover:text-white"
            >
              <FiX size={14} />
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto">
            {availableCoupons.map((c) => (
              <div
                key={c._id || c.code}
                onClick={() => handleSelectFromDropdown(c.code)}
                className="p-3 hover:bg-purple-600/20 cursor-pointer transition-colors flex items-center justify-between gap-3 group"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-white bg-purple-500/20 border border-purple-400/40 px-2 py-0.5 rounded group-hover:bg-purple-500 group-hover:text-white transition-colors">
                      {c.code}
                    </span>
                    <span className="text-[10px] font-bold uppercase text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                      {c.discountType === "percentage"
                        ? `${c.discountValue}% OFF`
                        : c.discountType === "flat"
                        ? `₹${c.discountValue} FLAT`
                        : "FREE SHIPPING"}
                    </span>
                  </div>
                  <p className="text-xs text-white/80 font-medium truncate">{c.description || `${c.code} Promo Offer`}</p>
                  {c.minimumPurchase > 0 && (
                    <p className="text-[10px] text-white/40 font-mono">Min order: ₹{c.minimumPurchase}</p>
                  )}
                </div>

                <button
                  type="button"
                  className="px-3 py-1.5 rounded-lg bg-purple-600 group-hover:bg-purple-500 text-white text-xs font-bold shrink-0 transition-colors"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponBox;
