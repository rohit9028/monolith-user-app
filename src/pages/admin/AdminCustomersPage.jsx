import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCustomers,
  fetchCustomerDetails,
  blockCustomerAsync,
  unblockCustomerAsync,
  resetCustomerPasswordAsync,
  selectAllCustomers,
  selectCustomerPagination,
  selectCustomerLoading,
  selectCustomerDetails,
  selectCustomerDetailsLoading,
} from "../../redux/slices/customerSlice";
import {
  FiSearch,
  FiShield,
  FiUserCheck,
  FiLock,
  FiX,
  FiActivity,
  FiUsers,
  FiDollarSign,
  FiShoppingBag,
  FiUserX,
} from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import Pagination from "../../components/ui/Pagination";
import { formatCurrency, formatDate } from "../../utils/formatters";

const AdminCustomersPage = () => {
  const dispatch = useDispatch();
  const customers = useSelector(selectAllCustomers);
  const pagination = useSelector(selectCustomerPagination);
  const loading = useSelector(selectCustomerLoading);
  const details = useSelector(selectCustomerDetails);
  const detailsLoading = useSelector(selectCustomerDetailsLoading);

  const [search, setSearch] = useState("");
  const [filterBlocked, setFilterBlocked] = useState("all"); // 'all', 'blocked', 'active'
  const [page, setPage] = useState(1);

  // Modal States
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    const isBlocked = filterBlocked === "all" ? undefined : filterBlocked === "blocked";
    dispatch(fetchCustomers({ search, isBlocked, page, limit: 10 }));
  }, [dispatch, search, filterBlocked, page]);

  const handleBlockUnblock = (customer) => {
    if (customer.isBlocked) {
      dispatch(unblockCustomerAsync(customer._id));
    } else {
      if (confirm(`Are you sure you want to block ${customer.name}? This will prevent them from logging in.`)) {
        dispatch(blockCustomerAsync(customer._id));
      }
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters long");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    dispatch(
      resetCustomerPasswordAsync({ id: selectedCustomerId, password: newPassword })
    ).then((res) => {
      if (!res.error) {
        setShowResetModal(false);
        setNewPassword("");
        setConfirmPassword("");
        setPasswordError("");
      }
    });
  };

  const activeCount = customers.filter((c) => !c.isBlocked).length;
  const blockedCount = customers.length - activeCount;

  return (
    <div className="space-y-6 text-slate-100">
      <SEO title="Admin Customer Management" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-display text-white flex items-center gap-2.5">
            <FiUsers className="text-purple-400" /> Customer Management & Credentials
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage store registered customer accounts, view spending insights, and handle access credentials
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Total Registered Customers</p>
            <p className="text-2xl font-extrabold text-white mt-1">{customers.length}</p>
          </div>
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
            <FiUsers size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Active Buyers</p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-1">{activeCount}</p>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
            <FiUserCheck size={20} />
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
          <div>
            <p className="text-xs text-slate-400 font-medium">Suspended Buyers</p>
            <p className="text-2xl font-extrabold text-rose-400 mt-1">{blockedCount}</p>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
            <FiUserX size={20} />
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-xl">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search customer by name, email or phone..."
            className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 placeholder-slate-500 shadow-sm"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div className="flex gap-2">
          <select
            className="bg-[#1c182b] border border-purple-500/30 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 shadow-sm"
            value={filterBlocked}
            onChange={(e) => {
              setFilterBlocked(e.target.value);
              setPage(1);
            }}
          >
            <option value="all" className="bg-[#13111c]">All Account Statuses</option>
            <option value="active" className="bg-[#13111c]">Active Accounts Only</option>
            <option value="blocked" className="bg-[#13111c]">Suspended Accounts Only</option>
          </select>
        </div>
      </div>

      {/* Main Grid: List & Detail Drawer */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Table list */}
        <div className="xl:col-span-2 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="uppercase text-xs font-extrabold border-b border-purple-500/20 bg-purple-950/40 text-purple-300">
                  <th className="p-4">Customer Identity</th>
                  <th className="p-4">Account Status</th>
                  <th className="p-4">Lifetime Spending</th>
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
                ) : customers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-16 text-center text-slate-500 italic">
                      No customers found matching options
                    </td>
                  </tr>
                ) : (
                  customers.map((customer) => (
                    <tr
                      key={customer._id}
                      className={`hover:bg-slate-800/50 transition-colors cursor-pointer ${
                        selectedCustomerId === customer._id ? "bg-purple-950/40 border-l-4 border-l-purple-500" : ""
                      }`}
                      onClick={() => {
                        setSelectedCustomerId(customer._id);
                        dispatch(fetchCustomerDetails(customer._id));
                      }}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-xl bg-slate-950 flex items-center justify-center text-purple-400 font-extrabold text-sm border border-slate-800">
                            {(customer.name || "C")[0].toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-white text-sm">{customer.name}</div>
                            <div className="text-xs font-mono text-slate-400">{customer.email}</div>
                            {customer.phone && (
                              <div className="text-[11px] font-mono text-purple-400">{customer.phone}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        {customer.isBlocked ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/40">
                            Suspended
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-extrabold uppercase rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                            Active
                          </span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="font-mono font-extrabold text-white text-sm">
                          {formatCurrency(customer.totalSpent)}
                        </div>
                        <div className="text-xs text-slate-400 font-mono mt-0.5">
                          {customer.orderCount} order{customer.orderCount !== 1 ? "s" : ""}
                        </div>
                      </td>
                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-2">
                          <button
                            title={customer.isBlocked ? "Unblock Account" : "Suspend Account"}
                            className={`p-2.5 rounded-lg border transition-colors shadow-sm ${
                              customer.isBlocked
                                ? "bg-emerald-950/60 hover:bg-emerald-600 text-emerald-400 hover:text-white border-emerald-500/40"
                                : "bg-rose-950/60 hover:bg-rose-600 text-rose-400 hover:text-white border-rose-500/40"
                            }`}
                            onClick={() => handleBlockUnblock(customer)}
                          >
                            {customer.isBlocked ? <FiUserCheck size={15} /> : <FiShield size={15} />}
                          </button>
                          <button
                            title="Reset Password"
                            className="p-2.5 bg-slate-800 hover:bg-purple-600 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition shadow-sm"
                            onClick={() => {
                              setSelectedCustomerId(customer._id);
                              setShowResetModal(true);
                            }}
                          >
                            <FiLock size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {pagination.pages > 1 && (
            <div className="p-4 border-t border-slate-800 flex justify-center">
              <Pagination currentPage={page} totalPages={pagination.pages} onPageChange={setPage} />
            </div>
          )}
        </div>

        {/* Details Side Cards */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl shadow-2xl space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <FiActivity className="text-purple-400" /> Customer Spending Insight
          </h2>
          {detailsLoading ? (
            <Loader className="py-12" />
          ) : !details ? (
            <div className="text-center py-16 text-xs text-slate-500 italic">
              Select any customer row from the list to view spending breakdown and full order history
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-1">
                <div className="text-lg font-bold text-white">{details.customer?.name}</div>
                <div className="text-xs text-purple-300 font-mono">{details.customer?.email}</div>
                {details.customer?.createdAt && (
                  <div className="text-[11px] text-slate-400 font-mono pt-1">
                    Joined: {formatDate(details.customer.createdAt)}
                  </div>
                )}
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Spent</div>
                  <div className="text-lg font-mono font-extrabold text-emerald-400 mt-1">
                    {formatCurrency(details.totalSpent)}
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Orders</div>
                  <div className="text-lg font-mono font-extrabold text-purple-300 mt-1">{details.orderCount}</div>
                </div>
              </div>

              {/* Order History */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-purple-300 uppercase tracking-wider border-b border-slate-800 pb-2">
                  Recent Order History
                </div>
                {details.orders?.length === 0 ? (
                  <div className="text-xs text-slate-500 italic py-4">No order history available</div>
                ) : (
                  <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
                    {details.orders.map((order) => (
                      <div
                        key={order._id}
                        className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex justify-between items-center text-xs"
                      >
                        <div>
                          <div className="font-mono font-bold text-white">#{order.orderNumber}</div>
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                            {formatDate(order.createdAt)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-extrabold text-emerald-400">
                            {formatCurrency(order.totalAmount)}
                          </div>
                          <div className="text-[10px] uppercase text-purple-400 font-extrabold mt-0.5">
                            {order.orderStatus}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Password Reset Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setShowResetModal(false)}>
          <div className="bg-[#13111c] border border-purple-500/30 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b border-purple-500/20 pb-3">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <FiLock className="text-purple-400" /> Reset Customer Password
              </h3>
              <button
                className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
                onClick={() => {
                  setShowResetModal(false);
                  setPasswordError("");
                }}
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min 8 chars)"
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full bg-[#1c182b] border border-purple-500/30 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              {passwordError && <p className="text-xs text-rose-400 font-semibold">{passwordError}</p>}

              <div className="pt-3 flex justify-end gap-2 border-t border-purple-500/20">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs transition shadow-lg shadow-purple-600/30"
                >
                  Save Password Change
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCustomersPage;
