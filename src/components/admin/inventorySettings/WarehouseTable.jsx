import { useState } from "react";
import { FiHome, FiPlus, FiEdit2, FiTrash2, FiSearch, FiCheck } from "react-icons/fi";

const WarehouseTable = ({ warehouses = [], onAddWarehouse, onEditWarehouse, onDeleteWarehouse }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredWarehouses = warehouses.filter(
    (w) =>
      w.warehouseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.warehouseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiHome className="text-ink" /> Multi-Warehouse Fulfillment Network
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Manage physical warehouses, inventory allocation priorities, and regional hub locations.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddWarehouse}
          className="btn-primary text-xs py-2 px-4 shrink-0"
        >
          <FiPlus size={14} /> Add Warehouse Hub
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
        <input
          type="text"
          placeholder="Search warehouses by name, code, city..."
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
              <th className="py-3 px-4">Warehouse</th>
              <th className="py-3 px-4">Code</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">Default</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredWarehouses.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-muted">
                  No fulfillment warehouses configured.
                </td>
              </tr>
            ) : (
              filteredWarehouses.map((wh) => (
                <tr key={wh._id} className="hover:bg-paper/60 transition-colors">
                  <td className="py-3 px-4 font-bold text-ink font-display">
                    {wh.warehouseName}
                    <span className="block text-[10px] text-muted font-normal font-sans">{wh.contactPhone}</span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-ink">
                    <span className="bg-paper border border-line px-2 py-0.5">{wh.warehouseCode}</span>
                  </td>
                  <td className="py-3 px-4 text-ink">
                    <span className="font-semibold block">{wh.city}, {wh.state}</span>
                    <span className="text-[10px] text-muted block truncate max-w-xs">{wh.address} ({wh.pincode})</span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-ink">Priority #{wh.priority}</td>
                  <td className="py-3 px-4">
                    {wh.isDefault ? (
                      <span className="inline-flex items-center gap-1 bg-ink text-white text-[10px] font-bold uppercase px-2 py-0.5 tracking-wider">
                        <FiCheck size={11} /> Primary
                      </span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                        wh.isActive
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                          : "bg-rose-50 text-rose-700 border-rose-300"
                      }`}
                    >
                      {wh.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditWarehouse(wh)}
                        className="p-1.5 border border-line hover:border-ink transition-colors text-ink"
                        title="Edit Warehouse"
                      >
                        <FiEdit2 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteWarehouse(wh._id)}
                        className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Warehouse"
                      >
                        <FiTrash2 size={13} />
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
  );
};

export default WarehouseTable;
