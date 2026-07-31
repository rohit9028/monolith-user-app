import { FiShield, FiPlus, FiEdit2, FiTrash2, FiCheck } from "react-icons/fi";

const RolesGrid = ({ roles = [], onAddRole, onEditRole, onDeleteRole, onSelectRoleForMatrix, selectedRoleForMatrix }) => {
  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiShield className="text-ink" /> RBAC Roles & Custom Access Definitions
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Configure built-in system roles and define custom roles with granular permission levels.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddRole}
          className="btn-primary text-xs py-2 px-4 shrink-0"
        >
          <FiPlus size={14} /> Create Custom Role
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role) => {
          const isSelected = selectedRoleForMatrix?._id === role._id;
          return (
            <div
              key={role._id}
              onClick={() => onSelectRoleForMatrix(role)}
              className={`p-5 border space-y-3 cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? "bg-white border-ink shadow-lg ring-1 ring-ink"
                  : "bg-paper border-line hover:border-ink/40"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase bg-white border border-line px-2 py-0.5 text-ink">
                    Key: {role.roleKey}
                  </span>
                  {role.isSystemRole && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 border border-purple-300 px-2 py-0.5">
                      System Built-In
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold font-display text-ink flex items-center justify-between">
                  {role.roleName}
                  {isSelected && <FiCheck className="text-ink" size={16} />}
                </h4>

                <p className="text-xs text-muted leading-relaxed line-clamp-2">{role.description}</p>
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between text-xs">
                <span className="text-muted text-[11px]">
                  {role.permissions?.length || 0} Modules Configured
                </span>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => onEditRole(role)}
                    className="p-1.5 border border-line hover:border-ink transition-colors text-ink bg-white"
                    title="Edit Role"
                  >
                    <FiEdit2 size={13} />
                  </button>
                  {!role.isSystemRole && (
                    <button
                      type="button"
                      onClick={() => onDeleteRole(role._id)}
                      className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors bg-white"
                      title="Delete Custom Role"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RolesGrid;
