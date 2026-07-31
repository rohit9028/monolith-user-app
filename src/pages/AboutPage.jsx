import { FiAward, FiShield, FiUsers, FiGlobe } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";

const AboutPage = () => {
  return (
    <div className="container-app py-8 space-y-12 max-w-4xl mx-auto">
      <SEO title="About Us — MONOLITH" description="Learn about Monolith's craft, vision, and commitment to luxury craftsmanship." />
      <Breadcrumb items={[{ label: "Company" }, { label: "About" }]} />

      <div className="text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full">
          Our Craft & Story
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold font-display">Monolith E-Store</h1>
        <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Objects that outlast the trend cycle. Engineered by world-class artisans and delivered with precision across India.
        </p>
      </div>

      {/* Stats Counter Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-line text-center">
        <div>
          <p className="text-3xl sm:text-4xl font-extrabold font-display text-ink">200+</p>
          <p className="text-xs text-muted font-medium uppercase tracking-wider mt-1">Curated Products</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-extrabold font-display text-ink">50,000+</p>
          <p className="text-xs text-muted font-medium uppercase tracking-wider mt-1">Happy Customers</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-extrabold font-display text-ink">99.8%</p>
          <p className="text-xs text-muted font-medium uppercase tracking-wider mt-1">On-Time Delivery</p>
        </div>
        <div>
          <p className="text-3xl sm:text-4xl font-extrabold font-display text-ink">4.9 ★</p>
          <p className="text-xs text-muted font-medium uppercase tracking-wider mt-1">Average Rating</p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-display text-center">Our Core Pillars</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-paper border border-line p-6 rounded-xl space-y-3">
            <div className="h-10 w-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
              <FiAward size={22} />
            </div>
            <h3 className="font-bold text-base">Uncompromising Quality</h3>
            <p className="text-xs text-muted leading-relaxed">
              Every item in our collection undergoes rigorous 24-point quality inspection before reaching your doorstep.
            </p>
          </div>

          <div className="bg-paper border border-line p-6 rounded-xl space-y-3">
            <div className="h-10 w-10 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center">
              <FiShield size={22} />
            </div>
            <h3 className="font-bold text-base">Authenticity Guaranteed</h3>
            <p className="text-xs text-muted leading-relaxed">
              100% genuine brand warranty on electronics, timepieces, apparel, and home essentials.
            </p>
          </div>

          <div className="bg-paper border border-line p-6 rounded-xl space-y-3">
            <div className="h-10 w-10 bg-purple-500/10 text-purple-600 rounded-lg flex items-center justify-center">
              <FiGlobe size={22} />
            </div>
            <h3 className="font-bold text-base">Ethical & Sustainable</h3>
            <p className="text-xs text-muted leading-relaxed">
              Eco-conscious recyclable packaging and fair wage partnerships with global manufacturing facilities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
