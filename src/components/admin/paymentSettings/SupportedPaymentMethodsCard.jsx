import { FiCheckSquare } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";

const SupportedPaymentMethodsCard = ({ watch, setValue }) => {
  const enableCOD = watch("enableCOD", true);
  const enableUPI = watch("enableUPI", true);
  const enableCards = watch("enableCards", true);
  const enableNetBanking = watch("enableNetBanking", true);
  const enableWallet = watch("enableWallet", true);
  const enableEMI = watch("enableEMI", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiCheckSquare className="text-ink" /> Supported Checkout Payment Methods
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Select which payment methods customers can choose during checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <NotificationToggle
          label="Cash on Delivery (COD)"
          description="Allow doorstep cash payments on order delivery"
          checked={enableCOD}
          onChange={(val) => setValue("enableCOD", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="UPI Payments (GPay, PhonePe, Paytm)"
          description="Instant QR and VPA checkout"
          checked={enableUPI}
          onChange={(val) => setValue("enableUPI", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Credit & Debit Cards"
          description="Visa, MasterCard, RuPay, Amex"
          checked={enableCards}
          onChange={(val) => setValue("enableCards", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Net Banking"
          description="50+ major Indian banks supported"
          checked={enableNetBanking}
          onChange={(val) => setValue("enableNetBanking", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="E-Shop Wallet Balance"
          description="Instant 1-click checkout using store wallet funds"
          checked={enableWallet}
          onChange={(val) => setValue("enableWallet", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="EMI Installments (Optional)"
          description="Credit card and cardless EMI options"
          checked={enableEMI}
          onChange={(val) => setValue("enableEMI", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default SupportedPaymentMethodsCard;
