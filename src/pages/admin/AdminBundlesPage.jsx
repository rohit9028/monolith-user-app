import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPackage,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCheckCircle,
  FiXCircle,
  FiSearch,
  FiTag,
  FiUsers,
  FiCheck,
  FiX,
} from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import { fetchProducts } from "../../redux/slices/productSlice";
import api from "../../services/api";
import { formatCurrency } from "../../utils/formatters";

const DISCOUNT_TYPES = [
  { value: "percentage", label: "Percentage Discount (%)" },
  { value: "fixed_amount", label: "Fixed Discount Amount (₹)" },
  { value: "fixed_bundle", label: "Fixed Bundle Price (₹)" },
  { value: "buy_x_get_y", label: "Buy X Get Y (% OFF)" },
];

const AdminBundlesPage = () => {
  const dispatch = useDispatch();
  const { items: allProducts } = useSelector((state) => state.products);

  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingBundle, setEditingBundle] = useState(null);

  // Form State
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [discountType, setDiscountType] = useState("percentage");
  const [discountValue, setDiscountValue] = useState(10);
  const [getDiscountPercentage, setGetDiscountPercentage] = useState(50);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [usageLimit, setUsageLimit] = useState(0);
  const [perUserLimit, setPerUserLimit] = useState(0);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [prodSearch, setProdSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadBundles = async () => {
    setLoading(true);
    try {
      const res = await api.get("/bundles/admin");
      setBundles(res.data?.data?.bundles || []);
    } catch (err) {
      toast.error("Failed to load bundles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBundles();
    dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch]);

  const resetForm = () => {
    setName("");
    setDescription("");
    setDiscountType("percentage");
    setDiscountValue(10);
    setGetDiscountPercentage(50);
    setStartDate("");
    setEndDate("");
    setUsageLimit(0);
    setPerUserLimit(0);
    setSelectedProducts([]);
    setEditingBundle(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (b) => {
    setEditingBundle(b);
    setName(b.name || "");
    setDescription(b.description || "");
    setDiscountType(b.discountType || "percentage");
    setDiscountValue(b.discountValue || 10);
    setGetDiscountPercentage(b.getDiscountPercentage || 50);
    setStartDate(b.startDate ? new Date(b.startDate).toISOString().slice(0, 16) : "");
    setEndDate(b.endDate ? new Date(b.endDate).toISOString().slice(0, 16) : "");
    setUsageLimit(b.usageLimit || 0);
    setPerUserLimit(b.perUserLimit || 0);
    setSelectedProducts(
      (b.products || []).map((p) => ({
        productId: p.product?._id || p.product,
        required: p.required ?? true,
        quantity: p.quantity || 1,
      }))
    );
    setShowModal(true);
  };

  const toggleProductSelection = (prodId) => {
    setSelectedProducts((prev) => {
      const exists = prev.find((p) => p.productId === prodId);
      if (exists) {
        return prev.filter((p) => p.productId !== prodId);
      } else {
        return [...prev, { productId: prodId, required: prev.length === 0, quantity: 1 }];
      }
    });
  };

  const updateProductFlag = (prodId, field, val) => {
    setSelectedProducts((prev) =>
      prev.map((p) => (p.productId === prodId ? { ...p, [field]: val } : p))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Bundle name is required");
    if (selectedProducts.length < 2) return toast.error("Select at least 2 products for the bundle");

    setSubmitting(true);
    try {
      const payload = {
        name,
        description,
        discountType,
        discountValue: Number(discountValue),
        getDiscountPercentage: Number(getDiscountPercentage),
        startDate: startDate ? new Date(startDate).toISOString() : null,
        endDate: endDate ? new Date(endDate).toISOString() : null,
        usageLimit: Number(usageLimit),
        perUserLimit: Number(perUserLimit),
        products: selectedProducts.map((p) => ({
          product: p.productId,
          required: p.required,
          quantity: Number(p.quantity) || 1,
        })),
      };

      if (editingBundle) {
        await api.put(`/bundles/admin/${editingBundle._id}`, payload);
        toast.success("Bundle updated successfully!");
      } else {
        await api.post("/bundles/admin", payload);
        toast.success("Bundle created successfully!");
      }

      setShowModal(false);
      resetForm();
      loadBundles();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (bundleId) => {
    try {
      await api.patch(`/bundles/admin/${bundleId}/toggle`);
      toast.success("Bundle status updated");
      loadBundles();
    } catch {
      toast.error("Failed to toggle bundle status");
    }
  };

  const handleDelete = async (bundleId) => {
    if (!window.confirm("Are you sure you want to delete this bundle?")) return;
    try {
      await api.delete(`/bundles/admin/${bundleId}`);
      toast.success("Bundle deleted");
      loadBundles();
    } catch {
      toast.error("Failed to delete bundle");
    }
  };

  const filteredBundles = bundles.filter((b) => {
    if (filterStatus !== "all" && b.status !== filterStatus) return false;
    if (searchQuery) {
      return b.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  return (
    <>
      <SEO title="Bundle Deals Manager — Admin | E-Shop" description="Create and manage product bundles" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              Bundle Deals Manager
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Create "Frequently Bought Together" bundles, percentage discounts, or Buy X Get Y offers.
            </p>
          </div>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0"
            style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" }}
          >
            <FiPlus size={15} />
            Create New Bundle
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {["all", "active", "scheduled", "inactive"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all shrink-0"
                style={{
                  background: filterStatus === st ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${filterStatus === st ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.08)"}`,
                  color: filterStatus === st ? "#a78bfa" : "rgba(255,255,255,0.5)",
                }}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <FiSearch size={14} className="absolute left-3 top-3" style={{ color: "rgba(255,255,255,0.3)" }} />
            <input
              type="text"
              placeholder="Search bundles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#e2e8f0",
              }}
            />
          </div>
        </div>

        {/* List */}
        {loading ? (
          <div className="py-20 text-center text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Loading bundles...
          </div>
        ) : filteredBundles.length === 0 ? (
          <div
            className="py-16 text-center rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <FiPackage size={36} className="mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              No bundles found
            </p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              Click "Create New Bundle" to build your first promotional deal.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredBundles.map((b) => (
              <div
                key={b._id}
                className="p-5 rounded-2xl flex flex-col justify-between gap-4"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold" style={{ color: "#f1f5f9" }}>
                      {b.name}
                    </h3>
                    <span
                      className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md"
                      style={{
                        background:
                          b.status === "active"
                            ? "rgba(52,211,153,0.15)"
                            : "rgba(245,158,11,0.15)",
                        color: b.status === "active" ? "#34d399" : "#f59e0b",
                      }}
                    >
                      {b.status}
                    </span>
                  </div>

                  {b.description && (
                    <p className="text-xs mt-1 line-clamp-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                      {b.description}
                    </p>
                  )}

                  {/* Products preview */}
                  <div className="flex items-center gap-2 mt-4 flex-wrap">
                    {b.products?.map((bp, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs"
                        style={{
                          background: "rgba(139,92,246,0.1)",
                          border: "1px solid rgba(139,92,246,0.2)",
                          color: "#e2e8f0",
                        }}
                      >
                        <span className="font-semibold">{bp.product?.name || "Product"}</span>
                        {bp.required && (
                          <span className="text-[9px] font-bold uppercase" style={{ color: "#f59e0b" }}>
                            Req
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Deal details */}
                  <div className="flex items-center gap-4 mt-4 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
                    <span className="flex items-center gap-1">
                      <FiTag size={12} style={{ color: "#a78bfa" }} />
                      {b.discountType}:{" "}
                      <strong style={{ color: "#f1f5f9" }}>
                        {b.discountType === "percentage" ? `${b.discountValue}%` : `₹${b.discountValue}`}
                      </strong>
                    </span>
                    {b.usedCount > 0 && (
                      <span className="flex items-center gap-1">
                        <FiUsers size={12} />
                        Used {b.usedCount} times
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div
                  className="flex items-center justify-between pt-3"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <button
                    onClick={() => handleToggle(b._id)}
                    className="text-xs font-semibold flex items-center gap-1"
                    style={{ color: b.isActive ? "#34d399" : "rgba(255,255,255,0.4)" }}
                  >
                    {b.isActive ? <FiCheckCircle size={13} /> : <FiXCircle size={13} />}
                    {b.isActive ? "Active" : "Disabled"}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(b)}
                      className="p-2 rounded-lg transition-all"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        color: "rgba(255,255,255,0.7)",
                      }}
                      aria-label="Edit bundle"
                    >
                      <FiEdit2 size={13} />
                    </button>
                    <button
                      onClick={() => handleDelete(b._id)}
                      className="p-2 rounded-lg transition-all"
                      style={{
                        background: "rgba(239,68,68,0.12)",
                        color: "#f87171",
                      }}
                      aria-label="Delete bundle"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal: Create/Edit Bundle */}
        <AnimatePresence>
          {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowModal(false)}
                className="absolute inset-0"
                style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 space-y-5"
                style={{
                  background: "rgba(15,15,30,0.98)",
                  border: "1px solid rgba(139,92,246,0.3)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>
                    {editingBundle ? "Edit Bundle Deal" : "Create Product Bundle"}
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 rounded-lg"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    <FiX size={16} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Description */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Bundle Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder='e.g., "Gaming Setup Essentials"'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#f1f5f9",
                        }}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Description
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Short description of this deal"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#f1f5f9",
                        }}
                      />
                    </div>
                  </div>

                  {/* Discount Type & Value */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Discount Type
                      </label>
                      <select
                        value={discountType}
                        onChange={(e) => setDiscountType(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{
                          background: "#1e1e30",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#f1f5f9",
                        }}
                      >
                        {DISCOUNT_TYPES.map((dt) => (
                          <option key={dt.value} value={dt.value}>
                            {dt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        {discountType === "percentage"
                          ? "Discount Percentage (%)"
                          : discountType === "fixed_amount"
                          ? "Discount Amount (₹)"
                          : "Fixed Bundle Price (₹)"}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={discountValue}
                        onChange={(e) => setDiscountValue(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#f1f5f9",
                        }}
                      />
                    </div>
                  </div>

                  {/* Product Picker */}
                  <div>
                    <label className="text-xs font-semibold block mb-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                      Select Bundle Products (At least 2 required)
                    </label>

                    <input
                      type="text"
                      placeholder="Filter available products..."
                      value={prodSearch}
                      onChange={(e) => setProdSearch(e.target.value)}
                      className="w-full px-3 py-1.5 mb-2 rounded-xl text-xs outline-none"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#e2e8f0",
                      }}
                    />

                    <div
                      className="max-h-48 overflow-y-auto space-y-1.5 p-2 rounded-2xl"
                      style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {allProducts
                        ?.filter((p) => p.name.toLowerCase().includes(prodSearch.toLowerCase()))
                        .slice(0, 30)
                        .map((p) => {
                          const isSelected = selectedProducts.some((item) => item.productId === p._id);
                          const current = selectedProducts.find((item) => item.productId === p._id);

                          return (
                            <div
                              key={p._id}
                              className="flex items-center justify-between p-2 rounded-xl text-xs transition-all"
                              style={{
                                background: isSelected ? "rgba(139,92,246,0.12)" : "transparent",
                                border: `1px solid ${isSelected ? "rgba(139,92,246,0.3)" : "transparent"}`,
                              }}
                            >
                              <div
                                onClick={() => toggleProductSelection(p._id)}
                                className="flex items-center gap-2 flex-1 cursor-pointer"
                              >
                                <div
                                  className="w-4 h-4 rounded border flex items-center justify-center text-[10px]"
                                  style={{
                                    background: isSelected ? "#8b5cf6" : "transparent",
                                    borderColor: isSelected ? "#8b5cf6" : "rgba(255,255,255,0.2)",
                                    color: "#fff",
                                  }}
                                >
                                  {isSelected && <FiCheck size={10} />}
                                </div>
                                <span className="font-semibold" style={{ color: "#e2e8f0" }}>
                                  {p.name}
                                </span>
                                <span style={{ color: "rgba(255,255,255,0.4)" }}>
                                  ({formatCurrency(p.discountPrice || p.price)})
                                </span>
                              </div>

                              {isSelected && (
                                <div className="flex items-center gap-2 shrink-0">
                                  <label className="flex items-center gap-1 cursor-pointer text-[10px]">
                                    <input
                                      type="checkbox"
                                      checked={current?.required ?? true}
                                      onChange={(e) => updateProductFlag(p._id, "required", e.target.checked)}
                                    />
                                    <span style={{ color: current?.required ? "#f59e0b" : "rgba(255,255,255,0.5)" }}>
                                      Required
                                    </span>
                                  </label>
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        color: "rgba(255,255,255,0.7)",
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                      style={{
                        background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                        color: "#fff",
                      }}
                    >
                      {submitting ? "Saving..." : editingBundle ? "Update Bundle" : "Save Bundle"}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default AdminBundlesPage;
