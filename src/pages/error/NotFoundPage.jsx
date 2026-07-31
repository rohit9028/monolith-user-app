import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { FiHome, FiAlertTriangle } from "react-icons/fi";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 text-center">
      <SEO title="Page Not Found - 404" />
      <div className="bg-white border border-line p-10 max-w-md w-full space-y-6">
        <div className="h-16 w-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
          <FiAlertTriangle size={32} />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold font-display text-ink">404</h1>
          <h2 className="text-lg font-bold text-ink">Page Not Found</h2>
          <p className="text-sm text-muted">
            The page you are looking for does not exist, has been removed, or is temporarily unavailable.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-ink text-white font-semibold text-sm hover:bg-ink/90 transition-colors"
          >
            <FiHome /> Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
