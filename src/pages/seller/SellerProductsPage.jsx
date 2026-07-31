import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPackage,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiSearch,
  FiX,
  FiUploadCloud,
  FiCheck,
} from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../../components/common/SEO";
import {
  fetchSellerProducts,
  addSellerProductAsync,
  updateSellerProductAsync,
  deleteSellerProductAsync,
  selectSellerProducts,
} from "../../redux/slices/sellerSlice";
import { formatCurrency, getImageUrl } from "../../utils/formatters";

const SellerProductsPage = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectSellerProducts);
  const loading = useSelector((s) => s.seller.loading);
  const submitting = useSelector((s) => s.seller.submitting);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    dispatch(fetchSellerProducts());
  }, [dispatch]);

  const resetForm = () => {
    setName("");
    setDescription("");
    setShortDescription("");
    setSku("");
    setPrice("");
    setDiscountPrice("");
    setStock("");
    setImageUrl("");
    setEditingProduct(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (p) => {
    setEditingProduct(p);
    setName(p.name || "");
    setDescription(p.description || "");
    setShortDescription(p.shortDescription || "");
    setSku(p.sku || "");
    setPrice(p.price || "");
    setDiscountPrice(p.discountPrice || "");
    setStock(p.stock || "");
    setImageUrl(p.thumbnail?.url || p.images?.[0]?.url || "");
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price || !stock) {
      return toast.error("Name, Price, and Stock are required");
    }

    const payload = {
      name,
      description: description || name,
      shortDescription: shortDescription || "",
      sku: sku || `SKU-${Date.now()}`,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : 0,
      stock: Number(stock),
      images: imageUrl ? [{ url: imageUrl, public_id: `seller_${Date.now()}` }] : [{ url: "https://via.placeholder.com/400", public_id: "placeholder" }],
      thumbnail: imageUrl ? { url: imageUrl, public_id: `seller_${Date.now()}` } : { url: "https://via.placeholder.com/400", public_id: "placeholder" },
    };

    if (editingProduct) {
      await dispatch(updateSellerProductAsync({ id: editingProduct._id, data: payload }));
    } else {
      await dispatch(addSellerProductAsync(payload));
    }

    setShowModal(false);
    resetForm();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this product?")) {
      await dispatch(deleteSellerProductAsync(id));
    }
  };

  const filtered = (products || []).filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <SEO title="My Products — Seller Portal | E-Shop" description="Manage your product catalog" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#f1f5f9" }}>
              My Products
            </h1>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>
              Add, edit, and manage your products listed in the marketplace.
            </p>
          </div>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0"
            style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" }}
          >
            <FiPlus size={15} />
            Add New Product
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <FiSearch size={14} className="absolute left-3 top-3" style={{ color: "rgba(255,255,255,0.3)" }} />
          <input
            type="text"
            placeholder="Search by product name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs outline-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#e2e8f0",
            }}
          />
        </div>

        {/* Table / Cards */}
        {loading ? (
          <div className="py-20 text-center text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Loading products...
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="py-16 text-center rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <FiPackage size={36} className="mx-auto mb-3" style={{ color: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm font-semibold" style={{ color: "#f1f5f9" }}>
              No products found
            </p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
              Click "Add New Product" to list your first item.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead
                  style={{
                    background: "rgba(139,92,246,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  <tr>
                    <th className="p-3.5">Product</th>
                    <th className="p-3.5">SKU</th>
                    <th className="p-3.5">Price</th>
                    <th className="p-3.5">Stock</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  {filtered.map((p) => (
                    <tr key={p._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={getImageUrl(p.thumbnail || p.images?.[0])}
                            alt={p.name}
                            className="w-10 h-10 object-cover rounded-lg shrink-0"
                          />
                          <span className="font-semibold line-clamp-1" style={{ color: "#f1f5f9" }}>
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5 font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
                        {p.sku || "—"}
                      </td>
                      <td className="p-3.5 font-bold" style={{ color: "#a78bfa" }}>
                        {formatCurrency(p.discountPrice > 0 ? p.discountPrice : p.price)}
                      </td>
                      <td className="p-3.5 font-semibold" style={{ color: p.stock > 0 ? "#34d399" : "#f87171" }}>
                        {p.stock}
                      </td>
                      <td className="p-3.5">
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-bold uppercase"
                          style={{
                            background: p.active !== false ? "rgba(52,211,153,0.15)" : "rgba(100,116,139,0.15)",
                            color: p.active !== false ? "#34d399" : "#94a3b8",
                          }}
                        >
                          {p.active !== false ? "Active" : "Draft"}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-1.5 rounded-lg transition-all"
                            style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
                            aria-label="Edit product"
                          >
                            <FiEdit2 size={13} />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id)}
                            className="p-1.5 rounded-lg transition-all"
                            style={{ background: "rgba(239,68,68,0.12)", color: "#f87171" }}
                            aria-label="Delete product"
                          >
                            <FiTrash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal: Create/Edit Product */}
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
                className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 space-y-4"
                style={{
                  background: "rgba(15,15,30,0.98)",
                  border: "1px solid rgba(139,92,246,0.3)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>
                    {editingProduct ? "Edit Product" : "Add New Seller Product"}
                  </h2>
                  <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
                    <FiX size={16} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Wireless Bluetooth Earbuds"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Price (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        min={0}
                        placeholder="2999"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Discount Price (₹)
                      </label>
                      <input
                        type="number"
                        min={0}
                        placeholder="1999"
                        value={discountPrice}
                        onChange={(e) => setDiscountPrice(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        Stock Quantity *
                      </label>
                      <input
                        type="number"
                        required
                        min={0}
                        placeholder="50"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                        SKU
                      </label>
                      <input
                        type="text"
                        placeholder="PROD-001"
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Image URL (Cloudinary or Web URL)
                    </label>
                    <input
                      type="url"
                      placeholder="https://res.cloudinary.com/..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Detailed Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Features, specifications..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl text-xs outline-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#f1f5f9" }}
                    />
                  </div>

                  <div className="flex gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold"
                      style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                      style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" }}
                    >
                      {submitting ? "Saving..." : editingProduct ? "Update Product" : "Publish Product"}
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

export default SellerProductsPage;
