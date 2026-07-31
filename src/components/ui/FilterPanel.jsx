import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import Rating from "./Rating";
import { classNames } from "../../utils/formatters";

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between transition-colors"
        aria-expanded={open}
        style={{ color: open ? "#e2e8f0" : "rgba(255,255,255,0.6)" }}
      >
        <span className="font-semibold text-sm">{title}</span>
        <FiChevronDown
          className={classNames("transition-transform", open && "rotate-180")}
          style={{ color: "rgba(139,92,246,0.7)" }}
        />
      </button>
      {open && <div className="mt-4 space-y-2.5">{children}</div>}
    </div>
  );
};

const FilterPanel = ({ categories = [], brands = [], filters, onChange, onReset }) => {
  const set = (key, value) => onChange({ ...filters, [key]: value, page: 1 });

  const labelStyle = { color: "rgba(255,255,255,0.7)", fontSize: "13px" };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold" style={{ color: "#f1f5f9" }}>Filters</h3>
        <button
          onClick={onReset}
          className="text-xs font-medium transition-colors"
          style={{ color: "rgba(139,92,246,0.8)" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "#a78bfa"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(139,92,246,0.8)"; }}
        >
          Reset all
        </button>
      </div>

      <FilterSection title="Category">
        {categories.map((cat) => (
          <label key={cat._id} className="flex items-center gap-2.5 cursor-pointer" style={labelStyle}>
            <input
              type="radio"
              name="category"
              checked={filters.category === cat._id}
              onChange={() => set("category", cat._id)}
              className="accent-violet-500"
            />
            {cat.name}
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Brand">
        {brands.map((brand) => (
          <label key={brand._id} className="flex items-center gap-2.5 cursor-pointer" style={labelStyle}>
            <input
              type="radio"
              name="brand"
              checked={filters.brand === brand._id}
              onChange={() => set("brand", brand._id)}
              className="accent-violet-500"
            />
            {brand.name}
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="flex items-center gap-3">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => set("minPrice", e.target.value)}
            className="input-field py-2 text-xs"
          />
          <span style={{ color: "rgba(255,255,255,0.3)" }}>–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => set("maxPrice", e.target.value)}
            className="input-field py-2 text-xs"
          />
        </div>
      </FilterSection>

      <FilterSection title="Rating">
        {[4, 3, 2, 1].map((r) => (
          <label key={r} className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="radio"
              name="rating"
              checked={String(filters.rating) === String(r)}
              onChange={() => set("rating", r)}
              className="accent-violet-500"
            />
            <Rating value={r} showCount={false} />
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>& up</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Availability">
        <label className="flex items-center gap-2.5 cursor-pointer" style={labelStyle}>
          <input
            type="checkbox"
            checked={filters.inStock === "true"}
            onChange={(e) => set("inStock", e.target.checked ? "true" : "")}
            className="accent-violet-500"
          />
          In Stock Only
        </label>
      </FilterSection>

      <FilterSection title="Discount">
        <label className="flex items-center gap-2.5 cursor-pointer" style={labelStyle}>
          <input
            type="checkbox"
            checked={filters.discounted === "true"}
            onChange={(e) => set("discounted", e.target.checked ? "true" : "")}
            className="accent-violet-500"
          />
          On Sale
        </label>
      </FilterSection>

      <FilterSection title="Featured" defaultOpen={false}>
        <label className="flex items-center gap-2.5 cursor-pointer" style={labelStyle}>
          <input
            type="checkbox"
            checked={filters.featured === "true"}
            onChange={(e) => set("featured", e.target.checked ? "true" : "")}
            className="accent-violet-500"
          />
          Featured Only
        </label>
      </FilterSection>
    </div>
  );
};

export default FilterPanel;
