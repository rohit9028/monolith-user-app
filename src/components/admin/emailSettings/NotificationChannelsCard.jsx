import { FiBell } from "react-icons/fi";
import NotificationToggle from "../../notification/NotificationToggle";

const NotificationChannelsCard = ({ watch, setValue }) => {
  const enableEmail = watch("enableEmail", true);
  const enableSMS = watch("enableSMS", false);
  const enablePush = watch("enablePush", true);
  const enableInApp = watch("enableInApp", true);

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4">
        <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
          <FiBell className="text-ink" /> System Delivery Channels
        </h3>
        <p className="text-xs text-muted mt-0.5">
          Enable or disable notification delivery channels system-wide.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <NotificationToggle
          label="Transactional Email"
          description="Nodemailer SMTP email dispatches"
          checked={enableEmail}
          onChange={(val) => setValue("enableEmail", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="SMS Gateway Alerts"
          description="Twilio / Fast2SMS phone alerts"
          checked={enableSMS}
          onChange={(val) => setValue("enableSMS", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="Browser Push Alerts"
          description="Web Push API browser alerts"
          checked={enablePush}
          onChange={(val) => setValue("enablePush", val, { shouldDirty: true })}
        />

        <NotificationToggle
          label="In-App Realtime Bell"
          description="Socket.IO live notification drawer"
          checked={enableInApp}
          onChange={(val) => setValue("enableInApp", val, { shouldDirty: true })}
        />
      </div>
    </div>
  );
};

export default NotificationChannelsCard;
