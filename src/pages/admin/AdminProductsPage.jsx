import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiPackage, FiPlus, FiX, FiCheckCircle } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import ApiError from "../../components/common/ApiError";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import api from "../../services/api";
import { formatCurrency, getImageUrl } from "../../utils/formatters";

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Edit form state
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discountPrice: "",
    stock: 0,
  });

  const load = () => {
    setStatus("loading");
    api
      .get("/products", { params: { limit: 50 } })
      .then((res) => {
        setProducts(res.data.data.products || []);
        setStatus("succeeded");
      })
      .catch(() => setStatus("failed"));
  };

  useEffect(() => {
    load();
  }, []);

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || "",
      price: product.price || "",
      discountPrice: product.discountPrice || 0,
      stock: product.stock !== undefined ? product.stock : 0,
    });
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;

    setIsSaving(true);
    try {
      // API call to update product stock & details
      await api.put(`/products/${editingProduct._id}`, {
        name: formData.name,
        price: Number(formData.price),
        discountPrice: Number(formData.discountPrice),
        stock: Number(formData.stock),
      });

      toast.success(`"${formData.name}" stock updated to ${formData.stock}! 🎉`);
      setEditingProduct(null);
      load(); // Reload products to update table status
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update product stock");
    } finally {
      setIsSaving(false);
    }
  };

  const handleQuickAddStock = (addQty) => {
    setFormData((prev) => ({
      ...prev,
      stock: Number(prev.stock || 0) + addQty,
    }));
  };

  return (
    <div className="space-y-6">
      <SEO title="Admin — Products & Inventory Restock" />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display flex items-center gap-2 text-white">
            <FiPackage className="text-purple-400" /> Products Management & Restock
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage product inventory, edit details, and restock out-of-stock items.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={load} className="border-slate-700 text-slate-300 hover:bg-slate-800">
          Refresh List
        </Button>
      </div>

      {status === "loading" && <Loader className="py-16" />}
      {status === "failed" && <ApiError message="Could not load products." onRetry={load} />}

      {status === "succeeded" && (
        <div
          className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl"
        >
          <table className="w-full text-sm min-w-[700px]">
            <thead
              className="text-left font-bold uppercase text-xs border-b border-purple-500/20 bg-purple-950/30 text-purple-300"
            >
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock Quantity</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {products.map((p) => (
                <tr
                  key={p._id}
                  className="transition-colors hover:bg-slate-800/40"
                >
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={getImageUrl(p.thumbnail || p.images?.[0])}
                      alt=""
                      className="h-11 w-11 object-cover rounded-xl border border-slate-700 bg-slate-950"
                    />
                    <div className="min-w-0">
                      <span className="line-clamp-1 font-bold text-white text-sm">{p.name}</span>
                      <span className="text-[11px] font-mono text-slate-400">SKU: {p.sku || p._id.slice(-6)}</span>
                    </div>
                  </td>
                  <td className="p-4 font-mono font-semibold text-slate-200">
                    {formatCurrency(p.discountPrice > 0 ? p.discountPrice : p.price)}
                  </td>
                  <td className="p-4 font-mono font-bold text-base">
                    <span className={p.stock === 0 ? "text-rose-400" : p.stock <= 10 ? "text-amber-400" : "text-emerald-400"}>
                      {p.stock} units
                    </span>
                  </td>
                  <td className="p-4">
                    {p.stock === 0 ? (
                      <Badge variant="muted" className="bg-rose-950/80 text-rose-300 border border-rose-500/40 font-bold">
                        Out of Stock
                      </Badge>
                    ) : p.stock <= 10 ? (
                      <Badge variant="warning" className="bg-amber-950/80 text-amber-300 border border-amber-500/40 font-bold">
                        Low Stock ({p.stock})
                      </Badge>
                    ) : (
                      <Badge variant="success" className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-bold">
                        In Stock
                      </Badge>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(p)}
                      className="px-3 py-1.5 bg-purple-600/80 hover:bg-purple-500 text-white font-bold text-xs rounded-lg transition-all shadow-sm flex items-center gap-1.5 ml-auto"
                    >
                      <FiEdit2 size={13} /> Edit / Restock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Edit & Restock Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setEditingProduct(null)}>
          <div className="bg-[#13111c] border border-purple-500/30 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <div className="flex items-center gap-2">
                <FiPackage className="text-purple-400 text-lg" />
                <h3 className="font-bold text-lg text-white">Edit Product & Restock</h3>
              </div>
              <button onClick={() => setEditingProduct(null)} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">
                  Product Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">
                    Regular Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">
                    Discount Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.discountPrice}
                    onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                    className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              {/* Stock Quantity Section */}
              <div className="bg-purple-950/30 border border-purple-500/20 p-4 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-purple-300 block">
                    Stock Quantity (Units)
                  </label>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded ${Number(formData.stock) === 0 ? "bg-rose-950 text-rose-300" : "bg-emerald-950 text-emerald-300"}`}>
                    {Number(formData.stock) === 0 ? "Out of Stock" : `In Stock (${formData.stock})`}
                  </span>
                </div>

                <input
                  type="number"
                  required
                  min="0"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  placeholder="Enter stock amount (e.g. 25, 50, 100)"
                  className="w-full bg-[#1c182b] border border-purple-500/40 text-emerald-400 font-mono font-extrabold text-lg rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                />

                <div>
                  <p className="text-[11px] font-semibold text-slate-400 mb-1.5">Quick Add Stock Presets:</p>
                  <div className="flex items-center gap-2">
                    {[10, 25, 50, 100].map((qty) => (
                      <button
                        type="button"
                        key={qty}
                        onClick={() => handleQuickAddStock(qty)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-purple-600 text-white font-bold text-xs rounded-lg transition-all border border-slate-700 flex items-center gap-1"
                      >
                        <FiPlus size={12} /> {qty} Units
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-purple-500/20">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg text-sm transition shadow-lg shadow-purple-600/30 flex items-center justify-center gap-1.5"
                >
                  <FiCheckCircle size={16} /> {isSaving ? "Saving..." : "Save & Update Stock"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 rounded-lg text-sm transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductsPage;
