import { FiPackage } from "react-icons/fi";
import Button from "./Button";

/**
 * Reusable Empty State component with consistent dark glassmorphic styling
 */
export const EmptyState = ({
  title = "No items found",
  message = "Try adjusting your search filters or browse other departments.",
  icon: Icon = FiPackage,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 border border-purple-500/20 bg-[#13111c] shadow-2xl space-y-4 max-w-lg mx-auto my-8 rounded-2xl text-slate-100 animate-fade-in">
      <div className="h-16 w-16 bg-purple-950/80 border border-purple-500/30 rounded-2xl flex items-center justify-center text-purple-400 shadow-lg shadow-purple-950/50">
        <Icon size={30} />
      </div>
      <div className="space-y-1.5">
        <h3 className="font-extrabold text-xl text-white font-display">{title}</h3>
        <p className="text-sm text-slate-400 max-w-sm leading-relaxed">{message}</p>
      </div>
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm" className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 shadow-md shadow-purple-600/30">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
