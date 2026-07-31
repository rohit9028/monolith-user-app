const NotificationToggle = ({ label, description, checked, onChange, disabled = false }) => {
  return (
    <div className="flex items-center justify-between gap-4 p-4 bg-paper border border-line hover:border-ink/40 transition-colors">
      <div className="space-y-0.5">
        <label className="text-xs font-bold text-ink cursor-pointer select-none">{label}</label>
        {description && <p className="text-[11px] text-muted">{description}</p>}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? "bg-ink" : "bg-line"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform bg-white shadow-md transition duration-200 ease-in-out ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};

export default NotificationToggle;
