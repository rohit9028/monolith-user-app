import { useState, useEffect } from "react";
import { FiLock, FiSave, FiCheckSquare } from "react-icons/fi";

const DEFAULT_MODULES = [
  { key: "dashboard", label: "Dashboard Analytics" },
  { key: "products", label: "Product Catalog" },
  { key: "categories", label: "Categories & Brands" },
  { key: "orders", label: "Order Management" },
  { key: "customers", label: "Customer Profiles" },
  { key: "inventory", label: "Stock & Warehouses" },
  { key: "coupons", label: "Coupons & Offers" },
  { key: "reviews", label: "Customer Reviews" },
  { key: "reports", label: "Financial Reports" },
  { key: "settings", label: "Store Settings" },
  { key: "user_management", label: "User & Role Management" },
];

const PermissionMatrixCard = ({ selectedRole, onSavePermissions }) => {
  const [matrixState, setMatrixState] = useState([]);

  useEffect(() => {
    if (selectedRole) {
      const existingPermissions = selectedRole.permissions || [];
      const initialized = DEFAULT_MODULES.map((m) => {
        const found = existingPermissions.find((p) => p.module === m.key);
        return {
          module: m.key,
          label: m.label,
          create: found ? found.create : false,
          read: found ? found.read : true,
          update: found ? found.update : false,
          delete: found ? found.delete : false,
          export: found ? found.export : false,
        };
      });
      setMatrixState(initialized);
    }
  }, [selectedRole]);

  if (!selectedRole) return null;

  const handleToggle = (moduleKey, permType) => {
    setMatrixState((prev) =>
      prev.map((item) =>
        item.module === moduleKey
          ? { ...item, [permType]: !item[permType] }
          : item
      )
    );
  };

  const handleSave = () => {
    const formattedPermissions = matrixState.map((m) => ({
      module: m.module,
      create: m.create,
      read: m.read,
      update: m.update,
      delete: m.delete,
      export: m.export,
    }));
    onSavePermissions(selectedRole._id, formattedPermissions);
  };

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiLock className="text-ink" /> Granular Access Control Matrix: {selectedRole.roleName}
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Configure Module Read, Create, Update, Delete, and Export capabilities for <span className="font-bold text-ink">{selectedRole.roleName}</span>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="btn-primary text-xs py-2.5 px-5 shrink-0"
        >
          <FiSave size={14} /> Save Permission Matrix
        </button>
      </div>

      <div className="overflow-x-auto border border-line">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-paper border-b border-line text-ink font-bold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-4">System Module</th>
              <th className="py-3 px-4 text-center">Read / View</th>
              <th className="py-3 px-4 text-center">Create</th>
              <th className="py-3 px-4 text-center">Update / Edit</th>
              <th className="py-3 px-4 text-center">Delete</th>
              <th className="py-3 px-4 text-center">Export Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {matrixState.map((item) => (
              <tr key={item.module} className="hover:bg-paper/60 transition-colors">
                <td className="py-3 px-4 font-bold text-ink font-display flex items-center gap-2">
                  <FiCheckSquare size={14} className="text-muted" />
                  {item.label}
                  <span className="text-[10px] text-muted font-mono font-normal">({item.module})</span>
                </td>

                {["read", "create", "update", "delete", "export"].map((type) => (
                  <td key={type} className="py-3 px-4 text-center">
                    <input
                      type="checkbox"
                      checked={item[type]}
                      onChange={() => handleToggle(item.module, type)}
                      className="w-4 h-4 accent-black cursor-pointer"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PermissionMatrixCard;
