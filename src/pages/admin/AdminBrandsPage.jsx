import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiAward,
  FiX,
  FiCheckCircle,
  FiXCircle,
  FiSearch,
  FiLayers,
  FiCheckSquare,
} from "react-icons/fi";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Loader from "../../components/ui/Loader";
import SEO from "../../components/common/SEO";

const AdminBrandsPage = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal / Form state
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [logoFile, setLogoFile] = useState(null);
  const [active, setActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchBrands = async () => {
    setLoading(true);
    try {
      const res = await api.get("/brands");
      const data = res.data.data.brands || res.data.data || [];
      setBrands(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load brands.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleOpenCreate = () => {
    setName("");
    setDescription("");
    setLogoFile(null);
    setActive(true);
    setEditMode(false);
    setSelectedId(null);
    setShowModal(true);
  };

  const handleOpenEdit = (brand) => {
    setName(brand.name);
    setDescription(brand.description || "");
    setLogoFile(null);
    setActive(brand.active ?? true);
    setEditMode(true);
    setSelectedId(brand._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (
      !confirm(
        "Are you sure you want to delete this brand? Product mappings might need modification."
      )
    ) {
      return;
    }
    try {
      await api.delete(`/brands/${id}`);
      toast.success("Brand deleted successfully.");
      fetchBrands();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete brand.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Brand name is required");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("active", active);
      if (logoFile) {
        formData.append("logo", logoFile);
      }

      if (editMode) {
        await api.put(`/brands/${selectedId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Brand updated successfully.");
      } else {
        await api.post("/brands", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Brand created successfully.");
      }
      setShowModal(false);
      fetchBrands();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save brand.");
    } finally {
      setSubmitting(false);
    }
  };

  // Filtered brands by search query
  const filteredBrands = brands.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.description && b.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const activeCount = brands.filter((b) => b.active ?? true).length;
  const inactiveCount = brands.length - activeCount;

  return (
    <div className="space-y-6 text-slate-100">
      <SEO title="Brand Management" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2.5">
            <FiAward className="text-purple-400" /> Brands Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage corporate brand identities, logos, and storefront listings
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm rounded-xl transition shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 self-start md:self-auto"
        >
          <FiPlus size={18} /> Add Brand
        </button>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Brands</p>
            <p className="text-2xl font-extrabold text-white mt-1">{brands.length}</p>
          </div>
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
            <FiAward size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Brands</p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-1">{activeCount}</p>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <FiCheckSquare size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Inactive Brands</p>
            <p className="text-2xl font-extrabold text-rose-400 mt-1">{inactiveCount}</p>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
            <FiXCircle size={20} />
          </div>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search brand by name or details..."
            className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500 shadow-sm"
          />
        </div>
      </div>

      {/* Brands Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                <th className="p-4">Brand Logo & Identity</th>
                <th className="p-4">Description</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {loading ? (
                <tr>
                  <td colSpan="4" className="p-16 text-center">
                    <Loader />
                  </td>
                </tr>
              ) : filteredBrands.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-16 text-center text-slate-500 italic">
                    No brands found. Click 'Add Brand' to create one.
                  </td>
                </tr>
              ) : (
                filteredBrands.map((brand) => (
                  <tr key={brand._id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {brand.logo?.url ? (
                          <img
                            src={brand.logo.url}
                            alt={brand.name}
                            className="h-12 w-12 object-cover rounded-xl border border-purple-500/20 bg-slate-950 shadow-md"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-800 text-purple-400">
                            <FiAward size={20} />
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-white text-base">{brand.name}</div>
                          <div className="text-xs font-mono text-purple-400">/{brand.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300 text-xs max-w-xs truncate">
                      {brand.description || "—"}
                    </td>
                    <td className="p-4">
                      {brand.active ?? true ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                          <FiCheckCircle size={13} /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                          <FiXCircle size={13} /> Inactive
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          title="Edit Brand"
                          className="p-2.5 bg-slate-800 hover:bg-purple-600 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition-colors shadow-sm"
                          onClick={() => handleOpenEdit(brand)}
                        >
                          <FiEdit2 size={15} />
                        </button>
                        <button
                          title="Delete Brand"
                          className="p-2.5 bg-rose-950/40 hover:bg-rose-600 text-rose-400 hover:text-white rounded-lg border border-rose-500/30 transition-colors shadow-sm"
                          onClick={() => handleDelete(brand._id)}
                        >
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Brand Creation / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="bg-[#13111c] border border-purple-500/30 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b border-purple-500/20 pb-3">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <FiAward className="text-purple-400" /> {editMode ? "Edit Brand Details" : "Add New Brand Listing"}
              </h3>
              <button
                className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
                onClick={() => setShowModal(false)}
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">Brand Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nike, Adidas, Apple"
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">Brand Bio & Details</label>
                <textarea
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500 h-24 resize-none"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Short summary of this corporate brand identity..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">Logo File Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogoFile(e.target.files[0])}
                  className="block w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-purple-950 file:text-purple-300 hover:file:bg-purple-900 border border-purple-500/20 rounded-lg p-1"
                />
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="brandActive"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="h-4 w-4 accent-purple-600 rounded bg-[#1c182b] border-purple-500/30"
                />
                <label htmlFor="brandActive" className="text-xs font-semibold text-slate-200">
                  Show Brand logo in Storefront & Shop layouts
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 rounded-lg text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition shadow-lg shadow-purple-600/30"
                >
                  {submitting ? "Saving..." : editMode ? "Save Changes" : "Publish Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBrandsPage;
