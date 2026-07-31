import { FiClock } from "react-icons/fi";
import Input from "../../ui/Input";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const BusinessHoursCard = ({ register, errors, watch, setValue }) => {
  const weeklyHolidays = watch("weeklyHolidays", []) || [];
  const storeStatus = watch("storeStatus", "open");

  const toggleHoliday = (day) => {
    let updated = [...weeklyHolidays];
    if (updated.includes(day)) {
      updated = updated.filter((d) => d !== day);
    } else {
      updated.push(day);
    }
    setValue("weeklyHolidays", updated, { shouldDirty: true });
  };

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiClock className="text-ink" /> Business Hours & Operational Schedule
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Set customer service opening/closing times, weekly off days, and instant store status.
          </p>
        </div>

        {/* Store Status Toggle */}
        <div className="flex items-center gap-2 p-1 bg-paper border border-line">
          <button
            type="button"
            onClick={() => setValue("storeStatus", "open", { shouldDirty: true })}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all border ${
              storeStatus === "open" ? "bg-emerald-600 text-white border-emerald-600 shadow-sm" : "text-muted border-transparent"
            }`}
          >
            Store Open
          </button>
          <button
            type="button"
            onClick={() => setValue("storeStatus", "closed", { shouldDirty: true })}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all border ${
              storeStatus === "closed" ? "bg-rose-600 text-white border-rose-600 shadow-sm" : "text-muted border-transparent"
            }`}
          >
            Store Closed
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {/* Row 1: Opening & Closing Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Opening Time"
            placeholder="e.g. 09:00 AM"
            {...register("openingTime")}
            error={errors.openingTime?.message}
          />
          <Input
            label="Closing Time"
            placeholder="e.g. 09:00 PM"
            {...register("closingTime")}
            error={errors.closingTime?.message}
          />
        </div>

        {/* Weekly Holidays Selector */}
        <div>
          <label className="label-caps block mb-2">Weekly Off / Holidays</label>
          <div className="flex flex-wrap gap-2">
            {DAYS.map((day) => {
              const isSelected = weeklyHolidays.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleHoliday(day)}
                  className={`px-3 py-1.5 border text-xs font-semibold uppercase tracking-wider transition-all ${
                    isSelected
                      ? "bg-ink text-white border-ink shadow-sm"
                      : "bg-paper border-line text-ink hover:border-ink/40"
                  }`}
                >
                  {day} {isSelected ? "✓" : ""}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessHoursCard;
