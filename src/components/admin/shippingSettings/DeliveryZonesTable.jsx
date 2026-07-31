import { useState } from "react";
import { FiMapPin, FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";

const DeliveryZonesTable = ({ zones = [], onAddZone, onEditZone, onDeleteZone }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredZones = zones.filter(
    (z) =>
      z.zoneName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      z.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
      z.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiMapPin className="text-ink" /> Regional Delivery Zones & Pincodes
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Configure custom shipping fees and delivery timelines based on geographical zones.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddZone}
          className="btn-primary text-xs py-2 px-4 shrink-0"
        >
          <FiPlus size={14} /> Add Delivery Zone
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="relative max-w-sm">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
        <input
          type="text"
          placeholder="Search zones, states, cities..."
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
              <th className="py-3 px-4">Zone Name</th>
              <th className="py-3 px-4">Regions Covered</th>
              <th className="py-3 px-4">Pincodes</th>
              <th className="py-3 px-4">Shipping Fee</th>
              <th className="py-3 px-4">Est. SLA</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredZones.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-muted">
                  No delivery zones found. Click "Add Delivery Zone" to create one.
                </td>
              </tr>
            ) : (
              filteredZones.map((zone) => (
                <tr key={zone._id} className="hover:bg-paper/60 transition-colors">
                  <td className="py-3 px-4 font-bold text-ink font-display">{zone.zoneName}</td>
                  <td className="py-3 px-4 text-ink">
                    <span className="font-semibold block">{zone.state}</span>
                    <span className="text-[10px] text-muted block">{zone.city}</span>
                  </td>
                  <td className="py-3 px-4 text-ink font-mono text-[11px]">
                    {zone.pincodes && zone.pincodes.length > 0 ? (
                      <span className="bg-paper border border-line px-2 py-0.5 font-bold">
                        {zone.pincodes.length} Pincodes
                      </span>
                    ) : (
                      <span className="text-muted">All Pincodes</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-bold font-mono text-ink">
                    {zone.shippingFee === 0 ? "FREE" : `₹${zone.shippingFee}`}
                  </td>
                  <td className="py-3 px-4 text-ink">{zone.estimatedDeliveryDays}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                        zone.isActive
                          ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                          : "bg-rose-50 text-rose-700 border-rose-300"
                      }`}
                    >
                      {zone.isActive ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditZone(zone)}
                        className="p-1.5 border border-line hover:border-ink transition-colors text-ink"
                        title="Edit Zone"
                      >
                        <FiEdit2 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteZone(zone._id)}
                        className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Zone"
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

export default DeliveryZonesTable;
