import { FiSun, FiMoon, FiMonitor, FiCheck } from "react-icons/fi";

const themes = [
  { id: "light", label: "Light Theme", icon: FiSun, desc: "Clean bright editorial interface" },
  { id: "dark", label: "Dark Theme", icon: FiMoon, desc: "High contrast dark mode" },
  { id: "system", label: "System Default", icon: FiMonitor, desc: "Syncs with OS preferences" },
];

const ThemeSelector = ({ selectedTheme = "dark", onChange }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {themes.map((t) => {
        const Icon = t.icon;
        const isSelected = selectedTheme === t.id;
        return (
          <div
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`cursor-pointer p-4 border transition-all flex flex-col justify-between space-y-3 ${
              isSelected
                ? "bg-ink text-white border-ink shadow-md"
                : "bg-paper border-line text-ink hover:border-ink/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className={`p-2 ${isSelected ? "bg-white text-ink" : "bg-line text-ink"}`}>
                <Icon size={18} />
              </div>
              {isSelected && (
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-ink">
                  <FiCheck size={12} />
                </span>
              )}
            </div>

            <div>
              <h4 className="text-xs font-bold font-display uppercase tracking-wider">{t.label}</h4>
              <p className={`text-[11px] mt-0.5 ${isSelected ? "text-slate-300" : "text-muted"}`}>{t.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ThemeSelector;
