import { Link } from "react-router-dom";

const EmptyState = ({ icon: Icon, title, description, actionLabel, actionTo, onAction }) => (
  <div className="flex flex-col items-center justify-center text-center py-20 px-4">
    {Icon && (
      <div className="h-16 w-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-5">
        <Icon size={26} className="text-white/40" />
      </div>
    )}
    <h3 className="text-lg font-bold text-white">{title}</h3>
    {description && <p className="text-sm text-white/50 mt-2 max-w-sm">{description}</p>}
    {actionLabel && (
      onAction ? (
        <button
          onClick={onAction}
          className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          {actionLabel}
        </button>
      ) : actionTo ? (
        <Link to={actionTo} className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity inline-block">
          {actionLabel}
        </Link>
      ) : null
    )}
  </div>
);

export default EmptyState;

