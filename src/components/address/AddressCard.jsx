import { memo } from "react";
import { FiHome, FiBriefcase, FiMapPin, FiEdit2, FiTrash2, FiCheck } from "react-icons/fi";

const typeConfig = {
  home: { icon: FiHome, label: "Home", color: "text-emerald-800", bg: "bg-emerald-100 border-emerald-300" },
  office: { icon: FiBriefcase, label: "Office", color: "text-blue-800", bg: "bg-blue-100 border-blue-300" },
  other: { icon: FiMapPin, label: "Other", color: "text-purple-800", bg: "bg-purple-100 border-purple-300" },
};

const AddressCard = memo(({ address, onEdit, onDelete, onSetDefault, selectable, isSelected, onSelect }) => {
  const config = typeConfig[address.addressType] || typeConfig.other;
  const Icon = config.icon;

  const handleClick = () => {
    if (selectable && onSelect) onSelect(address._id);
  };

  return (
    <div
      onClick={handleClick}
      className={`
        relative border rounded-2xl p-5 transition-all duration-200 font-sans shadow-lg bg-[#121326]
        ${selectable ? "cursor-pointer" : ""}
        ${isSelected
          ? "border-2 border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]"
          : address.isDefault
            ? "border-2 border-pink-500/80"
            : "border-white/10 hover:border-pink-500/50"
        }
      `}
    >
      {/* Type badge */}
      <div className="flex items-center justify-between mb-3">
        <div className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg border ${config.bg} ${config.color}`}>
          <Icon size={12} />
          {config.label}
        </div>

        <div className="flex items-center gap-2">
          {address.isDefault && (
            <span className="text-[10px] bg-gradient-to-r from-pink-500 to-rose-500 text-white px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider">
              Default
            </span>
          )}
          {isSelected && selectable && (
            <div className="w-6 h-6 bg-pink-600 rounded-full flex items-center justify-center">
              <FiCheck size={13} className="text-white" />
            </div>
          )}
        </div>
      </div>

      {/* Address details */}
      <div className="space-y-1">
        <p className="font-bold text-white font-display text-base tracking-tight">{address.fullName}</p>
        <p className="text-xs font-mono text-slate-400">{address.phone}</p>
        <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
          {address.addressLine1}
          {address.addressLine2 && `, ${address.addressLine2}`}
          {address.landmark && ` (Near ${address.landmark})`}
        </p>
        <p className="text-xs text-slate-300">
          {address.city}, {address.state} - {address.postalCode}
        </p>
        <p className="text-xs text-slate-400 font-medium">{address.country}</p>
      </div>

      {/* Action buttons */}
      {(onEdit || onDelete || onSetDefault) && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-line">
          {!address.isDefault && onSetDefault && (
            <button
              id={`addr-default-${address._id}`}
              onClick={(e) => { e.stopPropagation(); onSetDefault(address._id); }}
              className="flex-1 btn-outline text-xs py-1.5 px-3"
            >
              Set Default
            </button>
          )}
          {onEdit && (
            <button
              id={`addr-edit-${address._id}`}
              onClick={(e) => { e.stopPropagation(); onEdit(address); }}
              className="flex items-center gap-1 btn-outline text-xs py-1.5 px-3"
            >
              <FiEdit2 size={11} /> Edit
            </button>
          )}
          {onDelete && (
            <button
              id={`addr-delete-${address._id}`}
              onClick={(e) => { e.stopPropagation(); onDelete(address._id); }}
              className="flex items-center gap-1 px-3 py-1.5 text-rose-600 hover:bg-rose-50 border border-rose-200 text-xs font-semibold transition-colors"
            >
              <FiTrash2 size={11} /> Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
});

AddressCard.displayName = "AddressCard";
export default AddressCard;
