import { useState, useCallback, useEffect } from "react";

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

/**
 * Custom hook to load and interact with Razorpay Checkout.
 * Dynamically loads the script on first use and exposes an `openCheckout` function.
 */
export const useRazorpay = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load script once
  useEffect(() => {
    if (window.Razorpay) {
      setIsLoaded(true);
      return;
    }

    const existing = document.querySelector(`script[src="${RAZORPAY_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener("load", () => setIsLoaded(true));
      return;
    }

    setIsLoading(true);
    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      setIsLoaded(true);
      setIsLoading(false);
    };
    script.onerror = () => {
      setIsLoading(false);
      console.error("Failed to load Razorpay checkout script");
    };
    document.body.appendChild(script);
  }, []);

  /**
   * Opens the Razorpay checkout modal.
   * @param {Object} options
   * @param {string} options.key           - Razorpay key ID
   * @param {number} options.amount        - Amount in paise
   * @param {string} options.currency      - e.g. "INR"
   * @param {string} options.orderId       - Razorpay order ID
   * @param {string} options.name          - Company name
   * @param {string} options.description   - Order description
   * @param {string} [options.image]       - Logo URL
   * @param {Object} [options.prefill]     - { name, email, contact }
   * @param {Object} [options.theme]       - { color }
   * @param {Function} options.onSuccess   - (response) => void
   * @param {Function} options.onFailure   - (error) => void
   * @param {Function} [options.onDismiss] - () => void
   */
  const openCheckout = useCallback(
    ({
      key,
      amount,
      currency = "INR",
      orderId,
      name = "MONOLITH",
      description = "Purchase from Monolith Store",
      image = "",
      prefill = {},
      theme = { color: "#0f172a" },
      onSuccess,
      onFailure,
      onDismiss,
    }) => {
      if (!window.Razorpay) {
        onFailure?.({ message: "Razorpay not loaded. Please try again." });
        return;
      }

      const options = {
        key,
        amount,
        currency,
        name,
        description,
        image,
        order_id: orderId,
        // Explicitly force UPI (Google Pay, PhonePe, Paytm, BHIM, QR Code Scan & Collect) at the top of Payment Options
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay via UPI / QR Code",
                instruments: [
                  {
                    method: "upi",
                    flows: ["qr", "intent", "collect"],
                    apps: ["google_pay", "phonepe", "paytm", "bhim"],
                  },
                ],
              },
            },
            sequence: ["block.upi", "block.default"],
          },
        },
        prefill: {
          name: prefill.name || "",
          email: prefill.email || "",
          contact: prefill.contact || "",
          method: "upi",
        },
        theme,
        handler: (response) => {
          // response.razorpay_payment_id, response.razorpay_order_id, response.razorpay_signature
          onSuccess?.(response);
        },
        modal: {
          ondismiss: () => {
            onDismiss?.();
          },
          escape: true,
          confirm_close: true,
          animation: true,
        },
        retry: {
          enabled: true,
          max_count: 3,
        },
      };

      try {
        const razorpayInstance = new window.Razorpay(options);
        razorpayInstance.on("payment.failed", (response) => {
          onFailure?.(response.error);
        });
        razorpayInstance.open();
      } catch (err) {
        onFailure?.(err);
      }
    },
    []
  );

  return { isLoaded, isLoading, openCheckout };
};
