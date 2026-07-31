const PreferencesCard = ({ title, icon: Icon, description, children }) => {
  return (
    <div className="bg-white border border-line p-6 space-y-5 shadow-sm font-sans">
      <div className="flex items-center gap-3 border-b border-line pb-4">
        {Icon && <Icon className="text-ink text-xl shrink-0" />}
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-ink">{title}</h3>
          {description && <p className="text-xs text-muted mt-0.5">{description}</p>}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default PreferencesCard;
