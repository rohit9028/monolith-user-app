import { useState, useEffect, useMemo } from "react";
import { FiPlus, FiMapPin, FiSearch, FiHome, FiBriefcase, FiFilter } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import AddressCard from "../components/address/AddressCard";
import AddressModal from "../components/address/AddressModal";
import AddressDeleteModal from "../components/address/AddressDeleteModal";
import { AddressCardSkeleton } from "../components/common/SkeletonLoader";
import { useAddress } from "../hooks/useAddress";
import EmptyState from "../components/common/EmptyState";

const MAX_ADDRESSES = 10;

const AddressPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const { addresses, loading, actionLoading, load, add, update, remove, setDefault } = useAddress();

  useEffect(() => {
    load();
  }, [load]);

  const handleOpenAdd = () => {
    setEditingAddress(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (address) => {
    setEditingAddress(address);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAddress(null);
  };

  const handleSubmit = async (data) => {
    try {
      if (editingAddress?._id) {
        await update(editingAddress._id, data);
      } else {
        await add(data);
      }
      handleCloseModal();
    } catch {
      // Error handled by thunk
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingId) return;
    await remove(deletingId);
    setDeletingId(null);
  };

  // Filtered and searched addresses
  const filteredAddresses = useMemo(() => {
    return addresses.filter((addr) => {
      // Type filter
      if (selectedType !== "all" && addr.addressType?.toLowerCase() !== selectedType.toLowerCase()) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const fullStr = `${addr.fullName} ${addr.phone} ${addr.addressLine1} ${addr.city} ${addr.state} ${addr.postalCode} ${addr.landmark}`.toLowerCase();
        return fullStr.includes(query);
      }
      return true;
    });
  }, [addresses, selectedType, searchQuery]);

  return (
    <div className="container-app py-8 space-y-6 max-w-5xl mx-auto font-sans">
      <SEO title="Address Book — Monolith" description="Manage your saved delivery addresses for fast checkout." />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "Address Book", to: "/addresses" },
        ]}
      />

      {/* Module Navigation Tabs */}
      <SettingsTabs />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiMapPin className="text-ink" /> Address Management
          </h1>
          <p className="text-muted text-sm mt-1">
            Save up to {MAX_ADDRESSES} delivery addresses for express 1-click checkout.
          </p>
        </div>

        {addresses.length < MAX_ADDRESSES && (
          <button
            id="add-address-btn"
            onClick={handleOpenAdd}
            className="btn-primary text-xs py-2.5 px-5"
          >
            <FiPlus size={16} />
            Add New Address
          </button>
        )}
      </div>

      {/* Filters & Search Toolbar */}
      {addresses.length > 0 && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#121326] border border-white/10 p-4 rounded-2xl shadow-xl">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search by name, street, city, or pincode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-9 pr-4 py-2"
            />
            <FiSearch className="absolute left-3 top-3 text-slate-400" size={14} />
          </div>

          {/* Type Filter Tabs */}
          <div className="flex items-center gap-1 bg-[#171833] border border-white/10 p-1 rounded-xl shrink-0 overflow-x-auto">
            <button
              onClick={() => setSelectedType("all")}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                selectedType === "all"
                  ? "bg-pink-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              All ({addresses.length})
            </button>
            <button
              onClick={() => setSelectedType("home")}
              className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                selectedType === "home"
                  ? "bg-pink-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <FiHome size={12} /> Home
            </button>
            <button
              onClick={() => setSelectedType("office")}
              className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                selectedType === "office"
                  ? "bg-pink-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <FiBriefcase size={12} /> Office
            </button>
            <button
              onClick={() => setSelectedType("other")}
              className={`flex items-center gap-1 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all ${
                selectedType === "other"
                  ? "bg-pink-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <FiFilter size={12} /> Other
            </button>
          </div>
        </div>
      )}

      {/* Address Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(3)].map((_, i) => (
            <AddressCardSkeleton key={i} />
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <EmptyState
          icon={FiMapPin}
          title="No delivery addresses saved"
          description="Add your delivery address to proceed with 1-click checkout."
          actionLabel="Add New Address"
          onAction={handleOpenAdd}
        />
      ) : filteredAddresses.length === 0 ? (
        <div className="text-center py-12 bg-white border border-line">
          <p className="text-muted text-sm">No addresses matching your search/filter criteria.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedType("all");
            }}
            className="mt-3 text-xs text-ink font-semibold hover:underline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAddresses.map((addr) => (
            <AddressCard
              key={addr._id}
              address={addr}
              onEdit={handleOpenEdit}
              onDelete={(id) => setDeletingId(id)}
              onSetDefault={setDefault}
            />
          ))}
        </div>
      )}

      {addresses.length >= MAX_ADDRESSES && (
        <p className="text-center text-xs text-muted mt-4">
          Maximum limit of {MAX_ADDRESSES} saved addresses reached. Remove an existing address to add a new one.
        </p>
      )}

      {/* Add / Edit Modal */}
      <AddressModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        initialData={editingAddress}
        loading={actionLoading}
      />

      {/* Delete Confirmation Modal */}
      <AddressDeleteModal
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleConfirmDelete}
        loading={actionLoading}
      />
    </div>
  );
};

export default AddressPage;
