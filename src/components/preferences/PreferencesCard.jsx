const PreferencesCard = ({ title, icon: Icon, description, children }) => {
  return (
    <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl space-y-5 shadow-xl font-sans">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        {Icon && <Icon className="text-pink-500 text-xl shrink-0" />}
        <div>
          <h3 className="text-lg font-bold font-display tracking-tight text-white">{title}</h3>
          {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default PreferencesCard;
