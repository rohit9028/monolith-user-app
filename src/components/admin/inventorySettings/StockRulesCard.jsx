import { FiLayers } from "react-icons/fi";
import Input from "../../ui/Input";

const StockRulesCard = ({ register, errors }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiLayers className="text-ink" /> Stock Quantity Boundaries & Threshold Limits
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Define low stock warnings, out-of-stock triggers, and customer order item limits.
        </p>
      </div>

      <div className="space-y-4">
        {/* Row 1: Default & Min Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Default Initial Stock Quantity"
            type="number"
            placeholder="e.g. 50"
            {...register("defaultStockQuantity")}
            error={errors.defaultStockQuantity?.message}
          />

          <Input
            label="Minimum Safety Stock Reserve"
            type="number"
            placeholder="e.g. 0"
            {...register("minStockLimit")}
            error={errors.minStockLimit?.message}
          />
        </div>

        {/* Row 2: Low Stock & Out of Stock Thresholds */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Low Stock Warning Threshold *"
            type="number"
            placeholder="e.g. 5"
            {...register("lowStockThreshold", { required: "Low stock threshold is required" })}
            error={errors.lowStockThreshold?.message}
          />

          <Input
            label="Out of Stock Threshold"
            type="number"
            placeholder="e.g. 0"
            {...register("outOfStockThreshold")}
            error={errors.outOfStockThreshold?.message}
          />
        </div>

        {/* Row 3: Order Limits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Min Purchase Quantity Per Order"
            type="number"
            placeholder="e.g. 1"
            {...register("minPurchaseQtyPerOrder")}
            error={errors.minPurchaseQtyPerOrder?.message}
          />

          <Input
            label="Max Purchase Quantity Per Order *"
            type="number"
            placeholder="e.g. 10"
            {...register("maxPurchaseQtyPerOrder", { required: "Max purchase qty is required" })}
            error={errors.maxPurchaseQtyPerOrder?.message}
          />
        </div>
      </div>
    </div>
  );
};

export default StockRulesCard;
