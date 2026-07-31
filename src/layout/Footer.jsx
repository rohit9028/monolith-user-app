import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiArrowRight } from "react-icons/fi";
import { APP_NAME, FOOTER_LINKS } from "../constants";
import storeSettingsService from "../services/storeSettings.service";
import { selectStoreSettings } from "../redux/slices/storeSettingsSlice";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [localSettings, setLocalSettings] = useState(null);
  const reduxSettings = useSelector(selectStoreSettings);

  useEffect(() => {
    if (!reduxSettings) {
      storeSettingsService
        .getPublicStoreSettings()
        .then((res) => setLocalSettings(res.data?.settings || res.settings || null))
        .catch(() => null);
    }
  }, [reduxSettings]);

  const activeSettings = reduxSettings || localSettings;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed! Welcome to the list.");
    setEmail("");
  };

  const logoUrl = activeSettings?.logo?.url;
  const name = activeSettings?.storeName || APP_NAME;
  const description =
    activeSettings?.storeDescription ||
    "A curated storefront of footwear, timepieces and outerwear — engineered by artisans, delivered globally.";

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0a0a14 0%, #0f0f1a 100%)",
        borderTop: "1px solid rgba(139, 92, 246, 0.15)",
        marginTop: "6rem",
      }}
    >
      {/* Top: Newsletter + Links */}
      <div className="container-app py-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-5">
          {/* Logo */}
          <Link to="/" className="text-2xl font-black font-display flex items-center gap-2.5">
            {logoUrl ? (
              <img
                key={logoUrl}
                src={logoUrl}
                alt={name}
                className="h-9 w-auto max-w-[160px] object-contain"
              />
            ) : (
              <>
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                  style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", boxShadow: "0 0 20px rgba(139,92,246,0.4)" }}
                >
                  🛍
                </span>
                <span style={{ color: "#f1f5f9" }}>
                  {name}
                  <span style={{ color: "#8b5cf6" }}>.</span>
                </span>
              </>
            )}
          </Link>

          <p className="text-sm max-w-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
            {description}
          </p>

          {(activeSettings?.supportEmail || activeSettings?.contactNumber) && (
            <div className="text-xs space-y-1.5 font-mono" style={{ color: "rgba(255,255,255,0.5)" }}>
              {activeSettings.supportEmail && (
                <p className="flex items-center gap-2">
                  <FiMail style={{ color: "#8b5cf6" }} /> {activeSettings.supportEmail}
                </p>
              )}
              {activeSettings.contactNumber && (
                <p className="flex items-center gap-2">
                  <FiPhone style={{ color: "#8b5cf6" }} /> {activeSettings.contactNumber}
                </p>
              )}
            </div>
          )}

          {/* Newsletter */}
          <form onSubmit={handleSubscribe} className="mt-4 flex max-w-sm gap-0 overflow-hidden rounded-xl" style={{ border: "1px solid rgba(139,92,246,0.3)" }}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Newsletter email"
              className="flex-1 px-4 py-3 text-sm focus:outline-none"
              style={{
                background: "rgba(255,255,255,0.04)",
                color: "#e2e8f0",
                border: "none",
              }}
            />
            <button
              type="submit"
              className="px-4 text-sm font-semibold flex items-center gap-1 transition-all"
              style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "linear-gradient(135deg, #7c3aed, #5b21b6)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "linear-gradient(135deg, #8b5cf6, #6d28d9)"; }}
            >
              Join <FiArrowRight size={14} />
            </button>
          </form>
        </div>

        {/* Link groups */}
        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <h4 className="label-caps mb-4" style={{ color: "rgba(139,92,246,0.7)" }}>{title}</h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="container-app flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {activeSettings?.instagram ? (
              <a href={activeSettings.instagram} target="_blank" rel="noopener noreferrer">
                <FiInstagram
                  className="transition-colors cursor-pointer"
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
                />
              </a>
            ) : (
              <FiInstagram
                className="transition-colors cursor-pointer"
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
              />
            )}
            {activeSettings?.twitter ? (
              <a href={activeSettings.twitter} target="_blank" rel="noopener noreferrer">
                <FiTwitter
                  className="transition-colors cursor-pointer"
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
                />
              </a>
            ) : (
              <FiTwitter
                className="transition-colors cursor-pointer"
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
              />
            )}
            {activeSettings?.facebook ? (
              <a href={activeSettings.facebook} target="_blank" rel="noopener noreferrer">
                <FiFacebook
                  className="transition-colors cursor-pointer"
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
                />
              </a>
            ) : (
              <FiFacebook
                className="transition-colors cursor-pointer"
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = ""; }}
              />
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
