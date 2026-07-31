import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FiSearch, FiX, FiClock, FiMic } from "react-icons/fi";
import { useDebounce } from "../../hooks/useDebounce";
import { useClickOutside } from "../../hooks/useClickOutside";
import { productService } from "../../services/product.service";
import { LOCAL_STORAGE_KEYS } from "../../constants";
import { getImageUrl } from "../../utils/formatters";
import { openVoiceSearchModal } from "../../redux/slices/searchSlice";
import VoiceSearchModal from "../search/VoiceSearchModal";

const getRecent = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.RECENT_SEARCHES) || "[]");
  } catch {
    return [];
  }
};

const saveRecent = (term) => {
  const list = getRecent().filter((t) => t.toLowerCase() !== term.toLowerCase());
  const updated = [term, ...list].slice(0, 6);
  localStorage.setItem(LOCAL_STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(updated));
  return updated;
};

const SearchBox = ({ className = "", onSubmitNavigate = true, placeholder = "Search products, categories..." }) => {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [recent, setRecent] = useState(getRecent());
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 350);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useClickOutside(wrapperRef, () => setIsOpen(false), isOpen);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }
    let active = true;
    setIsLoading(true);
    productService
      .getAll({ search: debouncedQuery, limit: 5 })
      .then((res) => {
        if (active) setSuggestions(res.data.products || []);
      })
      .catch(() => active && setSuggestions([]))
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!query.trim()) return;
    setRecent(saveRecent(query.trim()));
    setIsOpen(false);
    if (onSubmitNavigate) navigate(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  const handleSelectSuggestion = (product) => {
    setRecent(saveRecent(product.name));
    setQuery("");
    setIsOpen(false);
    navigate(`/products/${product.slug || product._id}`);
  };

  const handleSelectRecent = (term) => {
    setQuery(term);
    setIsOpen(false);
    navigate(`/products?search=${encodeURIComponent(term)}`);
  };

  const clearQuery = () => {
    setQuery("");
    setSuggestions([]);
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} role="search">
        <div className="relative flex items-center">
          <FiSearch
            className="absolute left-3.5 pointer-events-none z-10"
            size={16}
            style={{ color: "rgba(139,92,246,0.7)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            aria-label="Search products"
            className="input-field"
            style={{ paddingLeft: "2.75rem", paddingRight: "3.5rem" }}
          />
          <div className="absolute right-3.5 flex items-center gap-2">
            {query ? (
              <button
                type="button"
                onClick={clearQuery}
                aria-label="Clear search"
                className="transition-colors"
                style={{ color: "rgba(255,255,255,0.35)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
              >
                <FiX size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => dispatch(openVoiceSearchModal())}
                aria-label="Voice microphone search"
                className="text-purple-400 hover:text-purple-300 transition-colors p-1"
                title="Voice Microphone Search"
              >
                <FiMic size={16} />
              </button>
            )}
          </div>
        </div>
      </form>

      <VoiceSearchModal />

      {isOpen && (query || recent.length > 0) && (
        <div
          className="absolute z-40 mt-2 w-full max-h-96 overflow-y-auto"
          style={{
            background: "rgba(18, 18, 42, 0.97)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(139, 92, 246, 0.25)",
            borderRadius: "12px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          }}
        >
          {isLoading && (
            <div className="px-4 py-3 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Searching…</div>
          )}

          {!isLoading && query && suggestions.length === 0 && (
            <div className="px-4 py-3 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
              No products found for "{query}"
            </div>
          )}

          {!isLoading && suggestions.length > 0 && (
            <div>
              <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(167,139,250,0.8)" }}>
                Products
              </div>
              {suggestions.map((p) => {
                const img = getImageUrl(p.images?.[0] || p.image);
                return (
                  <button
                    key={p._id}
                    type="button"
                    onClick={() => handleSelectSuggestion(p)}
                    className="w-full px-4 py-2.5 flex items-center gap-3 text-left transition-colors"
                    style={{ color: "#f8fafc" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.15)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                  >
                    {img && (
                      <img
                        src={img}
                        alt={p.name}
                        className="w-9 h-9 object-cover rounded"
                        style={{ background: "rgba(255,255,255,0.05)" }}
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{p.name}</p>
                      <p className="text-xs font-bold" style={{ color: "#a78bfa" }}>
                        ₹{p.discountPrice || p.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {!query && recent.length > 0 && (
            <div>
              <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5" style={{ color: "rgba(167,139,250,0.8)" }}>
                <FiClock size={12} /> Recent Searches
              </div>
              {recent.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleSelectRecent(term)}
                  className="w-full px-4 py-2 text-sm text-left transition-colors flex items-center justify-between"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(139,92,246,0.15)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                >
                  <span>{term}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBox;
