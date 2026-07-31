import { Link } from "react-router-dom";
import SEO from "../components/common/SEO";

const ServerErrorPage = () => (
  <div className="container-app py-24 text-center">
    <SEO title="Server Error" />
    <p className="text-accent font-semibold tracking-widest text-sm">ERROR 500</p>
    <h1 className="text-6xl sm:text-8xl font-black font-display mt-4">Glitch.</h1>
    <p className="text-muted mt-4 max-w-md mx-auto">
      Something went wrong on our end. Please try again in a moment.
    </p>
    <button onClick={() => window.location.reload()} className="btn-primary mt-8">
      Reload Page
    </button>
    <div className="mt-4">
      <Link to="/" className="text-sm text-muted hover:text-accent underline">
        Or go back home
      </Link>
    </div>
  </div>
);

export default ServerErrorPage;
