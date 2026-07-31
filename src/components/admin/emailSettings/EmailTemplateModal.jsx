import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiX, FiFileText, FiSave, FiEye, FiCode } from "react-icons/fi";
import Input from "../../ui/Input";

const EmailTemplateModal = ({ isOpen, onClose, onSubmit, template = null, loading = false }) => {
  const [activeTab, setActiveTab] = useState("editor");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const bodyHtmlValue = watch("bodyHtml", "");

  useEffect(() => {
    if (isOpen && template) {
      reset({
        name: template.name || "",
        subject: template.subject || "",
        bodyHtml: template.bodyHtml || "",
        category: template.category || "Orders",
        isActive: template.isActive ?? true,
      });
      setActiveTab("editor");
    }
  }, [isOpen, template, reset]);

  if (!isOpen || !template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-white border border-ink max-w-3xl w-full p-6 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-ink transition-colors"
        >
          <FiX size={18} />
        </button>

        <div>
          <h2 className="text-lg font-bold font-display text-ink flex items-center gap-2 tracking-tight">
            <FiFileText className="text-ink" /> Edit Template: {template.name}
          </h2>
          <p className="text-xs text-muted mt-0.5">
            Key: <code className="font-mono bg-paper px-1.5 py-0.5 border border-line text-ink">{template.templateKey}</code> | Category: {template.category}
          </p>
        </div>

        {/* Dynamic Placeholders Available */}
        {template.variables && template.variables.length > 0 && (
          <div className="p-3 bg-paper border border-line space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted block">Available Template Placeholders</span>
            <div className="flex flex-wrap gap-1.5">
              {template.variables.map((v) => (
                <span key={v} className="text-xs font-mono bg-white border border-line px-2 py-0.5 text-ink font-semibold">
                  {"{{"}{v}{"}}"}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mode Tabs */}
        <div className="flex border-b border-line gap-4 text-xs font-bold uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setActiveTab("editor")}
            className={`pb-2 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === "editor" ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            <FiCode size={14} /> HTML Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`pb-2 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === "preview" ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            <FiEye size={14} /> Live Render Preview
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email Subject Line *"
            placeholder="e.g. Order Confirmation — #{orderNumber}"
            {...register("subject", { required: "Subject line is required" })}
            error={errors.subject?.message}
          />

          {activeTab === "editor" ? (
            <div>
              <label className="label-caps block mb-1.5">HTML Body Content *</label>
              <textarea
                rows={10}
                {...register("bodyHtml", { required: "Body HTML is required" })}
                className="input-field font-mono text-xs leading-relaxed"
              />
            </div>
          ) : (
            <div className="border border-line p-4 min-h-[250px] bg-paper overflow-auto">
              <span className="text-[10px] uppercase font-bold text-muted tracking-widest block mb-2">Live Preview Rendering</span>
              <div
                className="prose prose-sm max-w-none text-ink bg-white p-4 border border-line"
                dangerouslySetInnerHTML={{ __html: bodyHtmlValue }}
              />
            </div>
          )}

          <label className="flex items-center gap-2 cursor-pointer pt-1 select-none">
            <input
              type="checkbox"
              {...register("isActive")}
              className="w-4 h-4 accent-black"
            />
            <span className="text-xs font-semibold text-ink">Enable Email Template Dispatch</span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-line">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline text-xs py-2 px-4"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-xs py-2 px-5"
            >
              <FiSave size={14} />
              <span>{loading ? "Saving Template..." : "Save Email Template"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmailTemplateModal;
