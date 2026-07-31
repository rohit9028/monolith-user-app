import { FiSun, FiSunrise, FiSunset, FiClock, FiCheck } from "react-icons/fi";

const slots = [
  { id: "morning", label: "Morning Slot", time: "8:00 AM – 12:00 PM", icon: FiSunrise },
  { id: "afternoon", label: "Afternoon Slot", time: "12:00 PM – 4:00 PM", icon: FiSun },
  { id: "evening", label: "Evening Slot", time: "4:00 PM – 8:00 PM", icon: FiSunset },
  { id: "anytime", label: "Anytime Delivery", time: "Express Delivery (Default)", icon: FiClock },
];

const TimeSlotSelector = ({ selectedSlot = "anytime", onChange }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {slots.map((s) => {
        const Icon = s.icon;
        const isSelected = selectedSlot === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onChange(s.id)}
            className={`p-3.5 border text-left transition-all flex flex-col justify-between space-y-3 ${
              isSelected
                ? "bg-ink text-white border-ink shadow-md"
                : "bg-paper border-line text-ink hover:border-ink/40"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className={`p-2 ${isSelected ? "bg-white text-ink" : "bg-line text-ink"}`}>
                <Icon size={16} />
              </div>
              {isSelected && (
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-ink shrink-0">
                  <FiCheck size={12} />
                </span>
              )}
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider block">{s.label}</span>
              <span className={`text-[11px] block mt-0.5 ${isSelected ? "text-slate-300" : "text-muted"}`}>{s.time}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default TimeSlotSelector;
