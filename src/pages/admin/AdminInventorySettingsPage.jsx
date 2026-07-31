import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiPackage, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import InventoryManagementCard from "../../components/admin/inventorySettings/InventoryManagementCard";
import StockRulesCard from "../../components/admin/inventorySettings/StockRulesCard";
import SKUBarcodeCard from "../../components/admin/inventorySettings/SKUBarcodeCard";
import WarehouseTable from "../../components/admin/inventorySettings/WarehouseTable";
import WarehouseModal from "../../components/admin/inventorySettings/WarehouseModal";
import ProductVisibilityReservationCard from "../../components/admin/inventorySettings/ProductVisibilityReservationCard";
import InventoryAlertsCard from "../../components/admin/inventorySettings/InventoryAlertsCard";
import {
  fetchInventorySettings,
  updateInventorySettingsAsync,
  fetchWarehouses,
  createWarehouseAsync,
  updateWarehouseAsync,
  deleteWarehouseAsync,
  selectInventorySettings,
  selectWarehouses,
  selectInventorySettingsLoading,
  selectInventorySettingsUpdating,
} from "../../redux/slices/inventorySettingsSlice";

const AdminInventorySettingsPage = () => {
  const dispatch = useDispatch();
  const settings = useSelector(selectInventorySettings);
  const warehouses = useSelector(selectWarehouses);
  const loading = useSelector(selectInventorySettingsLoading);
  const updating = useSelector(selectInventorySettingsUpdating);

  const [isWarehouseModalOpen, setIsWarehouseModalOpen] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [warehouseSaving, setWarehouseSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchInventorySettings());
    dispatch(fetchWarehouses());
  }, [dispatch]);

  useEffect(() => {
    if (settings) {
      reset({
        enableInventoryTracking: settings.enableInventoryTracking ?? true,
        enableStockManagement: settings.enableStockManagement ?? true,
        autoDeductStockOnOrder: settings.autoDeductStockOnOrder ?? true,
        restoreStockOnCancel: settings.restoreStockOnCancel ?? true,
        restoreStockOnReturn: settings.restoreStockOnReturn ?? true,
        allowBackorders: settings.allowBackorders ?? false,
        allowPreOrders: settings.allowPreOrders ?? false,
        defaultStockQuantity: settings.defaultStockQuantity ?? 50,
        minStockLimit: settings.minStockLimit ?? 0,
        lowStockThreshold: settings.lowStockThreshold ?? 5,
        outOfStockThreshold: settings.outOfStockThreshold ?? 0,
        maxPurchaseQtyPerOrder: settings.maxPurchaseQtyPerOrder ?? 10,
        minPurchaseQtyPerOrder: settings.minPurchaseQtyPerOrder ?? 1,
        autoGenerateSKU: settings.autoGenerateSKU ?? true,
        skuPrefix: settings.skuPrefix || "SKU-",
        skuFormat: settings.skuFormat || "SKU-CAT-XXXX",
        validateSKUUniqueness: settings.validateSKUUniqueness ?? true,
        barcodeFormat: settings.barcodeFormat || "CODE128",
        autoGenerateBarcode: settings.autoGenerateBarcode ?? true,
        hideOutOfStockProducts: settings.hideOutOfStockProducts ?? false,
        notifyCustomerBackInStock: settings.notifyCustomerBackInStock ?? true,
        reserveStockCheckout: settings.reserveStockCheckout ?? true,
        reservationExpiryMinutes: settings.reservationExpiryMinutes ?? 15,
        alertLowStockEmail: settings.alertLowStockEmail ?? true,
        alertLowStockDashboard: settings.alertLowStockDashboard ?? true,
        alertOutOfStock: settings.alertOutOfStock ?? true,
        alertOverstock: settings.alertOverstock ?? false,
        overstockThreshold: settings.overstockThreshold ?? 500,
        dailyInventoryReport: settings.dailyInventoryReport ?? true,
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data) => {
    await dispatch(updateInventorySettingsAsync(data));
  };

  // Warehouse Modal Actions
  const handleAddWarehouse = () => {
    setSelectedWarehouse(null);
    setIsWarehouseModalOpen(true);
  };

  const handleEditWarehouse = (wh) => {
    setSelectedWarehouse(wh);
    setIsWarehouseModalOpen(true);
  };

  const handleDeleteWarehouse = (id) => {
    if (window.confirm("Are you sure you want to delete this warehouse?")) {
      dispatch(deleteWarehouseAsync(id));
    }
  };

  const handleWarehouseModalSubmit = async (data) => {
    setWarehouseSaving(true);
    if (selectedWarehouse) {
      await dispatch(updateWarehouseAsync({ id: selectedWarehouse._id, warehouseData: data }));
    } else {
      await dispatch(createWarehouseAsync(data));
    }
    setWarehouseSaving(false);
    setIsWarehouseModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Inventory Settings — Admin Dashboard" description="Configure stock management rules, SKU formats, warehouses, and stock alerts." />

      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiPackage className="text-ink" /> Admin Inventory & Stock Settings
          </h1>
          <p className="text-muted text-sm mt-1">
            Configure real-time stock deduction, low stock alerts, SKU generation, warehouses, and reservation timeouts.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          disabled={updating}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          {updating ? <Loader size="sm" /> : <FiSave size={16} />}
          <span>{updating ? "Saving Settings..." : "Save All Inventory Settings"}</span>
        </button>
      </div>

      {loading && !settings ? (
        <div className="space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-paper border border-line animate-pulse" />
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          {/* Section 1: Core Stock Management Rules */}
          <InventoryManagementCard watch={watch} setValue={setValue} />

          {/* Section 2: Stock Rules & Limits */}
          <StockRulesCard register={register} errors={errors} />

          {/* Section 3: SKU & Barcode Generation */}
          <SKUBarcodeCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 4: Multi-Warehouse Management CRUD Table */}
          <WarehouseTable
            warehouses={warehouses}
            onAddWarehouse={handleAddWarehouse}
            onEditWarehouse={handleEditWarehouse}
            onDeleteWarehouse={handleDeleteWarehouse}
          />

          {/* Section 5: Catalog Visibility & Stock Reservation */}
          <ProductVisibilityReservationCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Section 6: Inventory Alerts & Reports */}
          <InventoryAlertsCard register={register} errors={errors} watch={watch} setValue={setValue} />

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => {
                dispatch(fetchInventorySettings());
                dispatch(fetchWarehouses());
              }}
              className="btn-outline text-xs py-3 px-6"
            >
              <FiRefreshCcw size={14} /> Reload Original
            </button>
            <button
              type="submit"
              disabled={updating}
              className="btn-primary text-xs py-3 px-8"
            >
              {updating ? <Loader size="sm" /> : <FiSave size={16} />}
              <span>{updating ? "Saving Settings..." : "Save All Inventory Settings"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Warehouse Add/Edit Modal */}
      <WarehouseModal
        isOpen={isWarehouseModalOpen}
        onClose={() => setIsWarehouseModalOpen(false)}
        onSubmit={handleWarehouseModalSubmit}
        warehouse={selectedWarehouse}
        loading={warehouseSaving}
      />
    </div>
  );
};

export default AdminInventorySettingsPage;
