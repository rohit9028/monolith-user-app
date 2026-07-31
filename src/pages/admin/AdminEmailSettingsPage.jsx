import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiMail, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import SMTPSettingsCard from "../../components/admin/emailSettings/SMTPSettingsCard";
import EmailTemplatesList from "../../components/admin/emailSettings/EmailTemplatesList";
import EmailTemplateModal from "../../components/admin/emailSettings/EmailTemplateModal";
import NotificationChannelsCard from "../../components/admin/emailSettings/NotificationChannelsCard";
import AlertPreferencesCard from "../../components/admin/emailSettings/AlertPreferencesCard";
import BroadcastCenterCard from "../../components/admin/emailSettings/BroadcastCenterCard";
import {
  fetchSMTPSettings,
  updateSMTPSettingsAsync,
  testSMTPConnectionAsync,
  fetchEmailTemplates,
  updateEmailTemplateAsync,
  fetchNotificationSettingsAdmin,
  updateNotificationSettingsAdminAsync,
  sendBroadcastAsync,
  selectSMTPSettings,
  selectEmailTemplates,
  selectNotificationSettingsAdmin,
  selectEmailSettingsLoading,
  selectTestingSmtp,
  selectBroadcasting,
} from "../../redux/slices/emailSettingsSlice";

const AdminEmailSettingsPage = () => {
  const dispatch = useDispatch();
  const smtpSettings = useSelector(selectSMTPSettings);
  const emailTemplates = useSelector(selectEmailTemplates);
  const notificationSettings = useSelector(selectNotificationSettingsAdmin);
  const loading = useSelector(selectEmailSettingsLoading);
  const testingSmtp = useSelector(selectTestingSmtp);
  const broadcasting = useSelector(selectBroadcasting);

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [templateSaving, setTemplateSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchSMTPSettings());
    dispatch(fetchEmailTemplates());
    dispatch(fetchNotificationSettingsAdmin());
  }, [dispatch]);

  useEffect(() => {
    if (smtpSettings || notificationSettings) {
      reset({
        // SMTP
        smtpHost: smtpSettings?.smtpHost || "",
        smtpPort: smtpSettings?.smtpPort ?? 587,
        smtpUsername: smtpSettings?.smtpUsername || "",
        smtpPassword: smtpSettings?.smtpPassword || "",
        senderName: smtpSettings?.senderName || "",
        senderEmail: smtpSettings?.senderEmail || "",
        encryption: smtpSettings?.encryption || "TLS",
        isSmtpEnabled: smtpSettings?.isSmtpEnabled ?? true,

        // Channels & Alerts
        enableEmail: notificationSettings?.enableEmail ?? true,
        enableSMS: notificationSettings?.enableSMS ?? false,
        enablePush: notificationSettings?.enablePush ?? true,
        enableInApp: notificationSettings?.enableInApp ?? true,
        adminAlertNewUser: notificationSettings?.adminAlertNewUser ?? true,
        adminAlertNewOrder: notificationSettings?.adminAlertNewOrder ?? true,
        adminAlertPaymentFailed: notificationSettings?.adminAlertPaymentFailed ?? true,
        adminAlertRefundRequest: notificationSettings?.adminAlertRefundRequest ?? true,
        adminAlertLowStock: notificationSettings?.adminAlertLowStock ?? true,
        adminAlertReview: notificationSettings?.adminAlertReview ?? true,
      });
    }
  }, [smtpSettings, notificationSettings, reset]);

  const onSubmit = async (data) => {
    // Dispatch SMTP and Notification settings updates
    await dispatch(
      updateSMTPSettingsAsync({
        smtpHost: data.smtpHost,
        smtpPort: data.smtpPort,
        smtpUsername: data.smtpUsername,
        smtpPassword: data.smtpPassword,
        senderName: data.senderName,
        senderEmail: data.senderEmail,
        encryption: data.encryption,
        isSmtpEnabled: data.isSmtpEnabled,
      })
    );

    await dispatch(
      updateNotificationSettingsAdminAsync({
        enableEmail: data.enableEmail,
        enableSMS: data.enableSMS,
        enablePush: data.enablePush,
        enableInApp: data.enableInApp,
        adminAlertNewUser: data.adminAlertNewUser,
        adminAlertNewOrder: data.adminAlertNewOrder,
        adminAlertPaymentFailed: data.adminAlertPaymentFailed,
        adminAlertRefundRequest: data.adminAlertRefundRequest,
        adminAlertLowStock: data.adminAlertLowStock,
        adminAlertReview: data.adminAlertReview,
      })
    );
  };

  const handleTestSMTP = (testEmail) => {
    const smtpHost = watch("smtpHost");
    const smtpPort = watch("smtpPort");
    const smtpUsername = watch("smtpUsername");
    const smtpPassword = watch("smtpPassword");

    dispatch(
      testSMTPConnectionAsync({
        testEmail,
        smtpHost,
        smtpPort,
        smtpUsername,
        smtpPassword,
      })
    );
  };

  const handleEditTemplate = (template) => {
    setSelectedTemplate(template);
    setIsTemplateModalOpen(true);
  };

  const handleTemplateModalSubmit = async (templateData) => {
    if (!selectedTemplate) return;
    setTemplateSaving(true);
    await dispatch(
      updateEmailTemplateAsync({ id: selectedTemplate._id, templateData })
    );
    setTemplateSaving(false);
    setIsTemplateModalOpen(false);
  };

  const handleSendBroadcast = (broadcastData) => {
    dispatch(sendBroadcastAsync(broadcastData));
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="Email & Notification Settings — Admin Dashboard" description="Configure SMTP gateway, email templates, notification channels, and broadcast live alerts." />

      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiMail className="text-ink" /> Admin Email & Notification Settings
          </h1>
          <p className="text-muted text-sm mt-1">
            Manage Nodemailer SMTP server, HTML transactional email templates, notification channels, and Socket.IO broadcast announcements.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          className="btn-primary text-xs py-3 px-6 shrink-0"
        >
          <FiSave size={16} />
          <span>Save All Settings</span>
        </button>
      </div>

      {loading && !smtpSettings ? (
        <div className="space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-paper border border-line animate-pulse" />
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          {/* Section 1: SMTP Settings & Test */}
          <SMTPSettingsCard
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
            onTestSMTP={handleTestSMTP}
            testingSmtp={testingSmtp}
          />

          {/* Section 2: Email Templates Editor */}
          <EmailTemplatesList
            templates={emailTemplates}
            onEditTemplate={handleEditTemplate}
          />

          {/* Section 3: Notification Channels */}
          <NotificationChannelsCard watch={watch} setValue={setValue} />

          {/* Section 4: Admin Alert Preferences */}
          <AlertPreferencesCard watch={watch} setValue={setValue} />

          {/* Section 5: Live Socket.IO Broadcast Center */}
          <BroadcastCenterCard
            onSendBroadcast={handleSendBroadcast}
            broadcasting={broadcasting}
          />

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={() => {
                dispatch(fetchSMTPSettings());
                dispatch(fetchEmailTemplates());
                dispatch(fetchNotificationSettingsAdmin());
              }}
              className="btn-outline text-xs py-3 px-6"
            >
              <FiRefreshCcw size={14} /> Reload Original
            </button>
            <button
              type="submit"
              className="btn-primary text-xs py-3 px-8"
            >
              <FiSave size={16} />
              <span>Save All Email Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* Email Template Edit Popup Modal */}
      <EmailTemplateModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        onSubmit={handleTemplateModalSubmit}
        template={selectedTemplate}
        loading={templateSaving}
      />
    </div>
  );
};

export default AdminEmailSettingsPage;
