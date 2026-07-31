import { FiClock } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const EstimatedDeliveryCard = ({ register, errors, watch, setValue }) => {
  const enableWeekendDelivery = watch("enableWeekendDelivery", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiClock className="text-ink" /> Delivery Time Estimates & Working Calendar
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Configure default SLA wording shown to buyers and courier dispatch working days.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Default Estimated Delivery SLA"
            placeholder="e.g. 3-5 Business Days"
            {...register("defaultDeliveryDays")}
            error={errors.defaultDeliveryDays?.message}
          />

          <Input
            label="Logistics Working Days Per Week"
            type="number"
            min={1}
            max={7}
            placeholder="e.g. 6"
            {...register("workingDaysPerWeek")}
            error={errors.workingDaysPerWeek?.message}
          />
        </div>

        <NotificationToggle
          label="Enable Saturday & Sunday Weekend Deliveries"
          description="Allow courier partners to attempt doorstep deliveries on weekends"
          checked={enableWeekendDelivery}
          onChange={(val) => setValue("enableWeekendDelivery", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default EstimatedDeliveryCard;
