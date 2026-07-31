import { FiAlertTriangle } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";
import Input from "../../ui/Input";

const MaintenanceModeCard = ({ watch, setValue, register, errors }) => {
  const isMaintenanceMode = watch("isMaintenanceMode", false);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiAlertTriangle className="text-ink" /> Maintenance Mode & Store Lockout
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Temporarily pause customer purchasing and display a maintenance splash screen.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <NotificationToggle
          label="Enable Store Maintenance Mode"
          description="When activated, storefront visitors will see a maintenance announcement message."
          checked={isMaintenanceMode}
          onChange={(val) => setValue("isMaintenanceMode", val, { shouldDirty: true })}
        />

        {isMaintenanceMode && (
          <div className="p-4 bg-paper border border-line space-y-4">
            <div>
              <label className="label-caps block mb-1.5">Maintenance Announcement Message</label>
              <textarea
                rows={3}
                placeholder="We are currently upgrading our servers. We will be back shortly!"
                {...register("maintenanceMessage")}
                className="input-field resize-none"
              />
            </div>

            <Input
              label="Estimated Reopen Time"
              placeholder="e.g. Within 2 Hours, Today at 6:00 PM"
              {...register("estimatedReopenTime")}
              error={errors.estimatedReopenTime?.message}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MaintenanceModeCard;
