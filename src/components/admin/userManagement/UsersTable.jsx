import { useState } from "react";
import { FiUsers, FiSearch, FiEdit2, FiTrash2, FiShield, FiSlash, FiCheckCircle } from "react-icons/fi";

const UsersTable = ({ users = [], onEditUser, onDeleteUser, onToggleStatus }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.phone && u.phone.includes(searchTerm));

    const matchesRole = roleFilter === "ALL" ? true : u.role.toLowerCase() === roleFilter.toLowerCase();

    let matchesStatus = true;
    if (statusFilter === "BLOCKED") matchesStatus = u.isBlocked;
    else if (statusFilter === "DEACTIVATED") matchesStatus = u.isDeactivated;
    else if (statusFilter === "ACTIVE") matchesStatus = !u.isBlocked && !u.isDeactivated;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiUsers className="text-ink" /> System Users & Customer Accounts
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Manage registered customers, admins, managers, and staff accounts.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="input-field py-1.5 px-3 text-xs w-auto"
          >
            <option value="ALL">All Roles</option>
            <option value="superadmin">Super Admin</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="support">Customer Support</option>
            <option value="customer">Customer</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field py-1.5 px-3 text-xs w-auto"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active Only</option>
            <option value="BLOCKED">Blocked Only</option>
            <option value="DEACTIVATED">Deactivated Only</option>
          </select>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-9 py-2 text-xs"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-line">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-paper border-b border-line text-ink font-bold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Joined Date</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-muted">
                  No users found matching search criteria.
                </td>
              </tr>
            ) : (
              filteredUsers.map((u) => (
                <tr key={u._id} className="hover:bg-paper/60 transition-colors">
                  <td className="py-3 px-4 font-bold text-ink font-display flex items-center gap-3">
                    <img
                      src={u.avatar?.url || "https://res.cloudinary.com/demo/image/upload/default-avatar.png"}
                      alt={u.name}
                      className="w-8 h-8 rounded-full border border-line object-cover"
                    />
                    <div>
                      <span className="block">{u.name}</span>
                      <span className="text-[11px] text-muted font-mono font-normal block">{u.email}</span>
                    </div>
                  </td>

                  <td className="py-3 px-4 font-bold font-mono">
                    <span
                      className={`px-2 py-0.5 text-[10px] uppercase border ${
                        u.role === "superadmin"
                          ? "bg-purple-50 text-purple-700 border-purple-300"
                          : u.role === "admin"
                          ? "bg-blue-50 text-blue-700 border-blue-300"
                          : u.role === "customer"
                          ? "bg-slate-50 text-slate-700 border-slate-300"
                          : "bg-amber-50 text-amber-700 border-amber-300"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-muted font-mono">{u.phone || "—"}</td>

                  <td className="py-3 px-4">
                    {u.isBlocked ? (
                      <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 border border-rose-300 px-2 py-0.5 text-[10px] font-bold uppercase">
                        <FiSlash size={11} /> Blocked
                      </span>
                    ) : u.isDeactivated ? (
                      <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-300 px-2 py-0.5 text-[10px] font-bold uppercase">
                        Suspended
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-300 px-2 py-0.5 text-[10px] font-bold uppercase">
                        <FiCheckCircle size={11} /> Active
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4 text-muted font-mono">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(u._id, { isBlocked: !u.isBlocked })}
                        className={`p-1.5 border text-[11px] font-bold transition-colors ${
                          u.isBlocked
                            ? "border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                            : "border-rose-200 text-rose-600 hover:bg-rose-50"
                        }`}
                        title={u.isBlocked ? "Unblock User" : "Block User"}
                      >
                        {u.isBlocked ? "Unblock" : "Block"}
                      </button>

                      <button
                        type="button"
                        onClick={() => onEditUser(u)}
                        className="p-1.5 border border-line hover:border-ink transition-colors text-ink"
                        title="Edit User Role"
                      >
                        <FiEdit2 size={13} />
                      </button>

                      {u.role !== "superadmin" && (
                        <button
                          type="button"
                          onClick={() => onDeleteUser(u._id)}
                          className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete User Account"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
