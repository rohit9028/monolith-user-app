import { useState } from "react";
import { FiFileText, FiEdit2, FiTag } from "react-icons/fi";

const CATEGORIES = ["All", "Auth", "Orders", "Payments", "Refunds", "Marketing"];

const EmailTemplatesList = ({ templates = [], onEditTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTemplates = templates.filter((t) =>
    selectedCategory === "All" ? true : t.category === selectedCategory
  );

  return (
    <div className="bg-white border border-line p-6 shadow-sm space-y-5 font-sans">
      <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold font-display text-ink tracking-tight flex items-center gap-2">
            <FiFileText className="text-ink" /> System Email Notification Templates
          </h3>
          <p className="text-xs text-muted mt-0.5">
            Customize HTML subject lines and content dispatched to customers during order lifecycle.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-paper border border-line">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-all border ${
                selectedCategory === cat
                  ? "bg-ink text-white border-ink shadow-sm"
                  : "text-muted border-transparent hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTemplates.map((template) => (
          <div
            key={template._id}
            className="p-4 bg-paper border border-line space-y-3 flex flex-col justify-between hover:border-ink/50 transition-colors"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-muted uppercase flex items-center gap-1">
                  <FiTag size={12} /> {template.category}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
                    template.isActive
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                      : "bg-rose-50 text-rose-700 border-rose-300"
                  }`}
                >
                  {template.isActive ? "Active" : "Disabled"}
                </span>
              </div>

              <h4 className="text-sm font-bold font-display text-ink">{template.name}</h4>
              <p className="text-xs text-muted font-mono truncate">Subject: {template.subject}</p>
            </div>

            <div className="pt-2 border-t border-line flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {template.variables?.slice(0, 3).map((v) => (
                  <span key={v} className="text-[10px] font-mono bg-white border border-line px-1.5 py-0.5 text-ink">
                    {"{{"}{v}{"}}"}
                  </span>
                ))}
                {template.variables?.length > 3 && (
                  <span className="text-[10px] text-muted">+{template.variables.length - 3} more</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onEditTemplate(template)}
                className="btn-outline text-xs py-1.5 px-3 shrink-0"
              >
                <FiEdit2 size={13} /> Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmailTemplatesList;
